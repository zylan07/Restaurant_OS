import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Shield, Sparkles, Zap, ChevronRight } from 'lucide-react';
import Button from '../components/ui/Button';

const Home = () => {
  return (
    <div className="flex-1 flex flex-col justify-center items-center px-4 py-16 text-center max-w-5xl mx-auto">
      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold mb-8">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Powered by Google Gemini 2.5 AI & Socket.IO</span>
      </div>

      <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-100 tracking-tight leading-tight mb-6">
        Next-Generation <br />
        <span className="text-gradient">Restaurant Operating System</span>
      </h1>

      <p className="text-base sm:text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed">
        Streamline floor plan tables, POS billing, inventory tracking, kitchen operations (KDS), and Google Gemini AI insights in one real-time enterprise SaaS platform.
      </p>

      <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
        <Link to="/register">
          <Button size="lg" icon={ChevronRight}>Start Your Restaurant</Button>
        </Link>
        <Link to="/login">
          <Button variant="secondary" size="lg">Sign In to Workspace</Button>
        </Link>
      </div>

      {/* Feature Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 w-full max-w-3xl">
        <div className="glass-card p-4 rounded-xl border border-slate-800 text-left">
          <Utensils className="w-5 h-5 text-brand-400 mb-2" />
          <h3 className="text-sm font-semibold text-slate-200">Tables & Menu OS</h3>
          <p className="text-xs text-slate-400 mt-1">Multi-category order management.</p>
        </div>
        <div className="glass-card p-4 rounded-xl border border-slate-800 text-left">
          <Zap className="w-5 h-5 text-amber-400 mb-2" />
          <h3 className="text-sm font-semibold text-slate-200">Real-Time Sockets</h3>
          <p className="text-xs text-slate-400 mt-1">Live order state updates.</p>
        </div>
        <div className="glass-card p-4 rounded-xl border border-slate-800 text-left">
          <Sparkles className="w-5 h-5 text-purple-400 mb-2" />
          <h3 className="text-sm font-semibold text-slate-200">Gemini AI Assistant</h3>
          <p className="text-xs text-slate-400 mt-1">Predictive sales & inventory risks.</p>
        </div>
        <div className="glass-card p-4 rounded-xl border border-slate-800 text-left">
          <Shield className="w-5 h-5 text-emerald-400 mb-2" />
          <h3 className="text-sm font-semibold text-slate-200">Enterprise Security</h3>
          <p className="text-xs text-slate-400 mt-1">JWT auth & staff RBAC control.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
