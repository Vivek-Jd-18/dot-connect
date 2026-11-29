import { Coordinate, DotColorId, DotPair, PuzzleGameState } from '../types/game';

export type HintInfo = {
  color: DotColorId;
  pair: DotPair;
  message: string;
  solutionCoordinates?: readonly Coordinate[];
};

/**
 * Dynamic hint system:
 * Finds the first unconnected color pair and provides its endpoints and suggested path.
 */
export function getNextHint(
  state: PuzzleGameState,
  solution?: readonly { readonly color: DotColorId; readonly coordinates: readonly Coordinate[] }[]
): HintInfo | null {
  if (state.isWon) {
    return null;
  }

  // Find first pair that is not completed
  for (const pair of state.pairs) {
    if (!state.completedColors.has(pair.color)) {
      const colorName = pair.color.toUpperCase();
      const sol = solution?.find((s) => s.color === pair.color);

      return {
        color: pair.color,
        pair,
        message: `Connect the matching ${colorName} dots!`,
        solutionCoordinates: sol?.coordinates,
      };
    }
  }

  return null;
}

