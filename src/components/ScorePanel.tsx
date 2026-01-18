'use client';

interface ScorePanelProps {
  score: number;
  chainCount: number;
  level: number;
}

export const ScorePanel = ({ score, chainCount, level }: ScorePanelProps) => {
  return (
    <div className="bg-gradient-to-b from-slate-800/90 to-slate-900/90 backdrop-blur-sm rounded-2xl p-4 border border-slate-600/50 shadow-xl space-y-4">
      {/* Score */}
      <div className="text-center">
        <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">
          Score
        </h3>
        <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          {score.toLocaleString()}
        </div>
      </div>

      {/* Level */}
      <div className="text-center">
        <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">
          Level
        </h3>
        <div className="text-2xl font-bold text-white">
          {level}
        </div>
      </div>

      {/* Chain */}
      <div className="text-center">
        <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">
          Max Chain
        </h3>
        <div className={`
          text-2xl font-bold
          ${chainCount >= 5 ? 'text-yellow-400 animate-pulse' :
            chainCount >= 3 ? 'text-orange-400' : 'text-white'}
        `}>
          {chainCount}x
        </div>
      </div>
    </div>
  );
};

export default ScorePanel;
