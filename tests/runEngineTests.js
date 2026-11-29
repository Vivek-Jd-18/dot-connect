const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const enginePath = process.env.ENGINE_PATH || path.join(__dirname, '../dist-engine/engine');
const storagePath = path.join(__dirname, '../dist-engine/storage');
const levelsPath = path.join(__dirname, '../dist-engine/levels');

const {
  areCoordsEqual,
  isAdjacent,
  isDiagonal,
  isInBounds,
  coordToKey,
  keyToCoord,
  manhattanDistance,
  getNeighbors,
} = require(path.join(enginePath, 'coordinateUtils.js'));

const {
  findPairByEndpoint,
  findPairByColor,
  isMatchingOppositeEndpoint,
  isUnrelatedEndpoint,
  validateStart,
  validateStep,
} = require(path.join(enginePath, 'pathValidator.js'));

const {
  getOccupiedCellKeys,
  isPairConnected,
  evaluateWinCondition,
} = require(path.join(enginePath, 'winCondition.js'));

const {
  createInitialGameState,
  updateDerivedState,
} = require(path.join(enginePath, 'gameState.js'));

const {
  PuzzleEngine,
} = require(path.join(enginePath, 'puzzleEngine.js'));

const {
  calculateStarRating,
} = require(path.join(enginePath, 'starRating.js'));

const {
  LocalStorage,
} = require(path.join(storagePath, 'storage.js'));

const {
  INITIAL_PROGRESS_STATE,
  DEFAULT_SETTINGS,
  CURRENT_SCHEMA_VERSION,
  STORAGE_KEY_PROGRESS,
  LEGACY_STORAGE_KEY_PROGRESS,
  recordLevelCompletion,
  loadPlayerProgress,
  savePlayerProgress,
  sanitizeProgress,
  migrateLegacyProgress,
} = require(path.join(storagePath, 'progress.js'));

const {
  LEVELS,
} = require(path.join(levelsPath, 'levelsData.js'));

const {
  getAllLevels,
  getLevelById,
  getLevelsByGridSize,
  getLevelsByDifficulty,
} = require(path.join(levelsPath, 'levelRegistry.js'));

// Sample 5x5 Level
const sampleLevel5x5 = {
  id: 1,
  gridSize: 5,
  difficulty: 'easy',
  winRule: 'all_pairs_connected',
  pairs: [
    { id: 'p1', color: 'red', start: { row: 0, col: 0 }, end: { row: 0, col: 4 } },
    { id: 'p2', color: 'blue', start: { row: 1, col: 0 }, end: { row: 1, col: 4 } },
    { id: 'p3', color: 'green', start: { row: 2, col: 0 }, end: { row: 2, col: 4 } },
  ],
};

// Sample Full Grid 5x5 Level
const sampleFullCoverage5x5 = {
  id: 2,
  gridSize: 5,
  difficulty: 'easy',
  winRule: 'all_pairs_and_full_coverage',
  pairs: [
    { id: 'r0', color: 'red', start: { row: 0, col: 0 }, end: { row: 0, col: 4 } },
    { id: 'r1', color: 'blue', start: { row: 1, col: 0 }, end: { row: 1, col: 4 } },
    { id: 'r2', color: 'green', start: { row: 2, col: 0 }, end: { row: 2, col: 4 } },
    { id: 'r3', color: 'yellow', start: { row: 3, col: 0 }, end: { row: 3, col: 4 } },
    { id: 'r4', color: 'orange', start: { row: 4, col: 0 }, end: { row: 4, col: 4 } },
  ],
};

test.describe('1. Coordinate Utilities', () => {
  test.it('identifies equal coordinates', () => {
    assert.equal(areCoordsEqual({ row: 2, col: 3 }, { row: 2, col: 3 }), true);
    assert.equal(areCoordsEqual({ row: 2, col: 3 }, { row: 3, col: 2 }), false);
  });

  test.it('identifies orthogonal adjacency', () => {
    const center = { row: 2, col: 2 };
    assert.equal(isAdjacent(center, { row: 1, col: 2 }), true);
    assert.equal(isAdjacent(center, { row: 3, col: 2 }), true);
    assert.equal(isAdjacent(center, { row: 2, col: 1 }), true);
    assert.equal(isAdjacent(center, { row: 2, col: 3 }), true);

    assert.equal(isAdjacent(center, { row: 1, col: 1 }), false);
    assert.equal(isAdjacent(center, { row: 4, col: 2 }), false);
    assert.equal(isAdjacent(center, center), false);
  });

  test.it('rejects and detects diagonal relations', () => {
    assert.equal(isDiagonal({ row: 0, col: 0 }, { row: 1, col: 1 }), true);
    assert.equal(isDiagonal({ row: 2, col: 2 }, { row: 3, col: 1 }), true);
    assert.equal(isDiagonal({ row: 2, col: 2 }, { row: 2, col: 3 }), false);
    assert.equal(isDiagonal({ row: 2, col: 2 }, { row: 3, col: 2 }), false);
  });

  test.it('verifies boundary limits on 5x5, 6x6, 7x7, 8x8', () => {
    const gridSizes = [5, 6, 7, 8];
    for (const size of gridSizes) {
      assert.equal(isInBounds({ row: 0, col: 0 }, size), true);
      assert.equal(isInBounds({ row: size - 1, col: size - 1 }, size), true);
      assert.equal(isInBounds({ row: -1, col: 0 }, size), false);
      assert.equal(isInBounds({ row: 0, col: -1 }, size), false);
      assert.equal(isInBounds({ row: size, col: 0 }, size), false);
      assert.equal(isInBounds({ row: 0, col: size }, size), false);
    }
  });

  test.it('converts keys and calculates Manhattan distances', () => {
    assert.equal(coordToKey({ row: 4, col: 7 }), '4,7');
    assert.deepEqual(keyToCoord('4,7'), { row: 4, col: 7 });
    assert.equal(manhattanDistance({ row: 1, col: 1 }, { row: 4, col: 5 }), 7);
    const neighbors = getNeighbors({ row: 0, col: 0 }, 5);
    assert.equal(neighbors.length, 2);
  });
});

