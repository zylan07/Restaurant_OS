import React from 'react';
import { useQuery } from '@tanstack/react-query';
import aiService from '../../services/aiService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import HealthScoreCard from '../../components/ai/HealthScoreCard';
import { Activity, RefreshCw, Utensils, Package, Calendar } from 'lucide-react';

const RestaurantHealth = () => {
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['ai-restaurant-health'],
    queryFn: async () => {
      const res = await aiService.getRestaurantHealthReport();
      return res?.data || res;
    },
  });

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to Load Health Report"
        description="Could not generate 360° venue operational scorecard."
        onRetry={refetch}
      />
    );
  }

  const breakdown = data?.breakdown || { operations: 92, inventory: 88, orders: 96, revenue: 94 };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Activity className="w-6 h-6 text-brand-400" /> Executive Restaurant Health Scorecard
          </h1>
          <p className="text-xs text-slate-400 mt-1">360° venue operational metrics, KDS efficiency, and strategic executive recommendations</p>
        </div>

        <Button size="sm" icon={RefreshCw} isLoading={isFetching} onClick={refetch}>
          Refresh Health Score
        </Button>
      </div>

      {/* Breakdown Score Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <HealthScoreCard title="KDS & Operations" score={breakdown.operations} icon={Utensils} description="Kitchen prep & ticket speed" />
        <HealthScoreCard title="Inventory Optimal" score={breakdown.inventory} icon={Package} description="Stock availability & reorder status" />
        <HealthScoreCard title="Guest Fulfillment" score={breakdown.orders} icon={Calendar} description="Reservation & order satisfaction" />
        <HealthScoreCard title="Revenue Health" score={breakdown.revenue} icon={Activity} description="Gross profit margin index" />
      </div>

      {/* Main Markdown Report */}
      <Card className="border-brand-500/30">
        <div className="prose prose-invert prose-sm max-w-none">
          <div className="whitespace-pre-line text-slate-200 text-sm leading-relaxed">{data?.report || data?.executiveSummary}</div>
        </div>
      </Card>
    </div>
  );
};

export default RestaurantHealth;
