import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import billingService from '../services/billingService';
import { showSuccess, showError } from '../utils/toast';

export const useBilling = (params = {}) => {
  const queryClient = useQueryClient();

  const billsQuery = useQuery({
    queryKey: ['bills', params],
    queryFn: async () => {
      const res = await billingService.getBills(params);
      return res?.data?.bills || res?.data || [];
    },
  });

  const payMutation = useMutation({
    mutationFn: ({ id, paymentData }) => billingService.payBill(id, paymentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bills'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      showSuccess('Bill paid successfully!');
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to process payment.'),
  });

  return {
    bills: Array.isArray(billsQuery.data) ? billsQuery.data : [],
    isLoading: billsQuery.isLoading,
    isError: billsQuery.isError,
    refetch: billsQuery.refetch,
    payBill: (id, paymentData) => payMutation.mutate({ id, paymentData }),
    isProcessingPayment: payMutation.isLoading,
  };
};

export default useBilling;
