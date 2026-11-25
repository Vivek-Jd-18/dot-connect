import { LevelData, GridDimension, LevelDifficulty } from '../types/game';
import { LEVELS, LevelWithSolution } from './levelsData';

export type { LevelWithSolution };

export function getAllLevels(): readonly LevelWithSolution[] {
  return LEVELS;
}

export function getLevelById(id: number): LevelWithSolution {
  const level = LEVELS.find((l) => l.id === id);
  if (!level) {
    // Default fallback to Level 1
    return LEVELS[0];
  }
  return level;
}

export function getLevelsByGridSize(size: GridDimension): readonly LevelWithSolution[] {
  return LEVELS.filter((l) => l.gridSize === size);
}

export function getLevelsByDifficulty(difficulty: LevelDifficulty): readonly LevelWithSolution[] {
  return LEVELS.filter((l) => l.difficulty === difficulty);
}