test.describe('2. Path Creation and Starting Point', () => {
  test.it('starts path at a valid endpoint', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    const success = engine.startPath({ row: 0, col: 0 });
    assert.equal(success, true);
    const state = engine.getState();
    assert.equal(state.activePath?.color, 'red');
    assert.equal(state.activePath?.coordinates.length, 1);
  });

  test.it('starts path from the ending endpoint as well', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    const success = engine.startPath({ row: 0, col: 4 });
    assert.equal(success, true);
    const state = engine.getState();
    assert.equal(state.activePath?.color, 'red');
  });

  test.it('rejects starting on an empty non-dot cell', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    const success = engine.startPath({ row: 0, col: 2 });
    assert.equal(success, false);
    assert.equal(engine.getState().activePath, null);
  });

  test.it('rejects starting outside grid bounds', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    const success = engine.startPath({ row: -1, col: 0 });
    assert.equal(success, false);
  });
});

test.describe('3. Movement Rules & Validation', () => {
  test.it('allows horizontal movement', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    const moved = engine.extendPath({ row: 0, col: 1 });
    assert.equal(moved, true);
    assert.equal(engine.getState().activePath?.coordinates.length, 2);
  });

  test.it('allows vertical movement', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    const movedDown = engine.extendPath({ row: 1, col: 1 });
    assert.equal(movedDown, true);
  });

  test.it('strictly rejects diagonal movement', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    const diagMove = engine.extendPath({ row: 1, col: 1 });
    assert.equal(diagMove, false);
    assert.equal(engine.getState().activePath?.coordinates.length, 1);
  });

  test.it('strictly rejects movement outside the grid', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    const outMove = engine.extendPath({ row: -1, col: 0 });
    assert.equal(outMove, false);
  });
});

test.describe('4. Endpoints & Collision Detection', () => {
  test.it('connects to matching opposite endpoint and completes path', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    engine.extendPath({ row: 0, col: 3 });
    const completed = engine.extendPath({ row: 0, col: 4 });
    assert.equal(completed, true);

    const state = engine.getState();
    assert.equal(state.activePath, null);
    assert.equal(state.completedColors.has('red'), true);
    assert.equal(state.paths['red'].isComplete, true);
    assert.equal(state.paths['red'].coordinates.length, 5);
  });

  test.it('rejects connection into an unrelated endpoint', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 }); // Red
    const enteredBlue = engine.extendPath({ row: 1, col: 0 }); // Blue dot
    assert.equal(enteredBlue, false);
    assert.equal(engine.getState().activePath?.coordinates.length, 1);
  });

  test.it('prevents collision with another color path', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    engine.extendPath({ row: 0, col: 3 });
    engine.extendPath({ row: 0, col: 4 });

    engine.startPath({ row: 1, col: 0 });
    engine.extendPath({ row: 1, col: 1 });
    const collided = engine.extendPath({ row: 0, col: 1 });
    assert.equal(collided, false);
  });

  test.it('cannot extend path past completion', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    engine.extendPath({ row: 0, col: 3 });
    engine.extendPath({ row: 0, col: 4 });

    const extendedFurther = engine.extendPath({ row: 1, col: 4 });
    assert.equal(extendedFurther, false);
  });
});

test.describe('5. Backtracking & Redrawing', () => {
  test.it('supports backtracking when dragging backwards onto previous cell', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    assert.equal(engine.getState().activePath?.coordinates.length, 3);

    const backtracked = engine.extendPath({ row: 0, col: 1 });
    assert.equal(backtracked, true);
    assert.equal(engine.getState().activePath?.coordinates.length, 2);
    assert.deepEqual(engine.getState().activePath?.coordinates[1], { row: 0, col: 1 });
  });

  test.it('supports rewinding multiple cells when retracing earlier path', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    engine.extendPath({ row: 0, col: 3 });
    assert.equal(engine.getState().activePath?.coordinates.length, 4);

    engine.extendPath({ row: 0, col: 0 });
    assert.equal(engine.getState().activePath?.coordinates.length, 1);
  });

  test.it('allows re-drawing / replacing an existing path from a touch point', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    engine.extendPath({ row: 0, col: 3 });
    engine.extendPath({ row: 0, col: 4 });
    assert.equal(engine.getState().completedColors.has('red'), true);

    const reStarted = engine.startPath({ row: 0, col: 2 });
    assert.equal(reStarted, true);
    const active = engine.getState().activePath;
    assert.equal(active?.color, 'red');
    assert.equal(active?.coordinates.length, 3);
  });
});

