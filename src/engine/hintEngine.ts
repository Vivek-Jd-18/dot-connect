import { DotColorId, DotPair, PuzzleGameState } from '../types/game';

export type HintInfo = {
  color: DotColorId;
  pair: DotPair;
  message: string;
};

/**
 * Basic hint system:
 * Finds the first unconnected color pair and provides its endpoints and guidance.
 */
export function getNextHint(state: PuzzleGameState): HintInfo | null {
  if (state.isWon) {
    return null;
  }

  // Find first pair that is not completed
  for (const pair of state.pairs) {
    if (!state.completedColors.has(pair.color)) {
      const colorName = pair.color.toUpperCase();
      return {
        color: pair.color,
        pair,
        message: `Connect the matching ${colorName} dots!`,
      };
    }
  }

  return null;
}
