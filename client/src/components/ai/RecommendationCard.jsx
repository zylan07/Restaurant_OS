import React from 'react';
import { Sparkles } from 'lucide-react';
import { formatCurrency } from '../../utils/currencyFormatter';

const RecommendationCard = ({ recommendation }) => {
  return (
    <div className="glass-panel rounded-xl p-5 border border-slate-800/80 hover:border-brand-500/40 transition-all duration-200 flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-100">{recommendation.name || recommendation.dish}</h3>
            {recommendation.category && (
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/30 text-[10px] font-semibold">
                {recommendation.category}
              </span>
            )}
          </div>
          <span className="text-base font-black text-emerald-400">
            {formatCurrency(recommendation.price || recommendation.estimatedPrice || 16.5)}
          </span>
        </div>

        <p className="text-xs text-slate-300 mt-3 leading-relaxed">
          {recommendation.description || recommendation.reason || 'AI curated culinary pairing recommendation.'}
        </p>

        {recommendation.reasoning && (
          <div className="mt-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
            <span className="font-bold text-brand-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Why Gemini Recommends:
            </span>
            <p>{recommendation.reasoning}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationCard;
