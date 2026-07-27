import React from 'react';
import {
  DashboardHeader,
  WelcomeBanner,
  StatsGrid,
  RevenueTrendChart,
  OrderStatusChart,
  InventoryStatusChart,
  RecentOrders,
  RecentReservations,
  RecentNotifications,
  LowInventory,
  QuickActions,
  DashboardSkeleton,
  SetupChecklist,
} from '../components/dashboard';

import ErrorState from '../components/ui/ErrorState';
import useDashboardData from '../hooks/useDashboardData';
import { formatCurrency } from '../utils/currencyFormatter';
import { ROLES } from '../constants/index.js';
import {
  DollarSign,
  ShoppingBag,
  Clock,
  Utensils,
  Calendar,
  AlertTriangle,
  Bell,
  Building,
  Users,
  Sparkles,
} from 'lucide-react';

const Dashboard = () => {
  const {
    role,
    orders,
    reservations,
    bills,
    inventory,
    tables,
    notifications,
    restaurants,
    isLoading,
    isError,
    refetchAll,
  } = useDashboardData();

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to Load Dashboard Data"
        description="Unable to sync live data from RestaurantOS server."
        onRetry={refetchAll}
      />
    );
  }

  // Calculate Aggregated Metrics for Cards
  const totalRevenue = bills.reduce((sum, b) => sum + (b.totalAmount || b.amount || 0), 0);
  const pendingOrders = orders.filter((o) => ['Pending', 'Preparing'].includes(o.status)).length;
  const occupiedTables = tables.filter((t) => t.status === 'Occupied').length;
  const lowStockCount = inventory.filter(
    (i) => (i.quantity || 0) <= (i.minimumStock || i.minStock || 10)
  ).length;

  // Role-Specific Stat Cards
  const getStatCardsForRole = () => {
    switch (role) {
      case ROLES.CUSTOMER:
        return [
          { title: 'My Active Orders', value: orders.length, icon: ShoppingBag, iconColor: 'text-brand-400', bgColor: 'bg-brand-500/10' },
          { title: 'My Reservations', value: reservations.length, icon: Calendar, iconColor: 'text-blue-400', bgColor: 'bg-blue-500/10' },
          { title: 'Notifications', value: notifications.length, icon: Bell, iconColor: 'text-amber-400', bgColor: 'bg-amber-500/10' },
        ];

      case ROLES.WAITER:
        return [
          { title: 'Occupied Tables', value: `${occupiedTables}/${tables.length || 0}`, icon: Utensils, iconColor: 'text-brand-400', bgColor: 'bg-brand-500/10' },
          { title: 'Pending Orders', value: pendingOrders, icon: Clock, trend: 'Active', trendType: 'up', iconColor: 'text-amber-400', bgColor: 'bg-amber-500/10' },
          { title: 'Reservations Today', value: reservations.length, icon: Calendar, iconColor: 'text-blue-400', bgColor: 'bg-blue-500/10' },
          { title: 'Unread Alerts', value: notifications.filter((n) => !n.isRead).length, icon: Bell, iconColor: 'text-purple-400', bgColor: 'bg-purple-500/10' },
        ];

      case ROLES.KITCHEN_STAFF:
        return [
          { title: 'Incoming Orders', value: orders.filter((o) => o.status === 'Pending').length, icon: Clock, trend: 'High Priority', trendType: 'down', iconColor: 'text-amber-400', bgColor: 'bg-amber-500/10' },
          { title: 'Preparing Orders', value: orders.filter((o) => o.status === 'Preparing').length, icon: Utensils, iconColor: 'text-blue-400', bgColor: 'bg-blue-500/10' },
          { title: 'Low Stock Items', value: lowStockCount, icon: AlertTriangle, trend: lowStockCount > 0 ? 'Reorder' : 'Optimal', trendType: lowStockCount > 0 ? 'down' : 'up', iconColor: 'text-rose-400', bgColor: 'bg-rose-500/10' },
          { title: 'Notifications', value: notifications.length, icon: Bell, iconColor: 'text-purple-400', bgColor: 'bg-purple-500/10' },
        ];

      case ROLES.SUPER_ADMIN:
        return [
          { title: 'Total Restaurants', value: restaurants.length || 1, icon: Building, trend: 'Active', trendType: 'up', iconColor: 'text-brand-400', bgColor: 'bg-brand-500/10' },
          { title: 'Platform Users', value: '1', icon: Users, trend: 'Active', trendType: 'up', iconColor: 'text-blue-400', bgColor: 'bg-blue-500/10' },
          { title: 'Platform Revenue', value: formatCurrency(totalRevenue), icon: DollarSign, trend: 'Live', trendType: 'up', iconColor: 'text-emerald-400', bgColor: 'bg-emerald-500/10' },
          { title: 'AI Health Index', value: '98.4%', icon: Sparkles, iconColor: 'text-purple-400', bgColor: 'bg-purple-500/10' },
        ];

      case ROLES.RESTAURANT_ADMIN:
      default:
        return [
          { title: "Today's Revenue", value: formatCurrency(totalRevenue), icon: DollarSign, trend: 'Live', trendType: 'up', iconColor: 'text-emerald-400', bgColor: 'bg-emerald-500/10' },
          { title: 'Total Orders', value: orders.length, icon: ShoppingBag, trend: 'Database', trendType: 'up', iconColor: 'text-brand-400', bgColor: 'bg-brand-500/10' },
          { title: 'Occupied Tables', value: `${occupiedTables}/${tables.length}`, icon: Utensils, iconColor: 'text-blue-400', bgColor: 'bg-blue-500/10' },
          { title: 'Low Stock Items', value: lowStockCount, icon: AlertTriangle, trend: lowStockCount > 0 ? 'Risk' : 'Optimal', trendType: lowStockCount > 0 ? 'down' : 'up', iconColor: 'text-rose-400', bgColor: 'bg-rose-500/10' },
        ];
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Actions */}
      <DashboardHeader
        title={`${role} Control Center`}
        role={role}
        onRefresh={refetchAll}
        isRefreshing={isLoading}
      />

      {/* 2. Welcome Banner */}
      <WelcomeBanner />

      {/* 3. Setup Checklist Banner for Restaurant Admins if any core resource is empty */}
      {role === ROLES.RESTAURANT_ADMIN && (
        <SetupChecklist
          hasTables={tables.length > 0}
          hasCategories={true}
          hasMenu={true}
          hasInventory={inventory.length > 0}
        />
      )}

      {/* 4. Summary Stat Cards */}
      <StatsGrid stats={getStatCardsForRole()} />

      {/* 5. Role-Tailored Content Layout Grid */}
      {role === ROLES.RESTAURANT_ADMIN && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueTrendChart bills={bills} orders={orders} />
            <OrderStatusChart orders={orders} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <RecentOrders orders={orders} />
              <LowInventory inventory={inventory} />
            </div>

            <div className="space-y-6">
              <QuickActions role={role} />
              <RecentNotifications notifications={notifications} />
            </div>
          </div>
        </>
      )}

      {role === ROLES.KITCHEN_STAFF && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RecentOrders orders={orders} />
            <InventoryStatusChart inventory={inventory} />
          </div>
          <div className="space-y-6">
            <LowInventory inventory={inventory} />
            <QuickActions role={role} />
            <RecentNotifications notifications={notifications} />
          </div>
        </div>
      )}

      {role === ROLES.WAITER && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RecentOrders orders={orders} />
            <RecentReservations reservations={reservations} />
          </div>
          <div className="space-y-6">
            <QuickActions role={role} />
            <RecentNotifications notifications={notifications} />
          </div>
        </div>
      )}

      {(role === ROLES.CUSTOMER || role === ROLES.SUPER_ADMIN) && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RevenueTrendChart bills={bills} orders={orders} />
            <RecentOrders orders={orders} />
          </div>
          <div className="space-y-6">
            <QuickActions role={role} />
            <RecentNotifications notifications={notifications} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
