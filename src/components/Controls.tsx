'use client';

interface ControlsProps {
  onLeft: () => void;
  onRight: () => void;
  onDown: () => void;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onHardDrop: () => void;
}

export const Controls = ({
  onLeft,
  onRight,
  onDown,
  onRotateLeft,
  onRotateRight,
  onHardDrop,
}: ControlsProps) => {
  return (
    <div className="bg-gradient-to-b from-slate-800/90 to-slate-900/90 backdrop-blur-sm rounded-2xl p-4 border border-slate-600/50 shadow-xl">
      <h3 className="text-slate-400 text-sm font-medium mb-3 uppercase tracking-wider text-center">
        Controls
      </h3>

      {/* Touch controls */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div />
        <button
          onClick={onHardDrop}
          className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl p-3 text-white transition-all duration-100 active:scale-95 shadow-lg"
          aria-label="Hard Drop"
        >
          <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
        <div />

        <button
          onClick={onLeft}
          className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl p-3 text-white transition-all duration-100 active:scale-95 shadow-lg"
          aria-label="Move Left"
        >
          <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={onDown}
          className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl p-3 text-white transition-all duration-100 active:scale-95 shadow-lg"
          aria-label="Soft Drop"
        >
          <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <button
          onClick={onRight}
          className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl p-3 text-white transition-all duration-100 active:scale-95 shadow-lg"
          aria-label="Move Right"
        >
          <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Rotation buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onRotateLeft}
          className="bg-purple-600 hover:bg-purple-500 active:bg-purple-400 rounded-xl p-3 text-white transition-all duration-100 active:scale-95 shadow-lg flex items-center justify-center gap-2"
          aria-label="Rotate Left"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
        </button>
        <button
          onClick={onRotateRight}
          className="bg-purple-600 hover:bg-purple-500 active:bg-purple-400 rounded-xl p-3 text-white transition-all duration-100 active:scale-95 shadow-lg flex items-center justify-center gap-2"
          aria-label="Rotate Right"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a8 8 0 00-8 8v2m18-10l-6 6m6-6l-6-6" />
          </svg>
        </button>
      </div>

      {/* Keyboard hints */}
      <div className="mt-4 text-xs text-slate-500 text-center space-y-1">
        <p>Keyboard: ← → ↓ to move</p>
        <p>Z / X to rotate</p>
        <p>Space for hard drop</p>
      </div>
    </div>
  );
};

export default Controls;
