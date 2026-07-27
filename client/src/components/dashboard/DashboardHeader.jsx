import React from 'react';
import { RefreshCw, Shield, Clock } from 'lucide-react';
import Button from '../ui/Button';
import { formatTime } from '../../utils/dateFormatter';

const DashboardHeader = ({ title = 'Dashboard Overview', role, onRefresh, isRefreshing }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
      <div>
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-extrabold text-slate-100">{title}</h1>
          {role && (
            <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-[11px] font-semibold flex items-center gap-1">
              <Shield className="w-3 h-3" />
              {role}
            </span>
          )}
        </div>
        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
          <Clock className="w-3 h-3 text-slate-500" />
          <span>Real-Time System Overview • Last synced {formatTime(new Date())}</span>
        </p>
      </div>

      {onRefresh && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          isLoading={isRefreshing}
          icon={RefreshCw}
        >
          Sync Real-Time
        </Button>
      )}
    </div>
  );
};

export default DashboardHeader;
