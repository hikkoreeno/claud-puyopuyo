'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import {
  GameState,
  Board,
  Cell,
  PuyoPair,
  PuyoColor,
  Position,
  BOARD_ROWS,
  BOARD_COLS,
  COLORS,
} from '@/types/game';

const createEmptyBoard = (): Board => {
  return Array(BOARD_ROWS)
    .fill(null)
    .map(() =>
      Array(BOARD_COLS)
        .fill(null)
        .map(() => ({
          color: null,
          isDropping: false,
          isPopping: false,
          chainLevel: 0,
        }))
    );
};

const getRandomColor = (): PuyoColor => {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
};

const createNewPair = (): PuyoPair => ({
  main: getRandomColor(),
  sub: getRandomColor(),
  position: { row: 0, col: 2 },
  rotation: 0,
});

const getSubPosition = (pair: PuyoPair): Position => {
  const { row, col } = pair.position;
  switch (pair.rotation) {
    case 0: return { row: row - 1, col }; // up
    case 1: return { row, col: col + 1 }; // right
    case 2: return { row: row + 1, col }; // down
    case 3: return { row, col: col - 1 }; // left
    default: return { row: row - 1, col };
  }
};

const isValidPosition = (board: Board, row: number, col: number): boolean => {
  return (
    row >= 0 &&
    row < BOARD_ROWS &&
    col >= 0 &&
    col < BOARD_COLS &&
    board[row][col].color === null
  );
};

const findConnected = (
  board: Board,
  row: number,
  col: number,
  color: PuyoColor,
  visited: Set<string>
): Position[] => {
  if (
    row < 0 ||
    row >= BOARD_ROWS ||
    col < 0 ||
    col >= BOARD_COLS ||
    visited.has(`${row},${col}`) ||
    board[row][col].color !== color ||
    color === null
  ) {
    return [];
  }

  visited.add(`${row},${col}`);
  const positions: Position[] = [{ row, col }];

  positions.push(...findConnected(board, row - 1, col, color, visited));
  positions.push(...findConnected(board, row + 1, col, color, visited));
  positions.push(...findConnected(board, row, col - 1, color, visited));
  positions.push(...findConnected(board, row, col + 1, color, visited));

  return positions;
};

const findAllMatches = (board: Board): Position[][] => {
  const visited = new Set<string>();
  const matches: Position[][] = [];

  for (let row = 0; row < BOARD_ROWS; row++) {
    for (let col = 0; col < BOARD_COLS; col++) {
      if (!visited.has(`${row},${col}`) && board[row][col].color !== null) {
        const connected = findConnected(
          board,
          row,
          col,
          board[row][col].color,
          visited
        );
        if (connected.length >= 4) {
          matches.push(connected);
        }
      }
    }
  }

  return matches;
};

const applyGravity = (board: Board): { newBoard: Board; didMove: boolean } => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  let didMove = false;

  for (let col = 0; col < BOARD_COLS; col++) {
    let writeRow = BOARD_ROWS - 1;
    for (let row = BOARD_ROWS - 1; row >= 0; row--) {
      if (newBoard[row][col].color !== null) {
        if (row !== writeRow) {
          newBoard[writeRow][col] = { ...newBoard[row][col], isDropping: true };
          newBoard[row][col] = {
            color: null,
            isDropping: false,
            isPopping: false,
            chainLevel: 0,
          };
          didMove = true;
        }
        writeRow--;
      }
    }
  }

  return { newBoard, didMove };
};

