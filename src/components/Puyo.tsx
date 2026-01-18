'use client';

import { PuyoColor } from '@/types/game';

interface PuyoProps {
  color: PuyoColor;
  isPopping?: boolean;
  isDropping?: boolean;
  chainLevel?: number;
  isGhost?: boolean;
}

const colorClasses: Record<NonNullable<PuyoColor>, string> = {
  red: 'from-red-400 to-red-600 shadow-red-500/50',
  green: 'from-emerald-400 to-emerald-600 shadow-emerald-500/50',
  blue: 'from-blue-400 to-blue-600 shadow-blue-500/50',
  yellow: 'from-yellow-300 to-yellow-500 shadow-yellow-500/50',
  purple: 'from-purple-400 to-purple-600 shadow-purple-500/50',
};

const glowColors: Record<NonNullable<PuyoColor>, string> = {
  red: 'rgba(248, 113, 113, 0.6)',
  green: 'rgba(52, 211, 153, 0.6)',
  blue: 'rgba(96, 165, 250, 0.6)',
  yellow: 'rgba(253, 224, 71, 0.6)',
  purple: 'rgba(192, 132, 252, 0.6)',
};

export const Puyo = ({
  color,
  isPopping = false,
  isDropping = false,
  chainLevel = 0,
  isGhost = false,
}: PuyoProps) => {
  if (!color) return null;

  return (
    <div
      className={`
        w-full h-full rounded-full
        bg-gradient-to-br ${colorClasses[color]}
        shadow-lg
        flex items-center justify-center
        transition-all duration-150
        ${isPopping ? 'animate-pop scale-125' : ''}
        ${isDropping ? 'animate-drop' : ''}
        ${isGhost ? 'opacity-30' : 'opacity-100'}
        relative overflow-hidden
      `}
      style={{
        boxShadow: isPopping
          ? `0 0 20px ${glowColors[color]}, 0 0 40px ${glowColors[color]}`
          : `0 4px 6px -1px ${glowColors[color]}`,
      }}
    >
      {/* Highlight */}
      <div className="absolute top-1 left-1 w-3 h-3 bg-white/40 rounded-full blur-[2px]" />

      {/* Inner shine */}
      <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/20 to-transparent" />

      {/* Chain level indicator */}
      {isPopping && chainLevel > 1 && (
        <span className="absolute text-white font-bold text-xs drop-shadow-lg animate-bounce">
          {chainLevel}
        </span>
      )}
    </div>
  );
};

export default Puyo;
