import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Phone, Shield, Image, Save, Utensils, CheckCircle } from 'lucide-react';
import { profileUpdateSchema } from '../validation/authValidation';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { showSuccess, showError } from '../utils/toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/loaders/LoadingSpinner';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [fetching, setFetching] = useState(false);
  const fetchedRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      avatar: user?.avatar || '',
    },
  });

  // Populate latest profile data from backend ONCE on component mount
  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const fetchLatestProfile = async () => {
      setFetching(true);
      try {
        const response = await authService.getCurrentUser();
        const latestUser = response.data?.user || response.data;
        if (latestUser) {
          updateUser(latestUser);
          reset({
            name: latestUser.name || '',
            phone: latestUser.phone || '',
            avatar: latestUser.avatar || '',
          });
        }
      } catch {
        // Fallback to context user
      } finally {
        setFetching(false);
      }
    };

    fetchLatestProfile();
  }, [reset, updateUser]);

  const onSubmit = async (data) => {
    try {
      const response = await authService.updateProfile({
        name: data.name,
        phone: data.phone || undefined,
        avatar: data.avatar || undefined,
      });

      const updatedUser = response.data?.user || response.data || response;
      updateUser(updatedUser);
      showSuccess('Profile updated successfully!');
      reset(data);
    } catch (error) {
      const message = error.parsedMessage || error.response?.data?.message || 'Failed to update profile.';
      showError(message);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">Account Profile</h2>
        <p className="text-xs text-slate-400 mt-1">Manage your identity and contact information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Side: Avatar & Role Summary Card */}
        <Card className="md:col-span-1 text-center flex flex-col items-center justify-center p-6">
          <div className="relative mb-4">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover border-2 border-brand-500 shadow-glow"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/40 flex items-center justify-center text-4xl font-extrabold shadow-glow">
                {user?.name?.[0] || 'U'}
              </div>
            )}
            <div className="absolute bottom-0 right-0 p-1 bg-slate-900 rounded-full border border-slate-800 text-brand-400">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>

          <h3 className="text-lg font-bold text-slate-100">{user?.name || 'Staff User'}</h3>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-brand-400 text-xs font-semibold mt-2">
            <Shield className="w-3.5 h-3.5" />
            <span>{user?.role || 'User'}</span>
          </div>

          <div className="w-full mt-6 pt-4 border-t border-slate-800/80 text-left space-y-2 text-xs text-slate-400">
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span className="truncate text-slate-200">{user?.email}</span>
            </p>
            {user?.restaurant && (
              <p className="flex items-center gap-2">
                <Utensils className="w-3.5 h-3.5 text-slate-500" />
                <span className="truncate text-slate-200">
                  {typeof user.restaurant === 'object' ? user.restaurant.name : 'Restaurant Venue Assigned'}
                </span>
              </p>
            )}
          </div>
        </Card>

        {/* Right Side: Editable Profile Form */}
        <Card title="Edit Profile Information" subtitle="Update name, phone number, and avatar image" className="md:col-span-2">
          {fetching ? (
            <div className="py-12 flex justify-center">
              <LoadingSpinner size="md" />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Full Name"
                icon={User}
                error={errors.name?.message}
                {...register('name')}
              />

              <Input
                label="Email Address (Read-Only)"
                value={user?.email || ''}
                icon={Mail}
                disabled
                className="bg-slate-950/60 opacity-70 cursor-not-allowed"
              />

              <Input
                label="Phone Number"
                placeholder="+1 (555) 019-2834"
                icon={Phone}
                error={errors.phone?.message}
                {...register('phone')}
              />

              <Input
                label="Avatar URL (Optional)"
                placeholder="https://images.unsplash.com/photo-..."
                icon={Image}
                error={errors.avatar?.message}
                {...register('avatar')}
              />

              <div className="pt-2 flex justify-end">
                <Button
                  type="submit"
                  isLoading={isSubmitting}
                  icon={Save}
                >
                  Save Changes
                </Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Profile;
