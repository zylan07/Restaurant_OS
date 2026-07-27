import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import restaurantService from '../../services/restaurantService';
import RestaurantForm from '../../components/restaurant/RestaurantForm';
import Card from '../../components/ui/Card';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { showSuccess, showError } from '../../utils/toast';
import { Building } from 'lucide-react';

const RestaurantSettings = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['restaurant-settings'],
    queryFn: async () => {
      const res = await restaurantService.getRestaurants();
      const list = res?.data?.restaurants || res?.data || [];
      return list[0] || null;
    },
  });

  const updateMutation = useMutation({
    mutationFn: (formData) => {
      if (data?._id) {
        return restaurantService.updateRestaurant(data._id, formData);
      } else {
        return restaurantService.createRestaurant(formData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant-settings'] });
      queryClient.invalidateQueries({ queryKey: ['restaurant-profile'] });
      showSuccess('Restaurant settings saved successfully!');
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to update restaurant settings.');
    },
  });

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
          <Building className="w-6 h-6 text-brand-400" /> Restaurant Settings
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure restaurant identity, contact details, and brand media</p>
      </div>

      <Card>
        <RestaurantForm
          initialData={data}
          onSubmit={(formData) => updateMutation.mutate(formData)}
          isLoading={updateMutation.isLoading}
        />
      </Card>
    </div>
  );
};

export default RestaurantSettings;
