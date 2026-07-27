import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { categorySchema } from '../../validation/restaurantValidation';
import { UtensilsCrossed, Hash, AlignLeft } from 'lucide-react';

const CategoryForm = ({ isOpen, onClose, onSubmit, initialData = null, isLoading = false }) => {
  const isEditing = Boolean(initialData?._id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
      description: '',
      displayOrder: 1,
      isActive: true,
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        description: initialData.description || '',
        displayOrder: initialData.displayOrder || 1,
        isActive: initialData.isActive !== false,
      });
    } else {
      reset({
        name: '',
        description: '',
        displayOrder: 1,
        isActive: true,
      });
    }
  }, [initialData, reset, isOpen]);

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Menu Category' : 'Add New Category'}
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <Input
          label="Category Name"
          placeholder="e.g. Appetizers, Main Course, Desserts"
          icon={UtensilsCrossed}
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="Description (Optional)"
          placeholder="Brief category description..."
          icon={AlignLeft}
          error={errors.description?.message}
          {...register('description')}
        />

        <Input
          label="Display Order Priority"
          type="number"
          placeholder="1"
          icon={Hash}
          error={errors.displayOrder?.message}
          {...register('displayOrder')}
        />

        <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
          <Button variant="ghost" size="sm" type="button" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" size="sm" isLoading={isLoading}>
            {isEditing ? 'Save Changes' : 'Create Category'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CategoryForm;
