import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import restaurantService from '../../services/restaurantService';
import { restaurantSchema } from '../../validation/restaurantValidation';
import uploadService from '../../services/uploadService';
import ImageUploader from '../../components/restaurant/ImageUploader';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { showSuccess, showError } from '../../utils/toast';
import { Building, Mail, Phone, MapPin, Clock, Globe, ArrowRight, Percent, Utensils } from 'lucide-react';

const RestaurantOnboarding = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(restaurantSchema),
    defaultValues: {
      name: '',
      slug: '',
      description: 'Enterprise flagship venue featuring farm-to-table cuisine and artisanal dishes.',
      email: user?.email || '',
      phone: user?.phone || '',
      cuisine: 'Italian, Fine Dining',
      logo: '',
      coverImage: '',
      openingHours: 'Mon-Sun: 11:00 AM - 11:00 PM',
      currency: 'USD',
      taxPercentage: 8.5,
      address: {
        street: '100 Culinary Blvd',
        city: 'San Francisco',
        state: 'CA',
        country: 'USA',
      },
    },
  });

  const onSubmit = async (formData) => {
    try {
      const response = await restaurantService.createRestaurant(formData);
      const newRestaurant = response?.data?.restaurant || response?.data || response;

      if (newRestaurant?._id) {
        updateUser({ restaurant: newRestaurant._id });
      }

      showSuccess('Restaurant setup completed successfully! Welcome to RestaurantOS.');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      showError(error.parsedMessage || 'Failed to complete restaurant setup.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 sm:p-6 py-12">
      <div className="w-full max-w-3xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 mx-auto shadow-glow">
            <Utensils className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-black text-slate-100">Welcome to RestaurantOS!</h1>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Please complete your restaurant setup wizard to initialize your venue, digital menu, tables, and AI operational workspace.
          </p>
        </div>

        <Card className="border-slate-800 shadow-2xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <Controller
                  name="coverImage"
                  control={control}
                  render={({ field }) => (
                    <ImageUploader
                      label="Restaurant Cover Photo / Banner"
                      value={field.value}
                      onChange={field.onChange}
                      onUploadApi={(file, onProgress) => uploadService.uploadRestaurantCover(file, onProgress)}
                      aspectRatio="aspect-video"
                    />
                  )}
                />
              </div>

              <div className="md:col-span-1">
                <Controller
                  name="logo"
                  control={control}
                  render={({ field }) => (
                    <ImageUploader
                      label="Brand Logo"
                      value={field.value}
                      onChange={field.onChange}
                      onUploadApi={(file, onProgress) => uploadService.uploadRestaurantLogo(file, onProgress)}
                      aspectRatio="aspect-square"
                    />
                  )}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Restaurant Name"
                placeholder="e.g. Bistro Central"
                icon={Building}
                error={errors.name?.message}
                {...register('name')}
              />

              <Input
                label="URL Slug Identifier"
                placeholder="bistro-central"
                icon={Globe}
                error={errors.slug?.message}
                {...register('slug')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Contact Email"
                type="email"
                placeholder="contact@bistrocentral.com"
                icon={Mail}
                error={errors.email?.message}
                {...register('email')}
              />

              <Input
                label="Phone Number"
                placeholder="+1 (555) 019-2834"
                icon={Phone}
                error={errors.phone?.message}
                {...register('phone')}
              />

              <Input
                label="Cuisines (Comma Separated)"
                placeholder="Italian, Fine Dining, Seafood"
                icon={Utensils}
                error={errors.cuisine?.message}
                {...register('cuisine')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Street Address"
                placeholder="123 Gourmet Ave"
                icon={MapPin}
                {...register('address.street')}
              />
              <Input
                label="City"
                placeholder="San Francisco"
                {...register('address.city')}
              />
              <Input
                label="State / Country"
                placeholder="CA, USA"
                {...register('address.country')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Business Operating Hours"
                placeholder="Mon-Sun: 11:00 AM - 11:00 PM"
                icon={Clock}
                {...register('openingHours')}
              />

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Default Currency</label>
                <select
                  className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-sm py-2 px-3 focus:outline-none focus:border-brand-500"
                  {...register('currency')}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD ($)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>

              <Input
                label="Sales Tax / VAT Rate (%)"
                type="number"
                step="0.1"
                placeholder="8.5"
                icon={Percent}
                {...register('taxPercentage', { valueAsNumber: true })}
              />
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <Button type="submit" size="lg" isLoading={isSubmitting} icon={ArrowRight}>
                Complete Setup & Open Dashboard
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default RestaurantOnboarding;
