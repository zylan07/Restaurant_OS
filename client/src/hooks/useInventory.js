import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import inventoryService from '../services/inventoryService';

export const useInventory = (params = {}) => {
  const serializedParams = useMemo(() => JSON.stringify(params), [params]);

  const inventoryQuery = useQuery({
    queryKey: ['inventory', serializedParams],
    queryFn: async () => {
      const res = await inventoryService.getInventory(params);
      return res?.data?.items || res?.data || [];
    },
    staleTime: 1000 * 30, // 30 seconds
    refetchOnWindowFocus: false,
  });

  return {
    inventory: Array.isArray(inventoryQuery.data) ? inventoryQuery.data : [],
    isLoading: inventoryQuery.isLoading && !inventoryQuery.data,
    isFetching: inventoryQuery.isFetching,
    isError: inventoryQuery.isError,
    refetch: inventoryQuery.refetch,
  };
};

export default useInventory;
