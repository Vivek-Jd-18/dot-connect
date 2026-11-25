import {
  DotPair,
  Path,
  PuzzleGameState,
  WinConditionResult,
} from '../types/game';
import { areCoordsEqual, coordToKey } from './coordinateUtils';

/**
 * Computes the unique set of coordinates occupied by all current paths.
 */
export function getOccupiedCellKeys(
  paths: Readonly<Record<string, Path>>
): Set<string> {
  const occupied = new Set<string>();
  for (const colorKey of Object.keys(paths)) {
    const path = paths[colorKey];
    if (path) {
      for (const coord of path.coordinates) {
        occupied.add(coordToKey(coord));
      }
    }
  }
  return occupied;
}

/**
 * Verifies if a single color pair is correctly and completely connected.
 * Must connect start to end (or end to start), be marked isComplete, and be continuous.
 */
export function isPairConnected(pair: DotPair, path?: Path): boolean {
  if (!path || !path.isComplete || path.coordinates.length < 2) {
    return false;
  }

  const first = path.coordinates[0];
  const last = path.coordinates[path.coordinates.length - 1];

  const connectsNormal = areCoordsEqual(first, pair.start) && areCoordsEqual(last, pair.end);
  const connectsReversed = areCoordsEqual(first, pair.end) && areCoordsEqual(last, pair.start);

  return connectsNormal || connectsReversed;
}

/**
 * Evaluates the win condition for the current game state according to the level's win rule.
 */
export function evaluateWinCondition(state: PuzzleGameState): WinConditionResult {
  const { pairs, paths, gridSize, winRule } = state;
  const totalCells = gridSize * gridSize;

  let connectedPairsCount = 0;
  for (const pair of pairs) {
    const path = paths[pair.color];
    if (isPairConnected(pair, path)) {
      connectedPairsCount++;
    }
  }

  const allPairsConnected = connectedPairsCount === pairs.length;
  const occupiedKeys = getOccupiedCellKeys(paths);
  const coveredCellsCount = occupiedKeys.size;
  const isGridFull = coveredCellsCount === totalCells;

  let isWon = false;
  if (winRule === 'all_pairs_and_full_coverage') {
    isWon = allPairsConnected && isGridFull;
  } else {
    // Default: 'all_pairs_connected'
    isWon = allPairsConnected;
  }

  return {
    isWon,
    allPairsConnected,
    isGridFull,
    coveredCellsCount,
    totalCells,
    remainingPairsCount: pairs.length - connectedPairsCount,
  };
}