export const useGameLogic = () => {
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: createEmptyBoard(),
    currentPair: createNewPair(),
    nextPairs: [createNewPair(), createNewPair(), createNewPair()],
    score: 0,
    chainCount: 0,
    isGameOver: false,
    isPaused: false,
    level: 1,
    linesCleared: 0,
  }));

  const [isProcessingChain, setIsProcessingChain] = useState(false);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const chainTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const lockPair = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPair) return prev;

      const newBoard = prev.board.map(row => row.map(cell => ({ ...cell })));
      const { position, rotation, main, sub } = prev.currentPair;
      const subPos = getSubPosition(prev.currentPair);

      // Place main puyo
      if (position.row >= 0 && position.row < BOARD_ROWS) {
        newBoard[position.row][position.col] = {
          color: main,
          isDropping: false,
          isPopping: false,
          chainLevel: 0,
        };
      }

      // Place sub puyo
      if (subPos.row >= 0 && subPos.row < BOARD_ROWS) {
        newBoard[subPos.row][subPos.col] = {
          color: sub,
          isDropping: false,
          isPopping: false,
          chainLevel: 0,
        };
      }

      const nextPair = prev.nextPairs[0];
      const newNextPairs = [...prev.nextPairs.slice(1), createNewPair()];

      // Check game over
      if (newBoard[1][2].color !== null) {
        return {
          ...prev,
          board: newBoard,
          currentPair: null,
          isGameOver: true,
        };
      }

      return {
        ...prev,
        board: newBoard,
        currentPair: nextPair,
        nextPairs: newNextPairs,
      };
    });

    setIsProcessingChain(true);
  }, []);

  // Process chain reactions
  useEffect(() => {
    if (!isProcessingChain) return;

    const processChain = async () => {
      let chainCount = 0;
      let totalScore = 0;

      const processStep = () => {
        setGameState(prev => {
          // Apply gravity first
          const { newBoard: gravityBoard, didMove } = applyGravity(prev.board);

          if (didMove) {
            chainTimeoutRef.current = setTimeout(processStep, 150);
            return { ...prev, board: gravityBoard };
          }

          // Find matches
          const matches = findAllMatches(gravityBoard);

          if (matches.length === 0) {
            setIsProcessingChain(false);
            return {
              ...prev,
              board: gravityBoard.map(row =>
                row.map(cell => ({ ...cell, isDropping: false, isPopping: false }))
              ),
              score: prev.score + totalScore,
              chainCount: Math.max(prev.chainCount, chainCount),
            };
          }

          chainCount++;
          const puyoCount = matches.flat().length;
          const chainBonus = Math.pow(2, chainCount) * 10;
          totalScore += puyoCount * 10 * chainBonus;

          // Mark as popping
          const poppingBoard = gravityBoard.map(row => row.map(cell => ({ ...cell })));
          matches.flat().forEach(({ row, col }) => {
            poppingBoard[row][col].isPopping = true;
            poppingBoard[row][col].chainLevel = chainCount;
          });

          // Schedule removal
          chainTimeoutRef.current = setTimeout(() => {
            setGameState(innerPrev => {
              const clearedBoard = innerPrev.board.map(row => row.map(cell => ({ ...cell })));
              matches.flat().forEach(({ row, col }) => {
                clearedBoard[row][col] = {
                  color: null,
                  isDropping: false,
                  isPopping: false,
                  chainLevel: 0,
                };
              });
              return { ...innerPrev, board: clearedBoard };
            });

            chainTimeoutRef.current = setTimeout(processStep, 100);
          }, 300);

          return { ...prev, board: poppingBoard };
        });
      };

      chainTimeoutRef.current = setTimeout(processStep, 100);
    };

    processChain();

    return () => {
      if (chainTimeoutRef.current) {
        clearTimeout(chainTimeoutRef.current);
      }
    };
  }, [isProcessingChain]);

  // Game loop for falling
  useEffect(() => {
    if (gameState.isGameOver || gameState.isPaused || isProcessingChain) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    const speed = Math.max(100, 800 - (gameState.level - 1) * 50);

    gameLoopRef.current = setInterval(() => {
      moveDown();
    }, speed);

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameState.isGameOver, gameState.isPaused, gameState.level, isProcessingChain]);

  const moveDown = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPair || isProcessingChain) return prev;

      const newPosition = {
        row: prev.currentPair.position.row + 1,
        col: prev.currentPair.position.col,
      };

      const newPair = { ...prev.currentPair, position: newPosition };
      const subPos = getSubPosition(newPair);

      const mainValid = isValidPosition(prev.board, newPosition.row, newPosition.col);
      const subValid = isValidPosition(prev.board, subPos.row, subPos.col);

      if (!mainValid || !subValid) {
        return prev; // Will be locked by lockPair
      }

      return { ...prev, currentPair: newPair };
    });
  }, [isProcessingChain]);

  const moveLeft = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPair || isProcessingChain) return prev;

      const newPosition = {
        row: prev.currentPair.position.row,
        col: prev.currentPair.position.col - 1,
      };

      const newPair = { ...prev.currentPair, position: newPosition };
      const subPos = getSubPosition(newPair);

      if (
        isValidPosition(prev.board, newPosition.row, newPosition.col) &&
        isValidPosition(prev.board, subPos.row, subPos.col)
      ) {
        return { ...prev, currentPair: newPair };
      }

      return prev;
    });
  }, [isProcessingChain]);

  const moveRight = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPair || isProcessingChain) return prev;

      const newPosition = {
        row: prev.currentPair.position.row,
        col: prev.currentPair.position.col + 1,
      };

      const newPair = { ...prev.currentPair, position: newPosition };
      const subPos = getSubPosition(newPair);

      if (
        isValidPosition(prev.board, newPosition.row, newPosition.col) &&
        isValidPosition(prev.board, subPos.row, subPos.col)
      ) {
        return { ...prev, currentPair: newPair };
      }

      return prev;
    });
  }, [isProcessingChain]);

  const rotate = useCallback((clockwise: boolean = true) => {
    setGameState(prev => {
      if (!prev.currentPair || isProcessingChain) return prev;

      const newRotation = clockwise
        ? (((prev.currentPair.rotation + 1) % 4) as 0 | 1 | 2 | 3)
        : (((prev.currentPair.rotation + 3) % 4) as 0 | 1 | 2 | 3);

      let newPair = { ...prev.currentPair, rotation: newRotation };
      let subPos = getSubPosition(newPair);

      // Wall kick logic
      if (subPos.col < 0) {
        newPair = { ...newPair, position: { ...newPair.position, col: newPair.position.col + 1 } };
        subPos = getSubPosition(newPair);
      } else if (subPos.col >= BOARD_COLS) {
        newPair = { ...newPair, position: { ...newPair.position, col: newPair.position.col - 1 } };
        subPos = getSubPosition(newPair);
      }

      if (
        isValidPosition(prev.board, newPair.position.row, newPair.position.col) &&
        (subPos.row < 0 || isValidPosition(prev.board, subPos.row, subPos.col))
      ) {
        return { ...prev, currentPair: newPair };
      }

      return prev;
    });
  }, [isProcessingChain]);

  const hardDrop = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPair || isProcessingChain) return prev;

      let newRow = prev.currentPair.position.row;
      let testPair = { ...prev.currentPair };

      while (true) {
        const nextRow = newRow + 1;
        testPair = { ...testPair, position: { ...testPair.position, row: nextRow } };
        const subPos = getSubPosition(testPair);

        if (
          !isValidPosition(prev.board, nextRow, testPair.position.col) ||
          !isValidPosition(prev.board, subPos.row, subPos.col)
        ) {
          break;
        }
        newRow = nextRow;
      }

      return {
        ...prev,
        currentPair: { ...prev.currentPair, position: { ...prev.currentPair.position, row: newRow } },
      };
    });

    setTimeout(lockPair, 50);
  }, [lockPair, isProcessingChain]);

  const softDrop = useCallback(() => {
    moveDown();
  }, [moveDown]);

  // Check if piece should lock
  useEffect(() => {
    if (!gameState.currentPair || isProcessingChain) return;

    const { position } = gameState.currentPair;
    const subPos = getSubPosition(gameState.currentPair);

    const mainBlocked =
      position.row >= BOARD_ROWS - 1 ||
      gameState.board[position.row + 1]?.[position.col]?.color !== null;
    const subBlocked =
      subPos.row >= BOARD_ROWS - 1 ||
      gameState.board[subPos.row + 1]?.[subPos.col]?.color !== null;

    if (mainBlocked || subBlocked) {
      const lockTimeout = setTimeout(lockPair, 500);
      return () => clearTimeout(lockTimeout);
    }
  }, [gameState.currentPair, gameState.board, lockPair, isProcessingChain]);

  const resetGame = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      currentPair: createNewPair(),
      nextPairs: [createNewPair(), createNewPair(), createNewPair()],
      score: 0,
      chainCount: 0,
      isGameOver: false,
      isPaused: false,
      level: 1,
      linesCleared: 0,
    });
    setIsProcessingChain(false);
  }, []);

  const togglePause = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
  }, []);

  return {
    gameState,
    moveLeft,
    moveRight,
    moveDown,
    rotate,
    hardDrop,
    softDrop,
    resetGame,
    togglePause,
    isProcessingChain,
  };
};
