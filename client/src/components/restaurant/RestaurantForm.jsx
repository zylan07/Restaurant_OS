import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../ui/Input';
import Button from '../ui/Button';
import ImageUploader from './ImageUploader';
import { restaurantSchema } from '../../validation/restaurantValidation';
import uploadService from '../../services/uploadService';
import { Building, Mail, Phone, MapPin, Save, Clock, Globe } from 'lucide-react';

const RestaurantForm = ({ initialData = null, onSubmit, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(restaurantSchema),
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      email: '',
      phone: '',
      cuisine: '',
      logo: '',
      coverImage: '',
      openingHours: '',
      address: {
        street: '',
        city: '',
        state: '',
        country: 'USA',
      },
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        slug: initialData.slug || '',
        description: initialData.description || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        cuisine: Array.isArray(initialData.cuisine) ? initialData.cuisine.join(', ') : initialData.cuisine || '',
        logo: initialData.logo || '',
        coverImage: initialData.coverImage || '',
        openingHours: initialData.openingHours || '',
        address: {
          street: initialData.address?.street || '',
          city: initialData.address?.city || '',
          state: initialData.address?.state || '',
          country: initialData.address?.country || 'USA',
        },
      });
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Cover & Logo Uploader Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Controller
            name="coverImage"
            control={control}
            render={({ field }) => (
              <ImageUploader
                label="Restaurant Banner / Cover Photo"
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

      {/* Main Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Restaurant Name"
          placeholder="e.g. Bistro Central"
          icon={Building}
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="URL Slug"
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
          label="Cuisine Types (Comma Separated)"
          placeholder="Italian, Fine Dining, Seafood"
          icon={Building}
          error={errors.cuisine?.message}
          {...register('cuisine')}
        />
      </div>

      {/* Address */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Street Address"
          placeholder="123 Gourmet Ave"
          icon={MapPin}
          {...register('address.street')}
        />
        <Input
          label="City"
          placeholder="New York"
          {...register('address.city')}
        />
        <Input
          label="State / Country"
          placeholder="NY, USA"
          {...register('address.country')}
        />
      </div>

      <Input
        label="Operating Business Hours"
        placeholder="Mon-Sun: 11:00 AM - 10:30 PM"
        icon={Clock}
        {...register('openingHours')}
      />

      <div className="pt-4 border-t border-slate-800 flex justify-end">
        <Button type="submit" size="lg" isLoading={isLoading} icon={Save}>
          Save Restaurant Settings
        </Button>
      </div>
    </form>
  );
};

export default RestaurantForm;