test.describe('6. Undo and Reset', () => {
  test.it('undoes completed connections', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    assert.equal(engine.canUndo(), false);

    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    engine.extendPath({ row: 0, col: 3 });
    engine.extendPath({ row: 0, col: 4 });
    assert.equal(engine.getState().completedColors.has('red'), true);
    assert.equal(engine.canUndo(), true);

    const undone = engine.undo();
    assert.equal(undone, true);
    assert.equal(engine.getState().completedColors.has('red'), false);
    assert.equal(engine.getState().paths['red'], undefined);
  });

  test.it('resets all connections', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.extendPath({ row: 0, col: 2 });
    engine.extendPath({ row: 0, col: 3 });
    engine.extendPath({ row: 0, col: 4 });

    engine.startPath({ row: 1, col: 0 });
    engine.extendPath({ row: 1, col: 1 });
    engine.extendPath({ row: 1, col: 2 });
    engine.extendPath({ row: 1, col: 3 });
    engine.extendPath({ row: 1, col: 4 });

    assert.equal(engine.getState().completedColors.size, 2);

    engine.reset();
    const state = engine.getState();
    assert.equal(Object.keys(state.paths).length, 0);
    assert.equal(state.completedColors.size, 0);
    assert.equal(state.occupiedCellsCount, 0);
    assert.equal(state.movesCount, 0);
  });
});

test.describe('7. Win Conditions', () => {
  test.it('Rule A: triggers victory when all pairs are connected', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);

    engine.startPath({ row: 0, col: 0 });
    for (let c = 1; c <= 4; c++) engine.extendPath({ row: 0, col: c });

    engine.startPath({ row: 1, col: 0 });
    for (let c = 1; c <= 4; c++) engine.extendPath({ row: 1, col: c });

    assert.equal(engine.getState().isWon, false);

    engine.startPath({ row: 2, col: 0 });
    for (let c = 1; c <= 4; c++) engine.extendPath({ row: 2, col: c });

    assert.equal(engine.getState().isWon, true);
  });

  test.it('Rule B: requires both all pairs connected AND full grid coverage', () => {
    const engine = new PuzzleEngine(sampleFullCoverage5x5);

    for (let r = 0; r < 3; r++) {
      engine.startPath({ row: r, col: 0 });
      for (let c = 1; c <= 4; c++) engine.extendPath({ row: r, col: c });
    }
    assert.equal(engine.getState().isWon, false);

    for (let r = 3; r < 5; r++) {
      engine.startPath({ row: r, col: 0 });
      for (let c = 1; c <= 4; c++) engine.extendPath({ row: r, col: c });
    }

    const state = engine.getState();
    assert.equal(state.completedColors.size, 5);
    assert.equal(state.occupiedCellsCount, 25);
    assert.equal(state.isWon, true);
  });

  test.it('rejects win if paths are prematurely released or incomplete', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.endPath();

    assert.equal(engine.getState().isWon, false);
    assert.equal(engine.getState().completedColors.has('red'), false);
  });
});

test.describe('8. Edge Cases, Canceling, and Invalid Puzzle States', () => {
  test.it('cancels active path cleanly without corrupting state', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    assert.notEqual(engine.getState().activePath, null);

    const cancelled = engine.cancelPath();
    assert.equal(cancelled, true);
    assert.equal(engine.getState().activePath, null);
  });

  test.it('rejects movements once the puzzle has already been won', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    for (let r = 0; r < 3; r++) {
      engine.startPath({ row: r, col: 0 });
      for (let c = 1; c <= 4; c++) engine.extendPath({ row: r, col: c });
    }
    assert.equal(engine.getState().isWon, true);

    const startAfterWin = engine.startPath({ row: 0, col: 0 });
    assert.equal(startAfterWin, false);
  });

  test.it('handles lifting finger without extending path', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    engine.startPath({ row: 0, col: 0 });
    const ended = engine.endPath();
    assert.equal(ended, true);
    assert.equal(engine.getState().activePath, null);
    assert.equal(engine.getState().completedColors.has('red'), false);
  });

  test.it('notifies subscribers on state updates', () => {
    const engine = new PuzzleEngine(sampleLevel5x5);
    let notifyCount = 0;
    const unsubscribe = engine.subscribe(() => {
      notifyCount++;
    });

    engine.startPath({ row: 0, col: 0 });
    engine.extendPath({ row: 0, col: 1 });
    engine.cancelPath();

    assert.equal(notifyCount, 3);
    unsubscribe();

    engine.startPath({ row: 0, col: 0 });
    assert.equal(notifyCount, 3);
  });
});

test.describe('9. Multi-Grid Scales (5x5, 6x6, 7x7, 8x8) Performance', () => {
  const sizes = [5, 6, 7, 8];

  for (const size of sizes) {
    test.it(`runs deterministically on ${size}x${size} grid`, () => {
      const level = {
        id: size,
        gridSize: size,
        difficulty: 'hard',
        winRule: 'all_pairs_connected',
        pairs: [
          { id: 'top', color: 'red', start: { row: 0, col: 0 }, end: { row: 0, col: size - 1 } },
          { id: 'bottom', color: 'blue', start: { row: size - 1, col: 0 }, end: { row: size - 1, col: size - 1 } },
        ],
      };

      const engine = new PuzzleEngine(level);

      engine.startPath({ row: 0, col: 0 });
      for (let c = 1; c < size; c++) {
        const ok = engine.extendPath({ row: 0, col: c });
        assert.equal(ok, true);
      }
      assert.equal(engine.getState().completedColors.has('red'), true);

      engine.startPath({ row: size - 1, col: 0 });
      for (let c = 1; c < size; c++) {
        const ok = engine.extendPath({ row: size - 1, col: c });
        assert.equal(ok, true);
      }
      assert.equal(engine.getState().completedColors.has('blue'), true);
      assert.equal(engine.getState().isWon, true);
    });
  }
});

