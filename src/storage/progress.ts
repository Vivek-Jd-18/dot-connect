import { LocalStorage } from './storage';
import { PlayerProgressState, GameSettings, TOTAL_LEVELS, PlayerLevelProgress } from '../types/game';

export type { PlayerProgressState, GameSettings };

export const CURRENT_SCHEMA_VERSION = 2;
export const STORAGE_KEY_PROGRESS = 'dotconnect_user_progress_v2';
export const LEGACY_STORAGE_KEY_PROGRESS = 'dotconnect_user_progress_v1';

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  vibrationEnabled: true,
  theme: 'dark',
};

export const INITIAL_PROGRESS_STATE: PlayerProgressState = {
  highestUnlockedLevel: 1,
  currentLevel: 1,
  levels: {},
  totalStars: 0,
  settings: DEFAULT_SETTINGS,
};

/**
 * Validates, cleans, and sanitizes untrusted or parsed progress data,
 * enforcing schema version, boundary constraints, and counter integrity.
 */
export function sanitizeProgress(parsed: any): PlayerProgressState {
  if (!parsed || typeof parsed !== 'object') {
    return INITIAL_PROGRESS_STATE;
  }

  // Sanitize highestUnlockedLevel: integer between 1 and TOTAL_LEVELS
  const highestUnlockedLevel = Math.max(
    1,
    Math.min(TOTAL_LEVELS, Math.floor(Number(parsed.highestUnlockedLevel) || 1))
  );

  // Sanitize currentLevel: integer between 1 and highestUnlockedLevel
  const rawCurrent = Math.floor(Number(parsed.currentLevel) || 1);
  const currentLevel = Math.max(1, Math.min(highestUnlockedLevel, rawCurrent));

  // Sanitize levels dictionary
  const rawLevels = typeof parsed.levels === 'object' && parsed.levels !== null ? parsed.levels : {};
  const sanitizedLevels: Record<number, PlayerLevelProgress> = {};
  let computedTotalStars = 0;

  for (const key of Object.keys(rawLevels)) {
    const lvlId = Math.floor(Number(key));
    if (lvlId >= 1 && lvlId <= TOTAL_LEVELS) {
      const item = rawLevels[key];
      if (item && typeof item === 'object') {
        const completed = Boolean(item.completed);
        const stars = Math.max(0, Math.min(3, Math.floor(Number(item.stars) || 0)));
        const bestMoves = typeof item.bestMoves === 'number' && item.bestMoves > 0 ? Math.floor(item.bestMoves) : undefined;
        const bestTimeSeconds = typeof item.bestTimeSeconds === 'number' && item.bestTimeSeconds > 0 ? item.bestTimeSeconds : undefined;

        if (completed && stars > 0) {
          sanitizedLevels[lvlId] = {
            completed: true,
            stars,
            bestMoves,
            bestTimeSeconds,
          };
          computedTotalStars += stars;
        }
      }
    }
  }

  // Sanitize settings with defaults
  const settings: GameSettings = {
    soundEnabled: typeof parsed.settings?.soundEnabled === 'boolean' ? parsed.settings.soundEnabled : DEFAULT_SETTINGS.soundEnabled,
    vibrationEnabled: typeof parsed.settings?.vibrationEnabled === 'boolean' ? parsed.settings.vibrationEnabled : DEFAULT_SETTINGS.vibrationEnabled,
    theme: parsed.settings?.theme === 'light' || parsed.settings?.theme === 'dark' || parsed.settings?.theme === 'system'
      ? parsed.settings.theme
      : DEFAULT_SETTINGS.theme,
  };

  return {
    highestUnlockedLevel,
    currentLevel,
    levels: sanitizedLevels,
    totalStars: computedTotalStars,
    settings,
  };
}

/**
 * Migrates data from legacy v1 format or untyped structures to current v2 schema.
 */
export function migrateLegacyProgress(rawLegacy: any): PlayerProgressState {
  const sanitized = sanitizeProgress(rawLegacy);
  return sanitized;
}

/**
 * Loads the player's saved progress with automatic legacy migration and corruption recovery.
 */
