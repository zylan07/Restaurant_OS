import { useMutation } from '@tanstack/react-query';
import aiService from '../services/aiService';
import { showSuccess, showError } from '../utils/toast';

export const useMenuRecommendations = () => {
  const recommendMutation = useMutation({
    mutationFn: (criteria) => aiService.recommendMenu(criteria),
    onSuccess: () => {
      showSuccess('AI menu recommendations generated!');
    },
    onError: (err) => {
      showError(err.parsedMessage || 'Failed to generate recommendations.');
    },
  });

  return {
    getRecommendations: (criteria) => recommendMutation.mutate(criteria),
    recommendations: recommendMutation.data?.data?.recommendations || recommendMutation.data?.data || null,
    isLoading: recommendMutation.isLoading,
    isError: recommendMutation.isError,
  };
};

export default useMenuRecommendations;
