import { useQuery } from '@tanstack/react-query';
import aiService from '../services/aiService';

export const useInventoryAnalysis = () => {
  const query = useQuery({
    queryKey: ['ai-inventory-analysis'],
    queryFn: async () => {
      const res = await aiService.analyzeInventory();
      return res?.data?.analysis || res?.data || null;
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });

  return {
    analysis: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
};

export default useInventoryAnalysis;
