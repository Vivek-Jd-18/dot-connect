/**
 * Star Rating System for DotConnect.
 *
 * Rules:
 * - 3 Stars: Solved in optimal moves (optimalMoves = number of dot pairs).
 * - 2 Stars: Solved in <= 1.5x optimal moves.
 * - 1 Star: Solved with additional moves.
 */
export function calculateStarRating(
  movesCount: number,
  optimalMoves: number
): number {
  if (optimalMoves <= 0) return 3;

  const twoStarThreshold = Math.ceil(optimalMoves * 1.5);

  if (movesCount <= optimalMoves) {
    return 3;
  }
  if (movesCount <= twoStarThreshold) {
    return 2;
  }
  return 1;
}