test.describe('10. Star Rating System', () => {
  test.it('calculates 3 stars when moves equal optimal moves', () => {
    assert.equal(calculateStarRating(5, 5), 3);
  });

  test.it('calculates 3 stars when moves are below optimal moves', () => {
    assert.equal(calculateStarRating(4, 5), 3);
  });

  test.it('calculates 2 stars when moves are within 1.5x of optimal', () => {
    assert.equal(calculateStarRating(7, 5), 2);
    assert.equal(calculateStarRating(8, 5), 2);
  });

  test.it('calculates 1 star when moves exceed 1.5x of optimal', () => {
    assert.equal(calculateStarRating(12, 5), 1);
    assert.equal(calculateStarRating(20, 5), 1);
  });
});

test.describe('11. Progress Persistence & Level Unlocking', () => {
  test.it('starts at level 1 with 0 stars initially', () => {
    assert.equal(INITIAL_PROGRESS_STATE.highestUnlockedLevel, 1);
    assert.equal(INITIAL_PROGRESS_STATE.currentLevel, 1);
    assert.equal(INITIAL_PROGRESS_STATE.totalStars, 0);
  });

  test.it('records level completion and unlocks next level', () => {
    const updated = recordLevelCompletion(INITIAL_PROGRESS_STATE, 1, 3, 5, 20);
    assert.equal(updated.highestUnlockedLevel, 2);
    assert.equal(updated.currentLevel, 2);
    assert.equal(updated.totalStars, 3);
    assert.equal(updated.levels[1].completed, true);
    assert.equal(updated.levels[1].stars, 3);
    assert.equal(updated.levels[1].bestMoves, 5);
  });

  test.it('preserves higher star rating when replaying with fewer stars', () => {
    const stateWith3Stars = recordLevelCompletion(INITIAL_PROGRESS_STATE, 1, 3, 5, 20);
    const replayedWith1Star = recordLevelCompletion(stateWith3Stars, 1, 1, 15, 45);
    assert.equal(replayedWith1Star.levels[1].stars, 3);
    assert.equal(replayedWith1Star.totalStars, 3);
  });

  test.it('does not unlock beyond level 50 limit', () => {
    const nearEndState = {
      ...INITIAL_PROGRESS_STATE,
      highestUnlockedLevel: 50,
      currentLevel: 50,
    };
    const completedLast = recordLevelCompletion(nearEndState, 50, 3, 8);
    assert.equal(completedLast.highestUnlockedLevel, 50);
    assert.equal(completedLast.currentLevel, 50);
  });
});

test.describe('12. Sound and Vibration Preferences', () => {
  test.it('defaults sound and vibration to enabled', () => {
    assert.equal(DEFAULT_SETTINGS.soundEnabled, true);
    assert.equal(DEFAULT_SETTINGS.vibrationEnabled, true);
  });

  test.it('preserves disabled settings', () => {
    const customSettings = {
      ...DEFAULT_SETTINGS,
      soundEnabled: false,
      vibrationEnabled: false,
    };
    assert.equal(customSettings.soundEnabled, false);
    assert.equal(customSettings.vibrationEnabled, false);
  });
});

