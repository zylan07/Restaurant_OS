import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, ArrowRight, LayoutGrid, Tag, Utensils, Package } from 'lucide-react';
import Card from '../ui/Card';

const SetupChecklist = ({ hasTables = false, hasCategories = false, hasMenu = false, hasInventory = false }) => {
  const steps = [
    {
      id: 'tables',
      title: '1. Set Up Dining Tables',
      description: 'Configure restaurant floor plan & table numbers',
      completed: hasTables,
      link: '/tables',
      icon: LayoutGrid,
    },
    {
      id: 'categories',
      title: '2. Add Menu Categories',
      description: 'Create categories like Starters, Main Course, Drinks',
      completed: hasCategories,
      link: '/menu-categories',
      icon: Tag,
    },
    {
      id: 'menu',
      title: '3. Add Menu Dishes & Pricing',
      description: 'Add dishes, descriptions, prices & upload images',
      completed: hasMenu,
      link: '/menu',
      icon: Utensils,
    },
    {
      id: 'inventory',
      title: '4. Add Ingredients to Inventory',
      description: 'Track ingredient stock levels & reorder alerts',
      completed: hasInventory,
      link: '/inventory',
      icon: Package,
    },
  ];

  const completedCount = steps.filter((s) => s.completed).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  if (completedCount === steps.length) {
    return null; // All setup steps completed!
  }

  return (
    <Card className="border-brand-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-brand-950/20">
      <div className="space-y-4">
        {/* Title & Progress Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping" />
              Venue Setup Onboarding Checklist
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Complete these steps to activate POS order management and AI tools
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs font-black text-brand-400">{completedCount} of 4 Completed</span>
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-brand-500 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Link
                key={step.id}
                to={step.link}
                className={`p-3.5 rounded-xl border transition-all duration-200 flex flex-col justify-between space-y-3 group ${
                  step.completed
                    ? 'bg-slate-950/40 border-slate-800/80 opacity-75'
                    : 'bg-slate-900 border-brand-500/40 hover:border-brand-500 hover:bg-slate-800/60 shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-4 h-4 ${step.completed ? 'text-emerald-400' : 'text-brand-400'}`} />
                    {step.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-slate-200 group-hover:text-slate-100">{step.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{step.description}</p>
                </div>

                {!step.completed && (
                  <div className="text-[11px] font-bold text-brand-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Set up now <ArrowRight className="w-3 h-3" />
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default SetupChecklist;
