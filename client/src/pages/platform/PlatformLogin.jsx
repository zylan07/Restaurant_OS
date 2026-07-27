import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Server } from 'lucide-react';
import { loginSchema } from '../../validation/authValidation';
import authService from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { showSuccess, showError } from '../../utils/toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const PlatformLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@restaurantos.com',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await authService.loginUser({
        email: data.email,
        password: data.password,
      });

      const { user, token } = response.data || response;

      if (user.role !== 'Super Admin') {
        showError('Access denied. Only Platform Super Admins can access this portal.');
        return;
      }

      login(user, token);
      showSuccess(`Platform Admin Authorized: ${user?.name}`);
      navigate('/platform/dashboard', { replace: true });
    } catch (error) {
      showError(error.parsedMessage || 'Platform login failed. Invalid credentials.');
    }
  };

  return (
    <div className="flex-1 min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 bg-slate-950">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto shadow-glow">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black text-slate-100 tracking-tight flex items-center justify-center gap-2">
            <span>RestaurantOS Platform Admin</span>
          </h2>
          <p className="text-xs text-slate-400">
            Company infrastructure, multi-tenant analytics, & venue management
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-rose-500/20 shadow-2xl space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Platform Admin Email"
              type="email"
              placeholder="admin@restaurantos.com"
              icon={Mail}
              error={errors.email?.message}
              {...register('email')}
            />

            <div className="space-y-1">
              <div className="relative">
                <Input
                  label="Security Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  icon={Lock}
                  error={errors.password?.message}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-8 text-slate-400 hover:text-slate-200 transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              icon={Server}
              className="w-full mt-2 text-sm font-bold bg-rose-600 hover:bg-rose-500 text-white shadow-lg"
            >
              Authorize Platform Access
            </Button>
          </form>

          <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-500/20 text-[11px] text-rose-300 leading-relaxed text-center">
            🔒 Strictly for authorized RestaurantOS Company Administrators.
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformLogin;
