import { Coordinate, GridDimension } from '../types/game';

/**
 * Checks whether two coordinates are identical in row and column.
 */
export function areCoordsEqual(a: Coordinate, b: Coordinate): boolean {
  return a.row === b.row && a.col === b.col;
}

/**
 * Checks whether coordinate b is orthogonally adjacent (Up, Down, Left, Right) to coordinate a.
 * Diagonal coordinates return false.
 */
export function isAdjacent(a: Coordinate, b: Coordinate): boolean {
  const rowDiff = Math.abs(a.row - b.row);
  const colDiff = Math.abs(a.col - b.col);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

/**
 * Checks whether two coordinates are positioned diagonally from each other.
 */
export function isDiagonal(a: Coordinate, b: Coordinate): boolean {
  const rowDiff = Math.abs(a.row - b.row);
  const colDiff = Math.abs(a.col - b.col);
  return rowDiff >= 1 && colDiff >= 1;
}

/**
 * Checks whether a coordinate lies inside the specified grid dimension [0, gridSize - 1].
 */
export function isInBounds(coord: Coordinate, gridSize: GridDimension): boolean {
  return (
    coord.row >= 0 &&
    coord.row < gridSize &&
    coord.col >= 0 &&
    coord.col < gridSize
  );
}

/**
 * Converts a coordinate to a string lookup key: "row,col".
 */
export function coordToKey(coord: Coordinate): string {
  return `${coord.row},${coord.col}`;
}

/**
 * Converts a string lookup key "row,col" back to a Coordinate.
 */
export function keyToCoord(key: string): Coordinate {
  const parts = key.split(',');
  return {
    row: Number(parts[0]),
    col: Number(parts[1]),
  };
}

/**
 * Calculates Manhattan distance between two grid cells.
 */
export function manhattanDistance(a: Coordinate, b: Coordinate): number {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

/**
 * Returns all orthogonal in-bounds neighbors for a coordinate.
 */
export function getNeighbors(coord: Coordinate, gridSize: GridDimension): Coordinate[] {
  const deltas = [
    { row: -1, col: 0 }, // Up
    { row: 1, col: 0 },  // Down
    { row: 0, col: -1 }, // Left
    { row: 0, col: 1 },  // Right
  ];

  const neighbors: Coordinate[] = [];
  for (const delta of deltas) {
    const candidate: Coordinate = {
      row: coord.row + delta.row,
      col: coord.col + delta.col,
    };
    if (isInBounds(candidate, gridSize)) {
      neighbors.push(candidate);
    }
  }
  return neighbors;
}
