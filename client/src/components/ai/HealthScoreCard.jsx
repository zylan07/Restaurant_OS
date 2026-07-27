import React from 'react';
import { Activity } from 'lucide-react';

const getScoreColor = (score) => {
  if (score >= 85) return { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
  if (score >= 70) return { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' };
  return { color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30' };
};

const HealthScoreCard = ({ title, score = 90, description, icon: Icon = Activity }) => {
  const style = getScoreColor(score);

  return (
    <div className="glass-panel rounded-xl p-5 border border-slate-800/80 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</span>
        <div className={`w-9 h-9 rounded-xl ${style.bg} border ${style.border} flex items-center justify-center ${style.color}`}>
          <Icon className="w-4.5 h-4.5" />
        </div>
      </div>

      <div className="mt-4 flex items-baseline space-x-2">
        <span className={`text-3xl font-black tracking-tight ${style.color}`}>{score}%</span>
        <span className="text-xs text-slate-400 font-semibold">Health Score</span>
      </div>

      {description && <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">{description}</p>}
    </div>
  );
};

export default HealthScoreCard;