export async function loadPlayerProgress(): Promise<PlayerProgressState> {
  try {
    // 1. Try reading current v2 schema
    let rawData = await LocalStorage.getItem(STORAGE_KEY_PROGRESS);

    // 2. If v2 not found, attempt migration from legacy v1
    if (!rawData) {
      const legacyData = await LocalStorage.getItem(LEGACY_STORAGE_KEY_PROGRESS);
      if (legacyData) {
        try {
          const parsedLegacy = JSON.parse(legacyData);
          const migrated = migrateLegacyProgress(parsedLegacy);
          // Save migrated data to v2 storage key
          await savePlayerProgress(migrated);
          return migrated;
        } catch {
          // If legacy data corrupted, fall through to default
        }
      }
      return INITIAL_PROGRESS_STATE;
    }

    const parsed = JSON.parse(rawData);
    return sanitizeProgress(parsed);
  } catch (error) {
    console.warn('[ProgressStorage] Corrupted data detected, safely recovering with default state:', error);
    return INITIAL_PROGRESS_STATE;
  }
}

/**
 * Persists the player's progress with schema version stamp.
 */
export async function savePlayerProgress(state: PlayerProgressState): Promise<boolean> {
  try {
    const payload = {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      updatedAt: Date.now(),
      ...state,
    };
    return await LocalStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(payload));
  } catch (error) {
    console.error('[ProgressStorage] Failed to save player progress:', error);
    return false;
  }
}

/**
 * Records completion for a given level, updates stars, and unlocks the next level.
 */
export function recordLevelCompletion(
  current: PlayerProgressState,
  levelId: number,
  stars: number,
  moves?: number,
  timeSeconds?: number
): PlayerProgressState {
  if (levelId < 1 || levelId > TOTAL_LEVELS) {
    return current;
  }

  const existing = current.levels[levelId];
  const bestStars = Math.max(existing?.stars ?? 0, Math.min(3, Math.max(1, Math.floor(stars))));
  const bestMoves = existing?.bestMoves ? Math.min(existing.bestMoves, moves ?? Infinity) : moves;
  const bestTime = existing?.bestTimeSeconds
    ? Math.min(existing.bestTimeSeconds, timeSeconds ?? Infinity)
    : timeSeconds;

  const nextUnlocked = Math.max(current.highestUnlockedLevel, Math.min(TOTAL_LEVELS, levelId + 1));

  const updatedLevels = {
    ...current.levels,
    [levelId]: {
      completed: true,
      stars: bestStars,
      bestMoves,
      bestTimeSeconds: bestTime,
    },
  };

  let totalStars = 0;
  Object.values(updatedLevels).forEach((lvl) => {
    totalStars += lvl.stars;
  });

  return {
    ...current,
    highestUnlockedLevel: nextUnlocked,
    currentLevel: Math.min(TOTAL_LEVELS, levelId + 1),
    levels: updatedLevels,
    totalStars,
  };
}

export const STORAGE_KEY_LIVES = 'dotconnect_level_lives_v1';

/**
 * Loads remaining lives for a specific level. Defaults to 3 if not stored or corrupted.
 */
export async function loadLevelLives(levelId: number): Promise<number> {
  try {
    const raw = await LocalStorage.getItem(STORAGE_KEY_LIVES);
    if (!raw) return 3;
    const parsed = JSON.parse(raw);
    const lives = parsed?.[levelId];
    if (typeof lives === 'number' && lives >= 0 && lives <= 3) {
      return lives;
    }
    return 3;
  } catch {
    return 3;
  }
}

/**
 * Saves remaining lives for a specific level.
 */
export async function saveLevelLives(levelId: number, lives: number): Promise<void> {
  try {
    const raw = await LocalStorage.getItem(STORAGE_KEY_LIVES);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[levelId] = Math.max(0, Math.min(3, Math.floor(lives)));
    await LocalStorage.setItem(STORAGE_KEY_LIVES, JSON.stringify(parsed));
  } catch {
    // Non-blocking storage save
  }
}

/**
 * Clears remaining lives for a specific level (e.g. upon level completion or reset).
 */
export async function clearLevelLives(levelId: number): Promise<void> {
  try {
    const raw = await LocalStorage.getItem(STORAGE_KEY_LIVES);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    delete parsed[levelId];
    await LocalStorage.setItem(STORAGE_KEY_LIVES, JSON.stringify(parsed));
  } catch {
    // Non-blocking storage clear
  }
}

