import { useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import reservationService from '../services/reservationService';
import { showSuccess, showError } from '../utils/toast';

export const useReservations = (params = {}) => {
  const queryClient = useQueryClient();
  const serializedParams = useMemo(() => JSON.stringify(params), [params]);

  const reservationsQuery = useQuery({
    queryKey: ['reservations', serializedParams],
    queryFn: async () => {
      const res = await reservationService.getReservations(params);
      return res?.data?.reservations || res?.data || [];
    },
    staleTime: 1000 * 30, // 30 seconds
    refetchOnWindowFocus: false,
  });

  const createMutation = useMutation({
    mutationFn: (data) => reservationService.createReservation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      showSuccess('Table reservation created successfully!');
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to create reservation.');
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => reservationService.updateReservation(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      showSuccess('Reservation status updated.');
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to update reservation status.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => reservationService.deleteReservation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      showSuccess('Reservation cancelled.');
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to cancel reservation.');
    },
  });

  return {
    reservations: Array.isArray(reservationsQuery.data) ? reservationsQuery.data : [],
    isLoading: reservationsQuery.isLoading && !reservationsQuery.data,
    isFetching: reservationsQuery.isFetching,
    isError: reservationsQuery.isError,
    refetch: reservationsQuery.refetch,
    createReservation: (data) => createMutation.mutate(data),
    updateReservationStatus: (id, status) => updateStatusMutation.mutate({ id, status }),
    deleteReservation: (id) => deleteMutation.mutate(id),
    isCreating: createMutation.isLoading,
  };
};

export default useReservations;
