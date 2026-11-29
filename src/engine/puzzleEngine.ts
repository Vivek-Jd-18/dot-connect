import {
  Coordinate,
  DotColorId,
  LevelData,
  Path,
  PuzzleGameState,
} from '../types/game';
import { areCoordsEqual } from './coordinateUtils';
import {
  createInitialGameState,
  updateDerivedState,
} from './gameState';
import {
  findPairByColor,
  findPairByEndpoint,
  validateStart,
  validateStep,
} from './pathValidator';

export type StateListener = (state: PuzzleGameState) => void;

type PathSnapshot = {
  paths: Record<string, Path>;
  movesCount: number;
};

export class PuzzleEngine {
  private state: PuzzleGameState;
  private undoStack: PathSnapshot[] = [];
  private listeners: Set<StateListener> = new Set();

  constructor(level: LevelData) {
    this.state = createInitialGameState(level);
  }

  /**
   * Returns current read-only snapshot of the game state.
   */
  public getState(): PuzzleGameState {
    return this.state;
  }

  /**
   * Begins drawing a path from coordinate.
   * Can start from a dot endpoint or from a cell in an existing path of that color.
   */
  public startPath(coord: Coordinate): boolean {
    if (this.state.isWon) {
      return false;
    }

    const startCheck = validateStart(coord, this.state);
    if (!startCheck.valid || !startCheck.color) {
      return false;
    }

    const color = startCheck.color;
    const existingPath = this.state.paths[color];

    // Save snapshot before mutating path for undo
    this.pushSnapshot();

    let initialCoordinates: Coordinate[];

    // If starting on an existing path, allow rewinding/redrawing from that point
    if (existingPath && existingPath.coordinates.length > 0) {
      const touchIdx = existingPath.coordinates.findIndex((c) => areCoordsEqual(c, coord));
      if (touchIdx !== -1) {
        // Redraw from this touch point
        initialCoordinates = existingPath.coordinates.slice(0, touchIdx + 1);
      } else {
        initialCoordinates = [coord];
      }
    } else {
      initialCoordinates = [coord];
    }

    // Check if initial single coordinate is already complete (rare, only if start and end were somehow identical)
    const activePath: Path = {
      color,
      coordinates: initialCoordinates,
      isComplete: false,
    };

    // Remove old committed path for this color while actively drawing
    const newPaths = { ...this.state.paths };
    delete newPaths[color];

    this.state = updateDerivedState(
      this.state,
      newPaths,
      activePath,
      this.state.movesCount + 1
    );

    this.notify();
    return true;
  }

  /**
   * Extends the currently active path into nextCoord.
   * Supports backtracking and connection completion.
   */
  public extendPath(nextCoord: Coordinate): boolean {
    if (!this.state.activePath || this.state.isWon) {
      return false;
    }

    const activePath = this.state.activePath;
    const currentCoords = activePath.coordinates;
    const head = currentCoords[currentCoords.length - 1];

    // Already on this coordinate
    if (areCoordsEqual(head, nextCoord)) {
      return true;
    }

    const validation = validateStep(nextCoord, activePath, this.state);
    if (!validation.valid) {
      return false;
    }

    let updatedCoords: Coordinate[];
    let isComplete = false;

    if (validation.isBacktrack) {
      // Find where nextCoord is in our current path and truncate to it
      const backtrackIndex = currentCoords.findIndex((c) => areCoordsEqual(c, nextCoord));
      if (backtrackIndex !== -1) {
        updatedCoords = currentCoords.slice(0, backtrackIndex + 1);
      } else {
        // Fallback pop
        updatedCoords = currentCoords.slice(0, currentCoords.length - 1);
      }
      isComplete = false;
    } else {
      updatedCoords = [...currentCoords, nextCoord];
      isComplete = Boolean(validation.isComplete);
    }

    const updatedActivePath: Path = {
      ...activePath,
      coordinates: updatedCoords,
      isComplete,
    };

    // If completed, automatically commit to paths
    if (isComplete) {
      const committedPaths = {
        ...this.state.paths,
        [updatedActivePath.color]: updatedActivePath,
      };
      this.state = updateDerivedState(this.state, committedPaths, null);
    } else {
      this.state = updateDerivedState(this.state, this.state.paths, updatedActivePath);
    }

    this.notify();
    return true;
  }

  /**
   * Completes / commits the active path if valid, or retains incomplete path if player lifted finger.
   */
  public endPath(): boolean {
    if (!this.state.activePath) {
      return false;
    }

    const active = this.state.activePath;
    const updatedPaths = { ...this.state.paths };

    // Commit the path (either complete or partial)
    if (active.coordinates.length > 0) {
      updatedPaths[active.color] = active;
    }

    this.state = updateDerivedState(this.state, updatedPaths, null);
    this.notify();
    return true;
  }

  /**
   * Cancels the active drawing without committing it.
   */
  public cancelPath(): boolean {
    if (!this.state.activePath) {
      return false;
    }

    this.state = updateDerivedState(this.state, this.state.paths, null);
    this.notify();
    return true;
  }

  /**
   * Undoes the last completed or modified path connection.
   */
  public undo(): boolean {
    if (this.undoStack.length === 0) {
      return false;
    }

    const previous = this.undoStack.pop()!;
    this.state = updateDerivedState(
      this.state,
      previous.paths,
      null,
      Math.max(0, this.state.movesCount - 1)
    );

    this.notify();
    return true;
  }

  /**
   * Resets all paths to initial state.
   */
  public reset(): void {
    this.pushSnapshot();
    this.state = updateDerivedState(
      this.state,
      {},
      null,
      0
    );
    this.notify();
  }

  /**
   * Directly connects one color pair from a rewarded hint.
   * Does not count as an invalid move or mistake.
   */
  public commitHintConnection(color: DotColorId, coordinates: readonly Coordinate[]): boolean {
    if (this.state.isWon || coordinates.length < 2) {
      return false;
    }
    this.pushSnapshot();
    const newPath: Path = {
      color,
      coordinates: [...coordinates],
      isComplete: true,
    };
    const newPaths = {
      ...this.state.paths,
      [color]: newPath,
    };
    this.state = updateDerivedState(
      this.state,
      newPaths,
      null,
      this.state.movesCount + 1
    );
    this.notify();
    return true;
  }

  /**
   * Checks whether undo is currently available.
   */
  public canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  /**
   * Subscribes a listener to game state updates.
   */
  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private pushSnapshot(): void {
    // Keep maximum 30 history states to conserve memory
    if (this.undoStack.length >= 30) {
      this.undoStack.shift();
    }
    this.undoStack.push({
      paths: { ...this.state.paths },
      movesCount: this.state.movesCount,
    });
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }
}
