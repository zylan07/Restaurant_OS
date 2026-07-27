import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, Calendar } from 'lucide-react';

const WelcomeBanner = () => {
  const { user } = useAuth();
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-brand-950/80 via-slate-900 to-slate-950 border border-brand-500/20 p-6 shadow-xl">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-brand-400 font-semibold mb-1">
            <Sparkles className="w-4 h-4" />
            <span>RestaurantOS Workspace Operational</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-100">
            Welcome back, {user?.name || 'Manager'}!
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Live overview of POS orders, kitchen display system (KDS), table capacity, and Google Gemini AI insights.
          </p>
        </div>

        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 w-fit">
          <Calendar className="w-4 h-4 text-brand-400" />
          <span>{today}</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
