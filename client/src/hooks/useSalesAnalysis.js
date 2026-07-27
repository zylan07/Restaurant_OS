import { useQuery } from '@tanstack/react-query';
import aiService from '../services/aiService';

export const useSalesAnalysis = () => {
  const query = useQuery({
    queryKey: ['ai-sales-analysis'],
    queryFn: async () => {
      const res = await aiService.analyzeSales();
      return res?.data?.analysis || res?.data || null;
    },
    staleTime: 1000 * 60 * 5,
  });

  return {
    salesAnalysis: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
};

export default useSalesAnalysis;
