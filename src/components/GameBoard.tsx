'use client';

import { Board, PuyoPair, BOARD_ROWS, BOARD_COLS } from '@/types/game';
import { Puyo } from './Puyo';

interface GameBoardProps {
  board: Board;
  currentPair: PuyoPair | null;
}

const getSubPosition = (pair: PuyoPair) => {
  const { row, col } = pair.position;
  switch (pair.rotation) {
    case 0: return { row: row - 1, col };
    case 1: return { row, col: col + 1 };
    case 2: return { row: row + 1, col };
    case 3: return { row, col: col - 1 };
    default: return { row: row - 1, col };
  }
};

export const GameBoard = ({ board, currentPair }: GameBoardProps) => {
  const visibleRows = BOARD_ROWS - 1; // Hide top row

  const renderCell = (rowIndex: number, colIndex: number) => {
    const actualRow = rowIndex + 1; // Offset for hidden row
    const cell = board[actualRow][colIndex];

    // Check if current pair occupies this cell
    let puyoColor = cell.color;
    let isCurrentPiece = false;

    if (currentPair) {
      const mainPos = currentPair.position;
      const subPos = getSubPosition(currentPair);

      if (mainPos.row === actualRow && mainPos.col === colIndex) {
        puyoColor = currentPair.main;
        isCurrentPiece = true;
      } else if (subPos.row === actualRow && subPos.col === colIndex) {
        puyoColor = currentPair.sub;
        isCurrentPiece = true;
      }
    }

    return (
      <div
        key={`${rowIndex}-${colIndex}`}
        className={`
          aspect-square
          bg-slate-900/50
          border border-slate-700/30
          rounded-lg
          flex items-center justify-center
          p-0.5
          transition-all duration-100
          ${isCurrentPiece ? 'bg-slate-800/70' : ''}
        `}
      >
        {puyoColor && (
          <Puyo
            color={puyoColor}
            isPopping={cell.isPopping}
            isDropping={cell.isDropping}
            chainLevel={cell.chainLevel}
          />
        )}
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Glow effect behind board */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-blue-500/10 to-cyan-500/10 blur-xl rounded-3xl" />

      {/* Main board container */}
      <div className="relative bg-gradient-to-b from-slate-800/90 to-slate-900/90 backdrop-blur-sm rounded-2xl p-3 border border-slate-600/50 shadow-2xl">
        {/* Inner glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

        {/* Grid */}
        <div
          className="grid gap-1 relative"
          style={{
            gridTemplateColumns: `repeat(${BOARD_COLS}, 40px)`,
            gridTemplateRows: `repeat(${visibleRows}, 40px)`,
          }}
        >
          {Array(visibleRows)
            .fill(null)
            .map((_, rowIndex) =>
              Array(BOARD_COLS)
                .fill(null)
                .map((_, colIndex) => renderCell(rowIndex, colIndex))
            )}
        </div>

        {/* Danger zone indicator (top 2 rows) */}
        <div className="absolute top-3 left-3 right-3 h-[80px] bg-gradient-to-b from-red-500/10 to-transparent rounded-t-lg pointer-events-none" />
      </div>
    </div>
  );
};

export default GameBoard;
