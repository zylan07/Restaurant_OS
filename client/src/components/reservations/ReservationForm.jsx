import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { reservationSchema } from '../../validation/operationsValidation';
import { User, Phone, Mail, Calendar, Users, Save } from 'lucide-react';

const ReservationForm = ({ tables = [], onSubmit, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      guests: 2,
      reservationTime: new Date().toISOString().slice(0, 16),
      tableNumber: '',
      specialRequests: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Guest Full Name"
        placeholder="Sarah Jenkins"
        icon={User}
        error={errors.customerName?.message}
        {...register('customerName')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Contact Email"
          type="email"
          placeholder="sarah@example.com"
          icon={Mail}
          error={errors.customerEmail?.message}
          {...register('customerEmail')}
        />

        <Input
          label="Phone Number"
          placeholder="+1 (555) 019-2834"
          icon={Phone}
          error={errors.customerPhone?.message}
          {...register('customerPhone')}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Party Size (Guests)"
          type="number"
          min="1"
          icon={Users}
          error={errors.guests?.message}
          {...register('guests', { valueAsNumber: true })}
        />

        <Input
          label="Reservation Date & Time"
          type="datetime-local"
          icon={Calendar}
          error={errors.reservationTime?.message}
          {...register('reservationTime')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-300">Pre-Assign Table (Optional)</label>
        <select
          className="w-full rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-sm py-2 px-3 focus:outline-none focus:border-brand-500"
          {...register('tableNumber')}
        >
          <option value="">-- Assign Table Upon Arrival --</option>
          {tables.map((t) => (
            <option key={t._id} value={t.tableNumber}>
              Table #{t.tableNumber} ({t.capacity} Guests - {t.status})
            </option>
          ))}
        </select>
      </div>

      <Input
        label="Special Dietary Requests / Notes"
        placeholder="e.g. Birthday anniversary dinner, window booth preferred"
        {...register('specialRequests')}
      />

      <div className="pt-3 border-t border-slate-800 flex justify-end">
        <Button type="submit" size="lg" isLoading={isLoading} icon={Save}>
          Confirm Guest Reservation
        </Button>
      </div>
    </form>
  );
};

export default ReservationForm;
