import {
  Coordinate,
  DotColorId,
  DotPair,
  Path,
  PuzzleGameState,
  ValidationResult,
} from '../types/game';
import {
  areCoordsEqual,
  isAdjacent,
  isDiagonal,
  isInBounds,
} from './coordinateUtils';

/**
 * Locates an endpoint pair matching the given coordinate, or null if cell is not a dot endpoint.
 */
export function findPairByEndpoint(
  coord: Coordinate,
  pairs: readonly DotPair[]
): { pair: DotPair; isStart: boolean } | null {
  for (const pair of pairs) {
    if (areCoordsEqual(coord, pair.start)) {
      return { pair, isStart: true };
    }
    if (areCoordsEqual(coord, pair.end)) {
      return { pair, isStart: false };
    }
  }
  return null;
}

/**
 * Finds the dot pair for a given color.
 */
export function findPairByColor(
  color: DotColorId,
  pairs: readonly DotPair[]
): DotPair | null {
  for (const pair of pairs) {
    if (pair.color === color) {
      return pair;
    }
  }
  return null;
}

/**
 * Checks if the coordinate is the matching other endpoint for the active color.
 */
export function isMatchingOppositeEndpoint(
  coord: Coordinate,
  activeColor: DotColorId,
  startCoord: Coordinate,
  pairs: readonly DotPair[]
): boolean {
  const pair = findPairByColor(activeColor, pairs);
  if (!pair) return false;

  const target = areCoordsEqual(startCoord, pair.start) ? pair.end : pair.start;
  return areCoordsEqual(coord, target);
}

/**
 * Checks if the coordinate is an endpoint belonging to a DIFFERENT color pair.
 */
export function isUnrelatedEndpoint(
  coord: Coordinate,
  activeColor: DotColorId,
  pairs: readonly DotPair[]
): boolean {
  const endpointInfo = findPairByEndpoint(coord, pairs);
  if (!endpointInfo) return false;
  return endpointInfo.pair.color !== activeColor;
}

/**
 * Validates whether drawing can start from a specified coordinate.
 * Can start from:
 * 1. Any dot endpoint.
 * 2. An existing path segment of a color (to redraw or edit from that point).
 */
export function validateStart(
  coord: Coordinate,
  state: PuzzleGameState
): { valid: boolean; color?: DotColorId; reason?: string } {
  if (!isInBounds(coord, state.gridSize)) {
    return { valid: false, reason: 'Coordinate is out of grid bounds.' };
  }

  // Check if starting directly on an endpoint dot
  const endpointMatch = findPairByEndpoint(coord, state.pairs);
  if (endpointMatch) {
    return {
      valid: true,
      color: endpointMatch.pair.color,
    };
  }

  // Check if starting on an existing path of any color
  for (const colorKey of Object.keys(state.paths)) {
    const path = state.paths[colorKey];
    if (path && path.coordinates.some((c) => areCoordsEqual(c, coord))) {
      return {
        valid: true,
        color: path.color,
      };
    }
  }

  return {
    valid: false,
    reason: 'Cannot start path: cell is not a colored dot or part of an existing path.',
  };
}

/**
 * Validates whether the active path can be extended into nextCoord.
 */
export function validateStep(
  nextCoord: Coordinate,
  activePath: Path,
  state: PuzzleGameState
): ValidationResult {
  const { coordinates, color } = activePath;
  const currentHead = coordinates[coordinates.length - 1];

  // 1. Boundary check
  if (!isInBounds(nextCoord, state.gridSize)) {
    return { valid: false, reason: 'Movement is outside the grid bounds.' };
  }

  // 2. No-op if tapping current head
  if (areCoordsEqual(nextCoord, currentHead)) {
    return { valid: true };
  }

  // 3. Rewind / Backtrack check: if nextCoord is already in the active path,
  // truncating to that cell is valid and preserves continuous path state.
  const selfOverlapIndex = coordinates.findIndex((c) => areCoordsEqual(c, nextCoord));
  if (selfOverlapIndex !== -1) {
    return {
      valid: true,
      isBacktrack: true,
    };
  }

  // 4. Reject diagonal forward movement
  if (isDiagonal(currentHead, nextCoord)) {
    return { valid: false, reason: 'Diagonal movement is strictly rejected.' };
  }

  // 5. Must be adjacent (orthogonal) for new forward cells
  if (!isAdjacent(currentHead, nextCoord)) {
    return { valid: false, reason: 'Movement must be to an orthogonally adjacent cell.' };
  }

  // 6. Cannot move forward if active path is already complete
  if (activePath.isComplete) {
    return {
      valid: false,
      reason: 'Path is already connected to its target endpoint.',
    };
  }

  // 7. Prevent entering an unrelated endpoint (a dot belonging to another color)
  if (isUnrelatedEndpoint(nextCoord, color, state.pairs)) {
    return {
      valid: false,
      reason: 'Cannot enter an endpoint belonging to a different color.',
    };
  }

  // 8. Prevent entering a cell occupied by another color's path
  for (const otherColor of Object.keys(state.paths)) {
    if (otherColor === color) continue;
    const otherPath = state.paths[otherColor];
    if (otherPath && otherPath.coordinates.some((c) => areCoordsEqual(c, nextCoord))) {
      return {
        valid: false,
        reason: `Collision detected: cell is occupied by ${otherColor} path.`,
      };
    }
  }

  // 9. Check if target is the matching opposite endpoint
  const startCoord = coordinates[0];
  const isMatchingEnd = isMatchingOppositeEndpoint(nextCoord, color, startCoord, state.pairs);

  return {
    valid: true,
    isComplete: isMatchingEnd,
  };
}
