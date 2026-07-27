import React from 'react';
import useOrders from '../../hooks/useOrders';
import KitchenQueue from '../../components/kitchen/KitchenQueue';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { Utensils, RefreshCw, Zap } from 'lucide-react';
import Button from '../../components/ui/Button';

const KitchenDashboard = () => {
  const { orders, isLoading, isError, refetch, updateStatus } = useOrders({ limit: 100 });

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
        title="Failed to Sync Kitchen Display System"
        description="Could not connect to live KDS queue."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* KDS Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              <Utensils className="w-6 h-6 text-brand-400" /> Kitchen Display System (KDS)
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-extrabold flex items-center gap-1">
              <Zap className="w-3 h-3" /> Socket Live
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Real-time touch-friendly ticket queue for kitchen chefs and line cooks</p>
        </div>

        <Button variant="outline" size="sm" icon={RefreshCw} onClick={refetch}>
          Refresh Queue
        </Button>
      </div>

      {/* KDS Queue Swimlanes */}
      <KitchenQueue orders={orders} onStatusBump={updateStatus} />
    </div>
  );
};

export default KitchenDashboard;
