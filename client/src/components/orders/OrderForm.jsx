import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { orderSchema } from '../../validation/operationsValidation';
import { Save, Plus, Trash2, LayoutGrid, FileText } from 'lucide-react';

const OrderForm = ({ tables = [], menuItems = [], onSubmit, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      tableNumber: '',
      notes: '',
      items: [{ menuItem: '', quantity: 1, specialInstructions: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const watchedItems = watch('items');

  // Calculate Running Order Subtotal Amount
  const estimatedSubtotal = (watchedItems || []).reduce((sum, item) => {
    const selectedDish = menuItems.find((m) => m._id === item.menuItem);
    const price = selectedDish?.price || 0;
    return sum + price * (item.quantity || 1);
  }, 0);

  const handleMenuItemChange = (index, menuItemId) => {
    setValue(`items.${index}.menuItem`, menuItemId);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Table Selector */}
      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <LayoutGrid className="w-3.5 h-3.5 text-brand-400" /> Select Dining Table
        </label>
        <select
          className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-sm py-2 px-3 focus:outline-none focus:border-brand-500"
          {...register('tableNumber')}
        >
          <option value="">-- Takeaway / Counter Order (No Table) --</option>
          {tables.map((t) => (
            <option key={t._id} value={t.tableNumber}>
              Table #{t.tableNumber} ({t.capacity} Seats - {t.status})
            </option>
          ))}
        </select>
      </div>

      {/* Ordered Items Repeater */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-200">Dishes & Quantity</label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            icon={Plus}
            onClick={() => append({ menuItem: '', quantity: 1, specialInstructions: '' })}
          >
            Add Item
          </Button>
        </div>

        {fields.map((field, index) => {
          const selectedDish = menuItems.find((m) => m._id === watchedItems?.[index]?.menuItem);
          return (
            <div key={field.id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2">
                <select
                  className="flex-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-xs py-2 px-3 focus:outline-none focus:border-brand-500"
                  value={watchedItems?.[index]?.menuItem || ''}
                  onChange={(e) => handleMenuItemChange(index, e.target.value)}
                >
                  <option value="">-- Select Menu Dish --</option>
                  {menuItems.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name} (${item.price})
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  min="1"
                  className="w-20 rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-xs py-2 px-2 text-center focus:outline-none focus:border-brand-500"
                  {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                />

                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {selectedDish && (
                <div className="text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Unit Price: ${selectedDish.price}</span>
                  <span className="font-bold text-emerald-400">
                    Line Total: ${(selectedDish.price * (watchedItems?.[index]?.quantity || 1)).toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          );
        })}
        {errors.items && <p className="text-xs text-rose-400 font-medium">{errors.items.message}</p>}
      </div>

      <Input
        label="Kitchen Notes / Special Requests"
        placeholder="e.g. Extra spicy, gluten-free sauce"
        icon={FileText}
        {...register('notes')}
      />

      {/* Footer Subtotal & Action */}
      <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 block">Estimated Order Total</span>
          <span className="text-xl font-black text-emerald-400">${estimatedSubtotal.toFixed(2)}</span>
        </div>

        <Button type="submit" size="lg" isLoading={isLoading} icon={Save}>
          Submit Order to Kitchen
        </Button>
      </div>
    </form>
  );
};

export default OrderForm;
