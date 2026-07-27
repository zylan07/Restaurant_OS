import React, { lazy, Suspense } from 'react';

export { default as DashboardHeader } from './DashboardHeader';
export { default as WelcomeBanner } from './WelcomeBanner';
export { default as StatCard } from './StatCard';
export { default as StatsGrid } from './StatsGrid';
export { default as RecentOrders } from './RecentOrders';
export { default as RecentReservations } from './RecentReservations';
export { default as RecentNotifications } from './RecentNotifications';
export { default as LowInventory } from './LowInventory';
export { default as QuickActions } from './QuickActions';
export { default as ActivityTimeline } from './ActivityTimeline';
export { default as DashboardSkeleton } from './DashboardSkeleton';
export { default as SetupChecklist } from './SetupChecklist';

// Lazy Loaded Chart Components for Code Splitting & Performance Optimization
const RevenueTrendChartLazy = lazy(() => import('./Charts/RevenueTrendChart'));
const OrderStatusChartLazy = lazy(() => import('./Charts/OrderStatusChart'));
const ReservationsChartLazy = lazy(() => import('./Charts/ReservationsChart'));
const InventoryStatusChartLazy = lazy(() => import('./Charts/InventoryStatusChart'));

const ChartFallback = () => (
  <div className="h-64 w-full bg-slate-900/60 rounded-xl border border-slate-800 animate-pulse flex items-center justify-center text-xs text-slate-500">
    Loading Analytics Chart...
  </div>
);

export const RevenueTrendChart = (props) => (
  <Suspense fallback={<ChartFallback />}>
    <RevenueTrendChartLazy {...props} />
  </Suspense>
);

export const OrderStatusChart = (props) => (
  <Suspense fallback={<ChartFallback />}>
    <OrderStatusChartLazy {...props} />
  </Suspense>
);

export const ReservationsChart = (props) => (
  <Suspense fallback={<ChartFallback />}>
    <ReservationsChartLazy {...props} />
  </Suspense>
);

export const InventoryStatusChart = (props) => (
  <Suspense fallback={<ChartFallback />}>
    <InventoryStatusChartLazy {...props} />
  </Suspense>
);
