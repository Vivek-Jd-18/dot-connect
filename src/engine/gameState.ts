import {
  Coordinate,
  LevelData,
  Path,
  PuzzleGameState,
  WinRule,
} from '../types/game';
import { getOccupiedCellKeys } from './winCondition';

/**
 * Creates the initial fresh game state for a specified level.
 */
export function createInitialGameState(level: LevelData): PuzzleGameState {
  const gridSize = level.gridSize;
  const totalCells = gridSize * gridSize;
  const winRule: WinRule =
    level.winRule ?? (level.requireFullCoverage ? 'all_pairs_and_full_coverage' : 'all_pairs_connected');

  return {
    levelId: level.id,
    gridSize,
    pairs: level.pairs,
    winRule,
    paths: {},
    activePath: null,
    completedColors: new Set<string>(),
    isWon: false,
    occupiedCellsCount: 0,
    totalCells,
    movesCount: 0,
  };
}

/**
 * Recalculates derived state fields (occupied cells count, completion, win status) immutably.
 */
export function updateDerivedState(
  state: PuzzleGameState,
  paths: Record<string, Path>,
  activePath: Path | null,
  movesCount?: number
): PuzzleGameState {
  // Combine committed paths with the active path for calculating occupied cells
  const combinedPaths = { ...paths };
  if (activePath) {
    combinedPaths[activePath.color] = activePath;
  }

  const occupiedKeys = getOccupiedCellKeys(combinedPaths);
  const completedColors = new Set<string>();

  for (const pair of state.pairs) {
    const path = combinedPaths[pair.color];
    if (path && path.isComplete) {
      completedColors.add(pair.color);
    }
  }

  const allPairsConnected = completedColors.size === state.pairs.length;
  const isGridFull = occupiedKeys.size === state.totalCells;

  const isWon =
    state.winRule === 'all_pairs_and_full_coverage'
      ? allPairsConnected && isGridFull
      : allPairsConnected;

  return {
    ...state,
    paths,
    activePath,
    completedColors,
    occupiedCellsCount: occupiedKeys.size,
    isWon,
    movesCount: movesCount !== undefined ? movesCount : state.movesCount,
  };
}