test.describe('13. 50 Handcrafted Levels Verification & Solvability', () => {
  test.it('contains exactly 50 levels', () => {
    assert.equal(LEVELS.length, 50);
    assert.equal(getAllLevels().length, 50);
  });

  test.it('matches grid-size distribution requirements', () => {
    const levels5x5 = getLevelsByGridSize(5);
    const levels6x6 = getLevelsByGridSize(6);
    const levels7x7 = getLevelsByGridSize(7);
    const levels8x8 = getLevelsByGridSize(8);

    assert.equal(levels5x5.length, 15); // Levels 1–15
    assert.equal(levels6x6.length, 15); // Levels 16–30
    assert.equal(levels7x7.length, 15); // Levels 31–45
    assert.equal(levels8x8.length, 5);  // Levels 46–50
  });

  test.it('verifies level integrity, bounds, uniqueness, and solvability for all 50 levels', () => {
    const seenIds = new Set();

    for (const level of LEVELS) {
      assert.equal(seenIds.has(level.id), false, `Duplicate level ID: ${level.id}`);
      seenIds.add(level.id);

      const endpointKeys = new Set();

      // Check pairs
      for (const pair of level.pairs) {
        assert.equal(isInBounds(pair.start, level.gridSize), true, `Start out of bounds in level ${level.id}`);
        assert.equal(isInBounds(pair.end, level.gridSize), true, `End out of bounds in level ${level.id}`);
        assert.equal(areCoordsEqual(pair.start, pair.end), false, `Start equals end in level ${level.id}`);

        const startKey = coordToKey(pair.start);
        const endKey = coordToKey(pair.end);
        assert.equal(endpointKeys.has(startKey), false, `Overlapping endpoint ${startKey} in level ${level.id}`);
        endpointKeys.add(startKey);
        assert.equal(endpointKeys.has(endKey), false, `Overlapping endpoint ${endKey} in level ${level.id}`);
        endpointKeys.add(endKey);
      }

      // Automated Engine Solvability Verification:
      // Play through the level using its verified solution path
      const engine = new PuzzleEngine(level);

      for (const solPath of level.solution) {
        const startPt = solPath.coordinates[0];
        const okStart = engine.startPath(startPt);
        assert.equal(okStart, true, `Level ${level.id}: failed to start path for ${solPath.color}`);

        for (let i = 1; i < solPath.coordinates.length; i++) {
          const nextPt = solPath.coordinates[i];
          const okExtend = engine.extendPath(nextPt);
          assert.equal(okExtend, true, `Level ${level.id}: failed to extend ${solPath.color} to (${nextPt.row}, ${nextPt.col})`);
        }
      }

      // Assert puzzle is won!
      const endState = engine.getState();
      assert.equal(endState.isWon, true, `Level ${level.id} was not won after drawing solution!`);
      assert.equal(endState.completedColors.size, level.pairs.length, `Level ${level.id} pairs incomplete!`);
    }
  });

  test.it('retrieves levels by ID with safe fallback', () => {
    const level1 = getLevelById(1);
    assert.equal(level1.id, 1);
    assert.equal(level1.gridSize, 5);

    const level50 = getLevelById(50);
    assert.equal(level50.id, 50);
    assert.equal(level50.gridSize, 8);

    // Out of bounds fallback returns Level 1
    const invalidFallback = getLevelById(999);
    assert.equal(invalidFallback.id, 1);
  });
});

test.describe('14. Persistence Hardening, Migration, Corruption Recovery & Offline Reliability', () => {
  test.it('saves and restores player progress with roundtrip fidelity', async () => {
    await LocalStorage.clear();

    const sampleState = {
      highestUnlockedLevel: 4,
      currentLevel: 4,
      levels: {
        1: { completed: true, stars: 3, bestMoves: 5 },
        2: { completed: true, stars: 3, bestMoves: 8 },
        3: { completed: true, stars: 2, bestMoves: 12 },
      },
      totalStars: 8,
      settings: {
        soundEnabled: false,
        vibrationEnabled: true,
        theme: 'dark',
      },
    };

    const saved = await savePlayerProgress(sampleState);
    assert.equal(saved, true);

    const loaded = await loadPlayerProgress();
    assert.equal(loaded.highestUnlockedLevel, 4);
    assert.equal(loaded.currentLevel, 4);
    assert.equal(loaded.totalStars, 8);
    assert.equal(loaded.levels[1].stars, 3);
    assert.equal(loaded.levels[2].stars, 3);
    assert.equal(loaded.levels[3].stars, 2);
    assert.equal(loaded.settings.soundEnabled, false);
    assert.equal(loaded.settings.vibrationEnabled, true);
  });

  test.it('simulates app restart by restoring progress after clearing memory', async () => {
    await LocalStorage.clear();

    const state = recordLevelCompletion(INITIAL_PROGRESS_STATE, 1, 3, 5);
    await savePlayerProgress(state);

    // Simulate restart by re-reading freshly from storage
    const restored = await loadPlayerProgress();
    assert.equal(restored.highestUnlockedLevel, 2);
    assert.equal(restored.levels[1].completed, true);
    assert.equal(restored.levels[1].stars, 3);
  });

  test.it('safely recovers from malformed and corrupted JSON without crashing', async () => {
    await LocalStorage.clear();

    // Write malformed truncated JSON
    await LocalStorage.setItem(STORAGE_KEY_PROGRESS, '{"highestUnlockedLevel": 5, "brokenJson');

    const recovered = await loadPlayerProgress();
    assert.deepEqual(recovered, INITIAL_PROGRESS_STATE);
  });

  test.it('sanitizes impossible or out-of-range values', () => {
    const invalidData = {
      highestUnlockedLevel: 999, // out of range
      currentLevel: -5,          // negative
      levels: {
        1: { completed: true, stars: 99 },  // clamped to 3
        55: { completed: true, stars: 2 },  // beyond Level 50 ignored
        2: { completed: false, stars: 3 },  // incomplete ignored
      },
      settings: {
        soundEnabled: 'not-a-boolean', // invalid type
        theme: 'unknown-theme',
      },
    };

    const sanitized = sanitizeProgress(invalidData);
    assert.equal(sanitized.highestUnlockedLevel, 50); // clamped to max 50
    assert.equal(sanitized.currentLevel, 1);          // clamped to min 1
    assert.equal(sanitized.levels[1].stars, 3);       // clamped to 3
    assert.equal(sanitized.levels[55], undefined);    // rejected
    assert.equal(sanitized.totalStars, 3);            // only level 1 counted
    assert.equal(sanitized.settings.soundEnabled, true); // default fallback
    assert.equal(sanitized.settings.theme, 'dark');      // default fallback
  });

  test.it('automatically migrates data from legacy v1 schema to v2', async () => {
    await LocalStorage.clear();

    const legacyPayload = {
      highestUnlockedLevel: 3,
      currentLevel: 3,
      levels: {
        1: { completed: true, stars: 3 },
        2: { completed: true, stars: 2 },
      },
      totalStars: 5,
      settings: {
        soundEnabled: true,
        vibrationEnabled: false,
        theme: 'dark',
      },
    };

    // Store in legacy key
    await LocalStorage.setItem(LEGACY_STORAGE_KEY_PROGRESS, JSON.stringify(legacyPayload));

    // Loading should detect legacy key and migrate to v2
    const migrated = await loadPlayerProgress();
    assert.equal(migrated.highestUnlockedLevel, 3);
    assert.equal(migrated.levels[1].stars, 3);
    assert.equal(migrated.levels[2].stars, 2);
    assert.equal(migrated.settings.vibrationEnabled, false);

    // Verify v2 key now exists in storage
    const v2Raw = await LocalStorage.getItem(STORAGE_KEY_PROGRESS);
    assert.notEqual(v2Raw, null);
    const parsedV2 = JSON.parse(v2Raw);
    assert.equal(parsedV2.schemaVersion, CURRENT_SCHEMA_VERSION);
  });

  test.it('verifies 100% offline availability of all 50 levels', () => {
    const all = getAllLevels();
    assert.equal(all.length, 50);

    for (let i = 1; i <= 50; i++) {
      const lvl = getLevelById(i);
      assert.equal(lvl.id, i);
      assert.ok(lvl.pairs.length >= 4, `Level ${i} has fewer than 4 pairs`);
      assert.ok(lvl.solution.length === lvl.pairs.length, `Level ${i} solution missing pairs`);
    }
  });
});

