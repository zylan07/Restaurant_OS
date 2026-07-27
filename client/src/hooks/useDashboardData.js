import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import dashboardService from '../services/dashboardService';
import { getSocket } from '../socket/socketClient';
import { ROLES, SOCKET_EVENTS } from '../constants/index';

export const useDashboardData = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const role = user?.role || ROLES.RESTAURANT_ADMIN;

  const safeQueryFn = async (fetcher) => {
    try {
      return await fetcher();
    } catch (err) {
      if ([404, 403, 400].includes(err.response?.status)) {
        return { data: [] };
      }
      throw err;
    }
  };

  // 1. Fetch Orders Query
  const ordersQuery = useQuery({
    queryKey: ['orders'],
    queryFn: () => safeQueryFn(() => dashboardService.getOrders({ limit: 50 })),
    staleTime: 1000 * 30, // 30s
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: [ROLES.RESTAURANT_ADMIN, ROLES.WAITER, ROLES.KITCHEN_STAFF, ROLES.CUSTOMER].includes(role),
  });

  // 2. Fetch Reservations Query
  const reservationsQuery = useQuery({
    queryKey: ['reservations'],
    queryFn: () => safeQueryFn(() => dashboardService.getReservations({ limit: 50 })),
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: [ROLES.RESTAURANT_ADMIN, ROLES.WAITER, ROLES.CUSTOMER].includes(role),
  });

  // 3. Fetch Bills Query
  const billsQuery = useQuery({
    queryKey: ['bills'],
    queryFn: () => safeQueryFn(() => dashboardService.getBills({ limit: 50 })),
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: [ROLES.RESTAURANT_ADMIN, ROLES.CASHIER, ROLES.SUPER_ADMIN].includes(role),
  });

  // 4. Fetch Inventory Query
  const inventoryQuery = useQuery({
    queryKey: ['inventory'],
    queryFn: () => safeQueryFn(() => dashboardService.getInventory({ limit: 50 })),
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: [ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN_STAFF].includes(role),
  });

  // 5. Fetch Tables Query
  const tablesQuery = useQuery({
    queryKey: ['tables'],
    queryFn: () => safeQueryFn(() => dashboardService.getTables({ limit: 50 })),
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: [ROLES.RESTAURANT_ADMIN, ROLES.WAITER].includes(role),
  });

  // 6. Fetch Notifications Query
  const notificationsQuery = useQuery({
    queryKey: ['notifications'],
    queryFn: () => safeQueryFn(() => dashboardService.getNotifications({ limit: 20 })),
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: Boolean(user),
  });

  // 7. Fetch Restaurants Query (Super Admin)
  const restaurantsQuery = useQuery({
    queryKey: ['restaurants'],
    queryFn: () => safeQueryFn(() => dashboardService.getRestaurants({ limit: 50 })),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: role === ROLES.SUPER_ADMIN,
  });

  // 8. Fetch AI Executive Health Report
  const aiHealthQuery = useQuery({
    queryKey: ['ai-health'],
    queryFn: () => safeQueryFn(() => dashboardService.getAIHealthReport()),
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: [ROLES.RESTAURANT_ADMIN, ROLES.SUPER_ADMIN].includes(role),
  });

  // Debounced Socket.IO Cache Invalidation Listeners
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    let orderTimer, invTimer, tableTimer, notifTimer;

    const handleOrderEvent = () => {
      clearTimeout(orderTimer);
      orderTimer = setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ['orders'] });
        queryClient.invalidateQueries({ queryKey: ['bills'] });
      }, 300);
    };

    const handleInventoryEvent = () => {
      clearTimeout(invTimer);
      invTimer = setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ['inventory'] });
      }, 300);
    };

    const handleTableEvent = () => {
      clearTimeout(tableTimer);
      tableTimer = setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ['tables'] });
      }, 300);
    };

    const handleNotificationEvent = () => {
      clearTimeout(notifTimer);
      notifTimer = setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
      }, 300);
    };

    socket.on(SOCKET_EVENTS.ORDER_CREATED, handleOrderEvent);
    socket.on(SOCKET_EVENTS.ORDER_STATUS_CHANGED, handleOrderEvent);
    socket.on(SOCKET_EVENTS.INVENTORY_LOW_STOCK, handleInventoryEvent);
    socket.on(SOCKET_EVENTS.TABLE_STATUS_UPDATED, handleTableEvent);
    socket.on(SOCKET_EVENTS.NOTIFICATION_RECEIVED, handleNotificationEvent);

    return () => {
      clearTimeout(orderTimer);
      clearTimeout(invTimer);
      clearTimeout(tableTimer);
      clearTimeout(notifTimer);

      socket.off(SOCKET_EVENTS.ORDER_CREATED, handleOrderEvent);
      socket.off(SOCKET_EVENTS.ORDER_STATUS_CHANGED, handleOrderEvent);
      socket.off(SOCKET_EVENTS.INVENTORY_LOW_STOCK, handleInventoryEvent);
      socket.off(SOCKET_EVENTS.TABLE_STATUS_UPDATED, handleTableEvent);
      socket.off(SOCKET_EVENTS.NOTIFICATION_RECEIVED, handleNotificationEvent);
    };
  }, [queryClient]);

  const isLoading =
    (ordersQuery.isLoading && !ordersQuery.data) ||
    (reservationsQuery.isLoading && !reservationsQuery.data) ||
    (inventoryQuery.isLoading && !inventoryQuery.data) ||
    (tablesQuery.isLoading && !tablesQuery.data);

  return {
    role,
    orders: ordersQuery.data?.data?.orders || ordersQuery.data?.data || [],
    reservations: reservationsQuery.data?.data?.reservations || reservationsQuery.data?.data || [],
    bills: billsQuery.data?.data?.bills || billsQuery.data?.data || [],
    inventory: inventoryQuery.data?.data?.items || inventoryQuery.data?.data || [],
    tables: tablesQuery.data?.data?.tables || tablesQuery.data?.data || [],
    notifications: notificationsQuery.data?.data?.notifications || notificationsQuery.data?.data || [],
    restaurants: restaurantsQuery.data?.data?.restaurants || restaurantsQuery.data?.data || [],
    aiHealth: aiHealthQuery.data?.data || null,
    isLoading,
    isError: false,
    refetchAll: () => {
      queryClient.invalidateQueries();
    },
  };
};

export default useDashboardData;
