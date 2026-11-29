import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { View, StyleSheet, useWindowDimensions, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PuzzleEngine } from '../engine/puzzleEngine';
import { getLevelById } from '../levels/levelRegistry';
import { getNextHint, HintInfo } from '../engine/hintEngine';
import { calculateStarRating } from '../engine/starRating';
import { soundHaptics } from '../services/soundHaptics';
import { GameGrid } from '../components/game/GameGrid';
import { GameHeader } from '../components/game/GameHeader';
import { GameControls } from '../components/game/GameControls';
import { VictoryOverlay } from '../components/game/VictoryOverlay';
import { HintAdModal } from '../components/game/HintAdModal';
import { OutOfLivesModal } from '../components/game/OutOfLivesModal';
import { GameBannerAd } from '../ads/BannerAd';
import { rewardedAdManager } from '../ads/RewardedAdManager';
import { adService } from '../services/adService';
import { useGameProgress } from '../hooks/useGameProgress';
import { loadLevelLives, saveLevelLives, clearLevelLives } from '../storage/progress';
import { ThemeColors } from '../constants/colors';
import { Spacing, MaxContentWidth, TOTAL_LEVELS } from '../constants/theme';

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ levelId?: string }>();
  const levelId = Number(params.levelId) || 1;

  const { progress, completeLevel, setCurrentLevel } = useGameProgress();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // Load level configuration from registry
  const level = useMemo(() => getLevelById(levelId), [levelId]);

  // Instantiate engine for the current level
  const engine = useMemo(() => new PuzzleEngine(level), [level]);
  const [gameState, setGameState] = useState(() => engine.getState());
  const [hint, setHint] = useState<HintInfo | null>(null);
  const [victoryHandled, setVictoryHandled] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);

  // Life System state (3 mistake allowances)
  const [lives, setLives] = useState(3);
  const [outOfLivesVisible, setOutOfLivesVisible] = useState(false);
  const [isLivesAdLoading, setIsLivesAdLoading] = useState(false);
  const [livesAdError, setLivesAdError] = useState<string | null>(null);

  // Rewarded hint modal state
  const [hintModalVisible, setHintModalVisible] = useState(false);
  const [isHintAdLoading, setIsHintAdLoading] = useState(false);
  const [hintAdError, setHintAdError] = useState<string | null>(null);

  const victoryTriggeredRef = useRef(false);

  // Synchronize state when level changes
  useEffect(() => {
    victoryTriggeredRef.current = false;
    setVictoryHandled(false);
    setHint(null);
    setHintModalVisible(false);
    setOutOfLivesVisible(false);
    setIsHintAdLoading(false);
    setIsLivesAdLoading(false);
    setHintAdError(null);
    setLivesAdError(null);
    setGameState(engine.getState());
    setCurrentLevel(level.id);

    // Load persisted lives for this level
    loadLevelLives(level.id).then((savedLives) => {
      setLives(savedLives);
      if (savedLives === 0) {
        setOutOfLivesVisible(true);
      }
    });
  }, [engine, level.id, setCurrentLevel]);

  // Subscribe to engine state updates
  useEffect(() => {
    const unsubscribe = engine.subscribe((newState) => {
      setGameState({ ...newState });

      // Clear active hint once the hinted color is connected
      if (hint && newState.completedColors.has(hint.color)) {
        setHint(null);
      }
    });

    return unsubscribe;
  }, [engine, hint]);

  // Handle victory detection exactly once
  useEffect(() => {
    if (gameState.isWon && !victoryTriggeredRef.current) {
      victoryTriggeredRef.current = true;
      setVictoryHandled(true);

      const optimalMoves = level.optimalMoves || level.pairs.length;
      const stars = calculateStarRating(gameState.movesCount, optimalMoves);
      setEarnedStars(stars);

      // Audio & Haptic celebration
      soundHaptics.playVictory(progress.settings.soundEnabled);
      soundHaptics.vibrateVictory(progress.settings.vibrationEnabled);

      // Persist progress against the current level
      completeLevel(level.id, stars, gameState.movesCount);

      // Clear level mistake storage on successful clear
      clearLevelLives(level.id);

      // Record completed level for interstitial ad pacing
      adService.recordLevelCompleted();
    }
  }, [gameState.isWon, gameState.movesCount, level, progress.settings, completeLevel]);

  // Dynamic responsive grid dimension (maintains 1:1 aspect ratio)
  const availableGridWidth = Math.min(
    windowWidth - Spacing.md * 2,
    MaxContentWidth,
    windowHeight * 0.48
  );
  const gridSizePx = Math.floor(availableGridWidth);

  // Mistake Handler (One mistake per invalid gesture)
  const handleMistake = useCallback(() => {
    if (victoryTriggeredRef.current || gameState.isWon) return;

    setLives((prev) => {
      const nextLives = Math.max(0, prev - 1);
      saveLevelLives(level.id, nextLives);
      if (nextLives === 0) {
        setOutOfLivesVisible(true);
      }
      return nextLives;
    });
  }, [gameState.isWon, level.id]);

  // Control handlers
  const handleUndo = useCallback(() => {
    if (lives <= 0 || outOfLivesVisible) return;
    engine.undo();
  }, [engine, lives, outOfLivesVisible]);

  const handleReset = useCallback(() => {
    setHint(null);
    victoryTriggeredRef.current = false;
    setVictoryHandled(false);
    setLives(3);
    saveLevelLives(level.id, 3);
    engine.reset();
  }, [engine, level.id]);

  const handleHint = useCallback(() => {
    if (lives <= 0 || outOfLivesVisible) return;
    setHintAdError(null);
    setHintModalVisible(true);
  }, [lives, outOfLivesVisible]);

  // Rewarded Ad for Hint
  const handleWatchAdForHint = useCallback(() => {
    setIsHintAdLoading(true);
    setHintAdError(null);

    rewardedAdManager.show('PUZZLE_HINT', {
      onRewardEarned: (rewardType) => {
        if (rewardType === 'PUZZLE_HINT') {
          const nextHint = getNextHint(gameState, level.solution);
          if (nextHint) {
            setHint(nextHint);
            if (nextHint.solutionCoordinates && nextHint.solutionCoordinates.length >= 2) {
              engine.commitHintConnection(nextHint.color, nextHint.solutionCoordinates);
            }
            soundHaptics.playConnect(gameState.completedColors.size + 1, progress.settings.soundEnabled);
          }
          setHintModalVisible(false);
        }
      },
      onAdClosed: () => {
        setIsHintAdLoading(false);
      },
      onError: (errMsg) => {
        setIsHintAdLoading(false);
        setHintAdError(errMsg || 'Ad not available right now. Please try again.');
      },
    });
  }, [engine, gameState, level.solution, progress.settings.soundEnabled]);

  // Rewarded Ad for 3 Extra Lives
  const handleWatchAdForLives = useCallback(() => {
    setIsLivesAdLoading(true);
    setLivesAdError(null);

    rewardedAdManager.show('EXTRA_LIVES', {
      onRewardEarned: (rewardType) => {
        if (rewardType === 'EXTRA_LIVES') {
          setLives(3);
          saveLevelLives(level.id, 3);
          setOutOfLivesVisible(false);
          soundHaptics.playConnect(1, progress.settings.soundEnabled);
        }
      },
      onAdClosed: () => {
        setIsLivesAdLoading(false);
      },
      onError: (errMsg) => {
        setIsLivesAdLoading(false);
        setLivesAdError(errMsg || 'Ad not available right now. Please try again.');
      },
    });
  }, [level.id, progress.settings.soundEnabled]);

  const handleRestartFromOutOfLives = useCallback(() => {
    setOutOfLivesVisible(false);
    handleReset();
  }, [handleReset]);

  const handleReturnToLevels = useCallback(() => {
    setOutOfLivesVisible(false);
    router.replace('/levels');
  }, [router]);

  const handleNextLevel = useCallback(() => {
    const proceed = () => {
      victoryTriggeredRef.current = false;
      setVictoryHandled(false);
      if (level.id < TOTAL_LEVELS) {
        router.replace({
          pathname: '/game',
          params: { levelId: (level.id + 1).toString() },
        });
      } else {
        router.replace('/levels');
      }
    };

    // Show interstitial at natural break if frequency criteria are met
    adService.showInterstitialIfEligible(proceed);
  }, [level.id, router]);

  const handleReplay = useCallback(() => {
    handleReset();
  }, [handleReset]);

  const handleHome = useCallback(() => {
    router.replace('/');
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.container}>
        {/* Header with Level info, Stars and Life Indicator */}
        <GameHeader
          levelId={level.id}
          difficulty={level.difficulty}
          movesCount={gameState.movesCount}
          stars={earnedStars}
          lives={lives}
          onBack={() => router.back()}
        />

        {/* Optional Hint message */}
        {hint && (
          <View style={styles.hintBanner}>
            <Text style={styles.hintText}>{hint.message}</Text>
          </View>
        )}

        {/* Interactive Touch Grid */}
        <View style={styles.gridWrapper}>
          <GameGrid
            key={`grid-${level.id}`}
            engine={engine}
            state={gameState}
            hintedColor={hint?.color ?? null}
            gridSizePx={gridSizePx}
            soundEnabled={progress.settings.soundEnabled}
            vibrationEnabled={progress.settings.vibrationEnabled}
            disabled={lives <= 0 || outOfLivesVisible}
            onMistake={handleMistake}
          />
        </View>

        {/* Control Buttons */}
        <View style={styles.controlsWrapper}>
          <GameControls
            canUndo={engine.canUndo() && lives > 0}
            onUndo={handleUndo}
            onReset={handleReset}
            onHint={handleHint}
          />
        </View>

        {/* Dedicated Banner Ad at bottom (outside grid & controls) */}
        <GameBannerAd style={styles.bannerAd} />

        {/* Enhanced Victory Modal */}
        <VictoryOverlay
          visible={victoryHandled}
          levelId={level.id}
          stars={earnedStars}
          moves={gameState.movesCount}
          onNextLevel={handleNextLevel}
          onReplay={handleReplay}
          onHome={handleHome}
        />

        {/* Rewarded Hint Confirmation Modal */}
        <HintAdModal
          visible={hintModalVisible && !outOfLivesVisible}
          isLoading={isHintAdLoading}
          errorMessage={hintAdError}
          onClose={() => setHintModalVisible(false)}
          onWatchAd={handleWatchAdForHint}
        />

        {/* Out of Lives Modal (Exhausted 3 mistakes) */}
        <OutOfLivesModal
          visible={outOfLivesVisible && !victoryHandled}
          isLoading={isLivesAdLoading}
          errorMessage={livesAdError}
          onWatchAdForLives={handleWatchAdForLives}
          onRestartLevel={handleRestartFromOutOfLives}
          onReturnToLevels={handleReturnToLevels}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: ThemeColors.dark.background,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  hintBanner: {
    backgroundColor: '#0284C7',
    paddingVertical: 5,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 4,
  },
  hintText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  gridWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlsWrapper: {
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingBottom: 2,
  },
  bannerAd: {
    width: '100%',
  },
});