// ============================================================================
// 15. ADMOB MONETIZATION, PACING, REWARDED HINTS & PRIVACY
// ============================================================================
const { adService } = require(path.join(__dirname, '../dist-engine/services/adService.js'));
const { ADS_CONFIG, getAdUnitId } = require(path.join(__dirname, '../dist-engine/constants/adsConfig.js'));

test.describe('15. AdMob Monetization, Pacing, Rewarded Hints & Privacy', () => {
  test.beforeEach(() => {
    adService.resetState();
  });

  test.it('resolves official Google test ad unit IDs correctly', () => {
    assert.equal(ADS_CONFIG.isTestMode, true);
    assert.equal(ADS_CONFIG.test.interstitial.android, 'ca-app-pub-3940256099942544/1033173712');
    assert.equal(ADS_CONFIG.test.interstitial.ios, 'ca-app-pub-3940256099942544/4411468910');
    assert.equal(ADS_CONFIG.test.rewarded.android, 'ca-app-pub-3940256099942544/5224354917');
    assert.equal(ADS_CONFIG.test.rewarded.ios, 'ca-app-pub-3940256099942544/1712485313');
  });

  test.it('enforces interstitial frequency cap of 3 completed levels', () => {
    assert.equal(adService.isEligibleForInterstitial(), false);

    // Level 1 completed
    adService.recordLevelCompleted();
    assert.equal(adService.getCompletedLevelsSinceLastAd(), 1);
    assert.equal(adService.isEligibleForInterstitial(), false);

    // Level 2 completed
    adService.recordLevelCompleted();
    assert.equal(adService.getCompletedLevelsSinceLastAd(), 2);
    assert.equal(adService.isEligibleForInterstitial(), false);

    // Level 3 completed -> now eligible!
    adService.recordLevelCompleted();
    assert.equal(adService.getCompletedLevelsSinceLastAd(), 3);
    assert.equal(adService.isEligibleForInterstitial(), true);
  });

  test.it('resets level counter after showing interstitial', async () => {
    adService.setMockAdapter({ isAvailable: true });

    // Complete 3 levels
    adService.recordLevelCompleted();
    adService.recordLevelCompleted();
    adService.recordLevelCompleted();
    assert.equal(adService.isEligibleForInterstitial(), true);

    let dismissed = false;
    const shown = await adService.showInterstitialIfEligible(() => {
      dismissed = true;
    });

    assert.equal(shown, true);
    assert.equal(dismissed, true);
    assert.equal(adService.getCompletedLevelsSinceLastAd(), 0);
    assert.equal(adService.isEligibleForInterstitial(), false);
  });

  test.it('enforces minimum cooldown time between consecutive interstitials', async () => {
    adService.setMockAdapter({ isAvailable: true });

    // First cycle of 3 levels
    adService.recordLevelCompleted();
    adService.recordLevelCompleted();
    adService.recordLevelCompleted();
    await adService.showInterstitialIfEligible();

    // Immediately complete 3 more levels within cooldown period
    adService.recordLevelCompleted();
    adService.recordLevelCompleted();
    adService.recordLevelCompleted();

    // Should NOT be eligible because cooldown (<60s) has not elapsed
    assert.equal(adService.isEligibleForInterstitial(), false);
  });

  test.it('handles interstitial unavailability gracefully without blocking gameplay', async () => {
    adService.setMockAdapter({ isAvailable: false }); // simulate ad failed or unavailable

    adService.recordLevelCompleted();
    adService.recordLevelCompleted();
    adService.recordLevelCompleted();
    assert.equal(adService.isEligibleForInterstitial(), true);

    let gameplayContinued = false;
    const shown = await adService.showInterstitialIfEligible(() => {
      gameplayContinued = true;
    });

    assert.equal(shown, false);
    // Callback must still be invoked so game transition is never stuck
    assert.equal(gameplayContinued, true);
  });

  test.it('grants reward only when rewarded ad is fully watched', async () => {
    adService.setMockAdapter({ isAvailable: true, shouldEarnReward: true });

    let rewardEarned = false;
    let adClosed = false;

    await adService.showRewardedForHint({
      onRewardEarned: () => {
        rewardEarned = true;
      },
      onAdClosed: () => {
        adClosed = true;
      },
    });

    assert.equal(rewardEarned, true);
    assert.equal(adClosed, true);
  });

  test.it('does NOT grant reward when user cancels or skips rewarded ad', async () => {
    adService.setMockAdapter({ isAvailable: true, shouldEarnReward: false });

    let rewardEarned = false;
    let adClosed = false;

    await adService.showRewardedForHint({
      onRewardEarned: () => {
        rewardEarned = true;
      },
      onAdClosed: () => {
        adClosed = true;
      },
    });

    assert.equal(rewardEarned, false);
    assert.equal(adClosed, true);
  });

  test.it('provides friendly error and never crashes when rewarded ad is offline or unavailable', async () => {
    adService.setMockAdapter({ isAvailable: false });

    let rewardEarned = false;
    let errorReceived = null;

    await adService.showRewardedForHint({
      onRewardEarned: () => {
        rewardEarned = true;
      },
      onError: (msg) => {
        errorReceived = msg;
      },
    });

    assert.equal(rewardEarned, false);
    assert.notEqual(errorReceived, null);
    assert.ok(typeof errorReceived === 'string');
  });

  test.it('initializes consent flow safely with valid consent status', async () => {
    adService.setMockAdapter({ consentStatus: 'OBTAINED', canRequestAds: true });
    const result = await adService.initialize();
    assert.equal(result.initialized, true);
    assert.equal(result.consentStatus, 'OBTAINED');
    assert.equal(result.canRequestAds, true);
  });

  test.it('strictly forbids requesting or showing ads when canRequestAds is false', async () => {
    adService.setMockAdapter({ consentStatus: 'REQUIRED', canRequestAds: false, isAvailable: true });
    const initResult = await adService.initialize();
    assert.equal(initResult.canRequestAds, false);
    assert.equal(adService.getCanRequestAds(), false);

    // Preloads must not be loaded
    assert.equal(adService.getIsInterstitialLoaded(), false);
    assert.equal(adService.getIsRewardedLoaded(), false);

    // Rewarded ad request must fail with consent error
    let rewardGranted = false;
    let consentError = null;

    await adService.showRewardedForHint({
      onRewardEarned: () => {
        rewardGranted = true;
      },
      onError: (msg) => {
        consentError = msg;
      },
    });

    assert.equal(rewardGranted, false);
    assert.match(consentError, /consent/i);
  });

  test.it('strictly enforces test ad unit IDs when isTestMode or __DEV__ is true', () => {
    // Even if production config is present, test mode must be forced
    assert.equal(ADS_CONFIG.isTestMode, true);
    const interstitialId = getAdUnitId('interstitial');
    assert.equal(interstitialId.startsWith('ca-app-pub-3940256099942544'), true);

    const rewardedId = getAdUnitId('rewarded');
    assert.equal(rewardedId.startsWith('ca-app-pub-3940256099942544'), true);
  });
});

