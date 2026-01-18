export type PuyoColor = 'red' | 'green' | 'blue' | 'yellow' | 'purple' | null;

export interface Position {
  row: number;
  col: number;
}

export interface PuyoPair {
  main: PuyoColor;
  sub: PuyoColor;
  position: Position;
  rotation: 0 | 1 | 2 | 3; // 0: up, 1: right, 2: down, 3: left
}

export interface Cell {
  color: PuyoColor;
  isDropping: boolean;
  isPopping: boolean;
  chainLevel: number;
}

export type Board = Cell[][];

export interface GameState {
  board: Board;
  currentPair: PuyoPair | null;
  nextPairs: PuyoPair[];
  score: number;
  chainCount: number;
  isGameOver: boolean;
  isPaused: boolean;
  level: number;
  linesCleared: number;
}

export const BOARD_ROWS = 13; // 12 visible + 1 hidden top row
export const BOARD_COLS = 6;
export const COLORS: PuyoColor[] = ['red', 'green', 'blue', 'yellow', 'purple'];
