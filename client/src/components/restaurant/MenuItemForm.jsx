import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../ui/Input';
import Button from '../ui/Button';
import ImageUploader from './ImageUploader';
import { menuItemSchema } from '../../validation/restaurantValidation';
import uploadService from '../../services/uploadService';
import { Utensils, DollarSign, Clock, Save } from 'lucide-react';

const MenuItemForm = ({ initialData = null, categories = [], onSubmit, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(menuItemSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 15,
      category: '',
      preparationTime: 15,
      isAvailable: true,
      imageUrl: '',
      ingredients: '',
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        description: initialData.description || '',
        price: initialData.price || 15,
        category: initialData.category?._id || initialData.category || '',
        preparationTime: initialData.preparationTime || 15,
        isAvailable: initialData.isAvailable ?? true,
        imageUrl: initialData.imageUrl || '',
        ingredients: Array.isArray(initialData.ingredients) ? initialData.ingredients.join(', ') : initialData.ingredients || '',
      });
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Dish Photo Uploader */}
      <Controller
        name="imageUrl"
        control={control}
        render={({ field }) => (
          <ImageUploader
            label="Dish Culinary Photo"
            value={field.value}
            onChange={field.onChange}
            onUploadApi={(file, onProgress) => uploadService.uploadMenuImage(file, onProgress)}
            aspectRatio="aspect-video"
          />
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Dish Name"
          placeholder="e.g. Truffle Mushroom Risotto"
          icon={Utensils}
          error={errors.name?.message}
          {...register('name')}
        />

        <div className="space-y-1">
          <label className="block text-xs font-semibold text-slate-300">Menu Category</label>
          <select
            className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-sm py-2 px-3 focus:outline-none focus:border-brand-500"
            {...register('category')}
          >
            <option value="">-- Select Category --</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.category && <p className="text-xs text-rose-400 font-medium">{errors.category.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Price ($ USD)"
          type="number"
          step="0.01"
          placeholder="18.50"
          icon={DollarSign}
          error={errors.price?.message}
          {...register('price', { valueAsNumber: true })}
        />

        <Input
          label="Prep Time (Minutes)"
          type="number"
          placeholder="15"
          icon={Clock}
          error={errors.preparationTime?.message}
          {...register('preparationTime', { valueAsNumber: true })}
        />
      </div>

      <Input
        label="Description"
        placeholder="Brief description of culinary flavors and preparation"
        error={errors.description?.message}
        {...register('description')}
      />

      <Input
        label="Ingredients (Comma Separated)"
        placeholder="Arborio rice, Black Truffle Oil, Parmesan"
        {...register('ingredients')}
      />

      <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
        <label className="flex items-center space-x-2 text-xs font-semibold text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            className="rounded bg-slate-900 border-slate-800 text-brand-500 focus:ring-brand-500"
            {...register('isAvailable')}
          />
          <span>Mark as Available on Menu</span>
        </label>

        <Button type="submit" size="lg" isLoading={isLoading} icon={Save}>
          {initialData ? 'Update Menu Item' : 'Create Menu Item'}
        </Button>
      </div>
    </form>
  );
};

export default MenuItemForm;