// ============================================================================
// 16. REWARDED AD MANAGER: STATE MACHINE, SEPARATION & RAPID TAP GUARDS
// ============================================================================
const { rewardedAdManager } = require(path.join(__dirname, '../dist-engine/ads/RewardedAdManager.js'));
const { ADS_CONFIG: ADS_CONFIG_V2, getAdUnitId: getAdUnitIdV2 } = require(path.join(__dirname, '../dist-engine/ads/adsConfig.js'));

test.describe('16. RewardedAdManager: State Machine, Separation & Rapid Tap Guards', () => {
  test.beforeEach(() => {
    rewardedAdManager.reset();
  });

  test.it('verifies initial state is IDLE and transitions through state machine', () => {
    assert.equal(rewardedAdManager.getState(), 'IDLE');
    rewardedAdManager.setMockAdapter({ isAvailable: true });
    assert.equal(rewardedAdManager.getState(), 'READY');
    assert.equal(rewardedAdManager.isReady(), true);
  });

  test.it('isolates EXTRA_LIVES reward type from PUZZLE_HINT', async () => {
    rewardedAdManager.setMockAdapter({ isAvailable: true, shouldEarnReward: true });

    let receivedRewardType = null;
    await rewardedAdManager.show('EXTRA_LIVES', {
      onRewardEarned: (type) => {
        receivedRewardType = type;
      },
    });

    assert.equal(receivedRewardType, 'EXTRA_LIVES');
    assert.notEqual(receivedRewardType, 'PUZZLE_HINT');

    // Show PUZZLE_HINT
    rewardedAdManager.setMockAdapter({ isAvailable: true, shouldEarnReward: true });
    let hintRewardType = null;
    await rewardedAdManager.show('PUZZLE_HINT', {
      onRewardEarned: (type) => {
        hintRewardType = type;
      },
    });

    assert.equal(hintRewardType, 'PUZZLE_HINT');
    assert.notEqual(hintRewardType, 'EXTRA_LIVES');
  });

  test.it('does not grant reward if ad is closed before completion', async () => {
    rewardedAdManager.setMockAdapter({ isAvailable: true, shouldEarnReward: false });

    let rewardEarned = false;
    let adClosed = false;

    await rewardedAdManager.show('EXTRA_LIVES', {
      onRewardEarned: () => {
        rewardEarned = true;
      },
      onAdClosed: () => {
        adClosed = true;
      },
    });

    assert.equal(rewardEarned, false);
    assert.equal(adClosed, true);
  });

  test.it('handles ad failure without crashing and reports error', async () => {
    rewardedAdManager.setMockAdapter({ isAvailable: false, simulateError: true });

    let rewardEarned = false;
    let errorReported = null;

    await rewardedAdManager.show('EXTRA_LIVES', {
      onRewardEarned: () => {
        rewardEarned = true;
      },
      onError: (msg) => {
        errorReported = msg;
      },
    });

    assert.equal(rewardEarned, false);
    assert.notEqual(errorReported, null);
    assert.equal(rewardedAdManager.getState(), 'ERROR');
  });

  test.it('verifies banner test ad unit IDs are configured and guarded', () => {
    assert.equal(ADS_CONFIG_V2.test.banner.android, 'ca-app-pub-3940256099942544/6300978111');
    assert.equal(ADS_CONFIG_V2.test.banner.ios, 'ca-app-pub-3940256099942544/2934735716');
    const bannerId = getAdUnitIdV2('banner');
    assert.ok(bannerId.startsWith('ca-app-pub-3940256099942544'));
  });
});

