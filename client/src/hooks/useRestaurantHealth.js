import { useQuery } from '@tanstack/react-query';
import aiService from '../services/aiService';

export const useRestaurantHealth = () => {
  const query = useQuery({
    queryKey: ['ai-restaurant-health'],
    queryFn: async () => {
      const res = await aiService.getRestaurantHealthReport();
      return res?.data?.report || res?.data || null;
    },
    staleTime: 1000 * 60 * 5,
  });

  return {
    healthReport: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
};

export default useRestaurantHealth;
