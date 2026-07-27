import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import aiService from '../../services/aiService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import RecommendationCard from '../../components/ai/RecommendationCard';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { Sparkles, Utensils } from 'lucide-react';

const MenuRecommendations = () => {
  const [preferences, setPreferences] = useState('');
  const [dietary, setDietary] = useState('');
  const [budget, setBudget] = useState('');

  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['ai-menu-recommendations', preferences, dietary, budget],
    queryFn: async () => {
      const res = await aiService.recommendMenu({
        preferences,
        dietaryRestrictions: dietary,
        budget: budget ? Number(budget) : undefined,
      });
      return res?.data || res;
    },
    enabled: true,
  });

  const recommendations = data?.recommendations || [];

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
          <Utensils className="w-6 h-6 text-brand-400" /> AI Menu Curation & Dish Pairings
        </h1>
        <p className="text-xs text-slate-400 mt-1">Intelligent guest preference matching, dietary filtering, and chef pairings</p>
      </div>

      {/* Preference Filter Bar */}
      <Card className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Cuisine / Flavor Style</label>
          <input
            type="text"
            placeholder="e.g. Seafood, Italian, Spicy"
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-xs py-2 px-3 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Dietary Restrictions</label>
          <input
            type="text"
            placeholder="e.g. Gluten-free, Vegan, Nut-free"
            value={dietary}
            onChange={(e) => setDietary(e.target.value)}
            className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-xs py-2 px-3 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Target Check Budget ($)</label>
          <input
            type="number"
            placeholder="e.g. 50"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-xs py-2 px-3 focus:outline-none focus:border-brand-500"
          />
        </div>
      </Card>

      {/* Action Bar */}
      <div className="flex justify-end">
        <Button icon={Sparkles} isLoading={isFetching} onClick={refetch}>
          Generate Pairings
        </Button>
      </div>

      {/* Recommendations Grid */}
      {isLoading ? (
        <div className="py-20 flex justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : isError ? (
        <Card className="text-center py-12">
          <p className="text-sm text-slate-400">Failed to generate AI recommendations. Please check menu database.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((item, idx) => (
            <RecommendationCard key={item.menuItemId || idx} recommendation={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuRecommendations;