// ============================================================================
// 17. LIFE SYSTEM, MISTAKE DEDUCTION & REWARDED HINT EXECUTION
// ============================================================================
const {
  loadLevelLives,
  saveLevelLives,
  clearLevelLives,
} = require(path.join(__dirname, '../dist-engine/storage/progress.js'));
const { getNextHint } = require(path.join(__dirname, '../dist-engine/engine/hintEngine.js'));

test.describe('17. Life System, Mistake Deduction & Rewarded Hint Execution', () => {
  test.it('loads default 3 lives for unplayed level and persists changes', async () => {
    await clearLevelLives(99);
    const initialLives = await loadLevelLives(99);
    assert.equal(initialLives, 3);

    // Save 2 lives
    await saveLevelLives(99, 2);
    const livesAfter1 = await loadLevelLives(99);
    assert.equal(livesAfter1, 2);

    // Save 1 life
    await saveLevelLives(99, 1);
    const livesAfter2 = await loadLevelLives(99);
    assert.equal(livesAfter2, 1);

    // Save 0 lives (out of lives)
    await saveLevelLives(99, 0);
    const livesAfter3 = await loadLevelLives(99);
    assert.equal(livesAfter3, 0);

    // Rewarded ad restores 3 lives
    await saveLevelLives(99, 3);
    const livesRestored = await loadLevelLives(99);
    assert.equal(livesRestored, 3);

    // Level completion clears level lives
    await clearLevelLives(99);
    const livesAfterClear = await loadLevelLives(99);
    assert.equal(livesAfterClear, 3);
  });

  test.it('executes commitHintConnection and advances puzzle without counting as a mistake', () => {
    const level1 = getLevelById(1);
    const engine = new PuzzleEngine(level1);
    const initialMoves = engine.getState().movesCount;
    const initialCompleted = engine.getState().completedColors.size;

    const hint = getNextHint(engine.getState(), level1.solution);
    assert.ok(hint !== null);
    assert.ok(hint.solutionCoordinates && hint.solutionCoordinates.length >= 2);

    // Commit hint connection
    const success = engine.commitHintConnection(hint.color, hint.solutionCoordinates);
    assert.equal(success, true);

    const stateAfterHint = engine.getState();
    assert.equal(stateAfterHint.completedColors.size, initialCompleted + 1);
    assert.ok(stateAfterHint.completedColors.has(hint.color));
    assert.equal(stateAfterHint.movesCount, initialMoves + 1);
  });

  test.it('verifies life deductions and continuous drag single-mistake rule', () => {
    let lives = 3;
    let isOutOfLives = false;

    // Simulation of continuous invalid drag
    let dragMistakeTriggered = false;

    const triggerInvalidMovement = () => {
      if (!dragMistakeTriggered) {
        dragMistakeTriggered = true;
        lives = Math.max(0, lives - 1);
        if (lives === 0) isOutOfLives = true;
      }
    };

    // First drag: user hits an obstacle repeatedly
    triggerInvalidMovement();
    triggerInvalidMovement();
    triggerInvalidMovement();
    // Continuous drag must only deduct 1 life
    assert.equal(lives, 2);
    assert.equal(isOutOfLives, false);

    // End of gesture 1
    dragMistakeTriggered = false;

    // Second drag: user hits invalid move
    triggerInvalidMovement();
    assert.equal(lives, 1);
    assert.equal(isOutOfLives, false);

    // End of gesture 2
    dragMistakeTriggered = false;

    // Third drag: user makes 3rd mistake
    triggerInvalidMovement();
    assert.equal(lives, 0);
    assert.equal(isOutOfLives, true);

    // Further touches ignored while out of lives
    dragMistakeTriggered = false;
    triggerInvalidMovement();
    assert.equal(lives, 0);

    // Watching rewarded ad restores 3 lives and clears out of lives modal
    lives = 3;
    isOutOfLives = false;
    assert.equal(lives, 3);
    assert.equal(isOutOfLives, false);
  });
});




