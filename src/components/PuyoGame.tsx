'use client';

import { useEffect, useCallback } from 'react';
import { useGameLogic } from '@/hooks/useGameLogic';
import { GameBoard } from './GameBoard';
import { NextPieces } from './NextPieces';
import { ScorePanel } from './ScorePanel';
import { Controls } from './Controls';
import { GameOverlay } from './GameOverlay';

export const PuyoGame = () => {
  const {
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
  } = useGameLogic();

  // Keyboard controls
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameState.isGameOver) return;

      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        togglePause();
        return;
      }

      if (gameState.isPaused || isProcessingChain) return;

      switch (e.key) {
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          moveLeft();
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          moveRight();
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          softDrop();
          break;
        case 'ArrowUp':
        case 'w':
        case 'W':
        case 'x':
        case 'X':
          e.preventDefault();
          rotate(true);
          break;
        case 'z':
        case 'Z':
          e.preventDefault();
          rotate(false);
          break;
        case ' ':
          e.preventDefault();
          hardDrop();
          break;
        case 'r':
        case 'R':
          if (e.ctrlKey || e.metaKey) return;
          e.preventDefault();
          resetGame();
          break;
      }
    },
    [
      gameState.isGameOver,
      gameState.isPaused,
      isProcessingChain,
      moveLeft,
      moveRight,
      softDrop,
      rotate,
      hardDrop,
      resetGame,
      togglePause,
    ]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 flex items-center justify-center p-4">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start gap-6">
        {/* Title */}
        <div className="lg:hidden text-center mb-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
            Puyo Puyo
          </h1>
        </div>

        {/* Left panel - Score */}
        <div className="hidden lg:flex flex-col gap-4 w-32">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              Puyo
            </h1>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-400 bg-clip-text text-transparent">
              Puyo
            </h1>
          </div>
          <ScorePanel
            score={gameState.score}
            chainCount={gameState.chainCount}
            level={gameState.level}
          />
        </div>

        {/* Game board */}
        <div className="relative">
          <GameBoard board={gameState.board} currentPair={gameState.currentPair} />
          <GameOverlay
            isGameOver={gameState.isGameOver}
            isPaused={gameState.isPaused}
            score={gameState.score}
            onReset={resetGame}
            onTogglePause={togglePause}
          />
        </div>

        {/* Right panel - Next pieces & Controls */}
        <div className="flex flex-col gap-4 w-32">
          <NextPieces nextPairs={gameState.nextPairs} />

          {/* Mobile score panel */}
          <div className="lg:hidden">
            <ScorePanel
              score={gameState.score}
              chainCount={gameState.chainCount}
              level={gameState.level}
            />
          </div>
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden w-full max-w-xs">
          <Controls
            onLeft={moveLeft}
            onRight={moveRight}
            onDown={softDrop}
            onRotateLeft={() => rotate(false)}
            onRotateRight={() => rotate(true)}
            onHardDrop={hardDrop}
          />
        </div>

        {/* Desktop controls hint */}
        <div className="hidden lg:block absolute -bottom-16 left-1/2 -translate-x-1/2 text-slate-500 text-sm text-center">
          <p>← → ↓ Move | Z / X Rotate | Space Drop | P Pause | R Restart</p>
        </div>
      </div>
    </div>
  );
};

export default PuyoGame;
