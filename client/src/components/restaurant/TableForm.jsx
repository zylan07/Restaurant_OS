import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { tableSchema } from '../../validation/restaurantValidation';
import { LayoutGrid, Users, Save } from 'lucide-react';

const TableForm = ({ initialData = null, onSubmit, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(tableSchema),
    defaultValues: {
      tableNumber: '',
      capacity: 4,
      status: 'Available',
      location: 'Main Dining Room',
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        tableNumber: initialData.tableNumber || '',
        capacity: initialData.capacity || 4,
        status: initialData.status || 'Available',
        location: initialData.location || 'Main Dining Room',
      });
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Table Number / Label"
        placeholder="e.g. 12 or T-04"
        icon={LayoutGrid}
        error={errors.tableNumber?.message}
        {...register('tableNumber')}
      />

      <Input
        label="Seating Capacity (Guests)"
        type="number"
        min="1"
        max="30"
        icon={Users}
        error={errors.capacity?.message}
        {...register('capacity', { valueAsNumber: true })}
      />

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-300">Initial Table Status</label>
        <select
          className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-sm py-2 px-3 focus:outline-none focus:border-brand-500"
          {...register('status')}
        >
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Reserved">Reserved</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>

      <div className="pt-3 border-t border-slate-800 flex justify-end">
        <Button type="submit" size="lg" isLoading={isLoading} icon={Save}>
          {initialData ? 'Update Table' : 'Create Dining Table'}
        </Button>
      </div>
    </form>
  );
};

export default TableForm;
