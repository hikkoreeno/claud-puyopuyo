'use client';

interface GameOverlayProps {
  isGameOver: boolean;
  isPaused: boolean;
  score: number;
  onReset: () => void;
  onTogglePause: () => void;
}

export const GameOverlay = ({
  isGameOver,
  isPaused,
  score,
  onReset,
  onTogglePause,
}: GameOverlayProps) => {
  if (!isGameOver && !isPaused) return null;

  return (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 rounded-2xl">
      <div className="text-center p-8 bg-slate-800/90 rounded-2xl border border-slate-600/50 shadow-2xl max-w-sm mx-4">
        {isGameOver ? (
          <>
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500 mb-4">
              Game Over
            </h2>
            <p className="text-slate-300 text-lg mb-2">Final Score</p>
            <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-6">
              {score.toLocaleString()}
            </p>
            <button
              onClick={onReset}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
            >
              Play Again
            </button>
          </>
        ) : (
          <>
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-6">
              Paused
            </h2>
            <div className="space-y-3">
              <button
                onClick={onTogglePause}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              >
                Resume
              </button>
              <button
                onClick={onReset}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              >
                Restart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GameOverlay;
