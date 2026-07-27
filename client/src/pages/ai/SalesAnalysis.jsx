import React from 'react';
import { useQuery } from '@tanstack/react-query';
import aiService from '../../services/aiService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { TrendingUp, RefreshCw } from 'lucide-react';

const SalesAnalysis = () => {
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['ai-sales-analysis'],
    queryFn: async () => {
      const res = await aiService.analyzeSales();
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
        title="Failed to Load Sales Intelligence"
        description="Could not aggregate sales velocity & revenue insights."
        onRetry={refetch}
      />
    );
  }

  const analysisText = data?.analysis || data?.insights || 'Sales velocity is tracking normally.';

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-brand-400" /> AI Sales & Revenue Intelligence
          </h1>
          <p className="text-xs text-slate-400 mt-1">Deep analytics on top-selling dishes, peak dining hours, and cross-sell check size growth</p>
        </div>

        <Button size="sm" icon={RefreshCw} isLoading={isFetching} onClick={refetch}>
          Re-Calculate Insights
        </Button>
      </div>

      <Card className="border-brand-500/30">
        <div className="prose prose-invert prose-sm max-w-none">
          <div className="whitespace-pre-line text-slate-200 text-sm leading-relaxed">{analysisText}</div>
        </div>
      </Card>
    </div>
  );
};

export default SalesAnalysis;
