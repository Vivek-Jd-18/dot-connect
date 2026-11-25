export const TOTAL_LEVELS = 50;

export type GridDimension = 5 | 6 | 7 | 8;

export type Coordinate = {
  readonly row: number;
  readonly col: number;
};

export type DotColorId =
  | 'red'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'purple'
  | 'cyan'
  | 'pink';

export type DotPair = {
  readonly id: string;
  readonly color: DotColorId;
  readonly start: Coordinate;
  readonly end: Coordinate;
};

export type WinRule = 'all_pairs_connected' | 'all_pairs_and_full_coverage';

export type LevelDifficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type LevelData = {
  readonly id: number;
  readonly gridSize: GridDimension;
  readonly difficulty: LevelDifficulty;
  readonly pairs: readonly DotPair[];
  readonly winRule?: WinRule;
  readonly requireFullCoverage?: boolean;
};

export type Path = {
  readonly color: DotColorId;
  readonly coordinates: readonly Coordinate[];
  readonly isComplete: boolean;
};

export type PuzzleGameState = {
  readonly levelId: number;
  readonly gridSize: GridDimension;
  readonly pairs: readonly DotPair[];
  readonly winRule: WinRule;
  readonly paths: Readonly<Record<DotColorId | string, Path>>;
  readonly activePath: Path | null;
  readonly completedColors: ReadonlySet<string>;
  readonly isWon: boolean;
  readonly occupiedCellsCount: number;
  readonly totalCells: number;
  readonly movesCount: number;
};

export type ValidationResult = {
  readonly valid: boolean;
  readonly reason?: string;
  readonly isBacktrack?: boolean;
  readonly isComplete?: boolean;
};

export type WinConditionResult = {
  readonly isWon: boolean;
  readonly allPairsConnected: boolean;
  readonly isGridFull: boolean;
  readonly coveredCellsCount: number;
  readonly totalCells: number;
  readonly remainingPairsCount: number;
};

export type PlayerLevelProgress = {
  completed: boolean;
  stars: number; // 1 to 3 stars
  bestMoves?: number;
  bestTimeSeconds?: number;
};

export type GameSettings = {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  theme: 'dark' | 'light' | 'system';
};

export type PlayerProgressState = {
  highestUnlockedLevel: number;
  currentLevel: number;
  levels: Record<number, PlayerLevelProgress>;
  totalStars: number;
  settings: GameSettings;
};
