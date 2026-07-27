import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { inventorySchema } from '../../validation/operationsValidation';
import { Package, Hash, DollarSign, Truck, AlertTriangle } from 'lucide-react';

const InventoryForm = ({ isOpen, onClose, onSubmit, initialData = null, isLoading = false }) => {
  const isEditing = Boolean(initialData?._id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(inventorySchema),
    defaultValues: {
      ingredientName: '',
      quantity: 10,
      unit: 'kg',
      minimumStock: 5,
      costPerUnit: 0,
      category: 'Produce',
      supplier: '',
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        ingredientName: initialData.ingredientName || initialData.name || '',
        quantity: initialData.quantity || 0,
        unit: initialData.unit || 'kg',
        minimumStock: initialData.minimumStock || 5,
        costPerUnit: initialData.costPerUnit || 0,
        category: initialData.category || 'Produce',
        supplier: initialData.supplier || '',
      });
    } else {
      reset({
        ingredientName: '',
        quantity: 10,
        unit: 'kg',
        minimumStock: 5,
        costPerUnit: 0,
        category: 'Produce',
        supplier: '',
      });
    }
  }, [initialData, reset, isOpen]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Inventory Item' : 'Add New Inventory Ingredient'}
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Ingredient Name"
          placeholder="e.g. Wagyu Beef Ribeye, Mozzarella"
          icon={Package}
          error={errors.ingredientName?.message}
          {...register('ingredientName')}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Current Quantity"
            type="number"
            placeholder="10"
            icon={Hash}
            error={errors.quantity?.message}
            {...register('quantity')}
          />

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-300">Unit of Measure</label>
            <select
              className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-xs py-2 px-3 focus:outline-none focus:border-brand-500"
              {...register('unit')}
            >
              <option value="kg">Kilograms (kg)</option>
              <option value="lbs">Pounds (lbs)</option>
              <option value="liters">Liters (L)</option>
              <option value="pcs">Pieces (pcs)</option>
              <option value="boxes">Boxes</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Min Reorder Threshold"
            type="number"
            placeholder="5"
            icon={AlertTriangle}
            error={errors.minimumStock?.message}
            {...register('minimumStock')}
          />

          <Input
            label="Cost Per Unit ($)"
            type="number"
            step="0.01"
            placeholder="12.50"
            icon={DollarSign}
            error={errors.costPerUnit?.message}
            {...register('costPerUnit')}
          />
        </div>

        <Input
          label="Supplier Name (Optional)"
          placeholder="e.g. Gourmet Produce Wholesale"
          icon={Truck}
          {...register('supplier')}
        />

        <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
          <Button variant="ghost" size="sm" type="button" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" size="sm" isLoading={isLoading}>
            {isEditing ? 'Save Stock' : 'Add Ingredient'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default InventoryForm;
