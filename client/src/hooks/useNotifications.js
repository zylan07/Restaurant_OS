import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import notificationService from '../services/notificationService';
import { getSocket } from '../socket/socketClient';
import { SOCKET_EVENTS } from '../constants/index';
import { showSuccess } from '../utils/toast';

export const useNotifications = (params = {}) => {
  const queryClient = useQueryClient();

  const notificationsQuery = useQuery({
    queryKey: ['notifications', params],
    queryFn: async () => {
      const res = await notificationService.getNotifications(params);
      return res?.data?.notifications || res?.data || [];
    },
  });

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const handleNotificationUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    };

    socket.on(SOCKET_EVENTS.NOTIFICATION_NEW, handleNotificationUpdate);
    return () => {
      socket.off(SOCKET_EVENTS.NOTIFICATION_NEW, handleNotificationUpdate);
    };
  }, [queryClient]);

  const markReadMutation = useMutation({
    mutationFn: (id) => notificationService.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const markAllReadMutation = useMutation({
    mutationFn: () => notificationService.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      showSuccess('All notifications marked as read.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => notificationService.deleteNotification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      showSuccess('Notification deleted.');
    },
  });

  return {
    notifications: Array.isArray(notificationsQuery.data) ? notificationsQuery.data : [],
    isLoading: notificationsQuery.isLoading,
    isError: notificationsQuery.isError,
    refetch: notificationsQuery.refetch,
    markAsRead: (id) => markReadMutation.mutate(id),
    markAllAsRead: () => markAllReadMutation.mutate(),
    deleteNotification: (id) => deleteMutation.mutate(id),
  };
};

export default useNotifications;
