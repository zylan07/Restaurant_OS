import { useEffect, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import orderService from '../services/orderService';
import { getSocket } from '../socket/socketClient';
import { SOCKET_EVENTS } from '../constants/index';
import { showSuccess, showError } from '../utils/toast';

export const useOrders = (params = {}) => {
  const queryClient = useQueryClient();
  const serializedParams = useMemo(() => JSON.stringify(params), [params]);

  const ordersQuery = useQuery({
    queryKey: ['orders', serializedParams],
    queryFn: async () => {
      const res = await orderService.getOrders(params);
      return res?.data?.orders || res?.data || [];
    },
    staleTime: 1000 * 30, // 30 seconds
    refetchOnWindowFocus: false,
  });

  // Socket.IO listener for real-time order updates
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    let timer;
    const handleOrderUpdate = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ['orders'] });
      }, 300);
    };

    socket.on(SOCKET_EVENTS.ORDER_NEW, handleOrderUpdate);
    socket.on(SOCKET_EVENTS.ORDER_ACCEPTED, handleOrderUpdate);
    socket.on(SOCKET_EVENTS.ORDER_PREPARING, handleOrderUpdate);
    socket.on(SOCKET_EVENTS.ORDER_READY, handleOrderUpdate);
    socket.on(SOCKET_EVENTS.ORDER_SERVED, handleOrderUpdate);
    socket.on(SOCKET_EVENTS.ORDER_COMPLETED, handleOrderUpdate);
    socket.on(SOCKET_EVENTS.ORDER_CANCELLED, handleOrderUpdate);

    return () => {
      clearTimeout(timer);
      socket.off(SOCKET_EVENTS.ORDER_NEW, handleOrderUpdate);
      socket.off(SOCKET_EVENTS.ORDER_ACCEPTED, handleOrderUpdate);
      socket.off(SOCKET_EVENTS.ORDER_PREPARING, handleOrderUpdate);
      socket.off(SOCKET_EVENTS.ORDER_READY, handleOrderUpdate);
      socket.off(SOCKET_EVENTS.ORDER_SERVED, handleOrderUpdate);
      socket.off(SOCKET_EVENTS.ORDER_COMPLETED, handleOrderUpdate);
      socket.off(SOCKET_EVENTS.ORDER_CANCELLED, handleOrderUpdate);
    };
  }, [queryClient]);

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => orderService.updateOrderStatus(id, status),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      showSuccess(`Order status updated to ${variables.status}`);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to update order status.'),
  });

  return {
    orders: Array.isArray(ordersQuery.data) ? ordersQuery.data : [],
    isLoading: ordersQuery.isLoading && !ordersQuery.data,
    isFetching: ordersQuery.isFetching,
    isError: ordersQuery.isError,
    refetch: ordersQuery.refetch,
    updateStatus: (id, status) => updateStatusMutation.mutate({ id, status }),
    isUpdatingStatus: updateStatusMutation.isLoading,
  };
};

export default useOrders;
