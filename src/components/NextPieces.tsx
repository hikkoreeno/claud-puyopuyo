'use client';

import { PuyoPair } from '@/types/game';
import { Puyo } from './Puyo';

interface NextPiecesProps {
  nextPairs: PuyoPair[];
}

export const NextPieces = ({ nextPairs }: NextPiecesProps) => {
  return (
    <div className="bg-gradient-to-b from-slate-800/90 to-slate-900/90 backdrop-blur-sm rounded-2xl p-4 border border-slate-600/50 shadow-xl">
      <h3 className="text-slate-400 text-sm font-medium mb-3 uppercase tracking-wider text-center">
        Next
      </h3>

      <div className="space-y-3">
        {nextPairs.map((pair, index) => (
          <div
            key={index}
            className={`
              flex flex-col items-center gap-1
              p-2 rounded-lg
              ${index === 0 ? 'bg-slate-700/50 scale-110' : 'bg-slate-800/30 opacity-60'}
              transition-all duration-300
            `}
          >
            <div className="w-8 h-8">
              <Puyo color={pair.sub} />
            </div>
            <div className="w-8 h-8">
              <Puyo color={pair.main} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NextPieces;
