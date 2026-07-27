import React, { useState } from 'react';
import AIChat from './AIChat';
import MenuRecommendations from './MenuRecommendations';
import InventoryAnalysis from './InventoryAnalysis';
import SalesAnalysis from './SalesAnalysis';
import RestaurantHealth from './RestaurantHealth';
import { Bot, Sparkles, Utensils, Package, TrendingUp, Activity } from 'lucide-react';

const TABS = [
  { id: 'chat', label: 'AI Assistant', icon: Bot },
  { id: 'recommend', label: 'Menu Recommender', icon: Utensils },
  { id: 'inventory', label: 'Inventory Audit', icon: Package },
  { id: 'sales', label: 'Sales Intelligence', icon: TrendingUp },
  { id: 'health', label: 'Restaurant Health', icon: Activity },
];

const AIWorkspace = () => {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="space-y-6">
      {/* Top Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-brand-400" /> Google Gemini AI Workspace
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-[11px] font-extrabold">
              v1.5 Flash
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Autonomous AI agent suite for menu curation, waste prevention, and operational excellence</p>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex items-center space-x-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab View Container */}
      <div className="pt-2">
        {activeTab === 'chat' && <AIChat />}
        {activeTab === 'recommend' && <MenuRecommendations />}
        {activeTab === 'inventory' && <InventoryAnalysis />}
        {activeTab === 'sales' && <SalesAnalysis />}
        {activeTab === 'health' && <RestaurantHealth />}
      </div>
    </div>
  );
};

export default AIWorkspace;
