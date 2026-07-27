import React from 'react';

const DashboardSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Banner Skeleton */}
      <div className="h-40 bg-slate-900/60 rounded-2xl border border-slate-800" />

      {/* Stat Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 bg-slate-900/60 rounded-xl border border-slate-800 p-5 space-y-3">
            <div className="h-3 bg-slate-800 rounded w-1/2" />
            <div className="h-7 bg-slate-800 rounded w-3/4" />
          </div>
        ))}
      </div>

      {/* Charts Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-72 bg-slate-900/60 rounded-xl border border-slate-800 p-6" />
        <div className="h-72 bg-slate-900/60 rounded-xl border border-slate-800 p-6" />
      </div>

      {/* Widgets Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-80 bg-slate-900/60 rounded-xl border border-slate-800 md:col-span-2" />
        <div className="h-80 bg-slate-900/60 rounded-xl border border-slate-800" />
      </div>
    </div>
  );
};

export default DashboardSkeleton;
