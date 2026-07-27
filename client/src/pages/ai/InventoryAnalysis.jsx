import React from 'react';
import { useQuery } from '@tanstack/react-query';
import aiService from '../../services/aiService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { Package, RefreshCw } from 'lucide-react';

const InventoryAnalysis = () => {
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['ai-inventory-analysis'],
    queryFn: async () => {
      const res = await aiService.analyzeInventory();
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
        title="Failed to Load Inventory Audit"
        description="Could not generate stock depletion and waste analysis."
        onRetry={refetch}
      />
    );
  }

  const analysisText = data?.analysis || data?.recommendations || 'Inventory stock levels are operational.';

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Package className="w-6 h-6 text-brand-400" /> AI Inventory Audit & Waste Prevention
          </h1>
          <p className="text-xs text-slate-400 mt-1">Real-time stock depletion analysis, reorder alerts, and culinary cost optimization</p>
        </div>

        <Button size="sm" icon={RefreshCw} isLoading={isFetching} onClick={refetch}>
          Re-Analyze Stock
        </Button>
      </div>

      {/* Main Analysis Markdown Display Card */}
      <Card className="border-brand-500/30">
        <div className="prose prose-invert prose-sm max-w-none space-y-4">
          <div className="whitespace-pre-line text-slate-200 text-sm leading-relaxed">{analysisText}</div>
        </div>
      </Card>
    </div>
  );
};

export default InventoryAnalysis;
