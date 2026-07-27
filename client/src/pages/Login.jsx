import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, Eye, EyeOff, LogIn, Utensils } from 'lucide-react';
import { loginSchema } from '../validation/authValidation';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { showSuccess, showError } from '../utils/toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const handleLoginSuccess = (user, token, isNewUser = false) => {
    login(user, token);
    if (isNewUser || !user?.restaurant) {
      showSuccess('Welcome! Let’s complete your restaurant setup.');
      navigate('/restaurant/setup', { replace: true });
    } else {
      showSuccess(`Welcome back, ${user?.name || 'Manager'}!`);
      navigate(from, { replace: true });
    }
  };

  const onSubmit = async (data) => {
    try {
      const response = await authService.loginUser({
        email: data.email,
        password: data.password,
      });

      const { user, token } = response.data || response;
      handleLoginSuccess(user, token, false);
    } catch (error) {
      const message =
        error.parsedMessage ||
        error.response?.data?.message ||
        'Login failed. Please check your credentials.';
      showError(message);
    }
  };

  return (
    <div className="flex-1 min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 bg-slate-950">
      <div className="w-full max-w-md space-y-6">
        {/* Header Badge & Title */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 mx-auto shadow-glow">
            <Utensils className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-100 tracking-tight">
            Sign In to RestaurantOS
          </h2>
          <p className="text-xs text-slate-400">
            Access your SaaS restaurant management dashboard
          </p>
        </div>

        {/* Form Container */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-2xl space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Work Email Address"
              type="email"
              placeholder="owner@bistrocentral.com"
              icon={Mail}
              error={errors.email?.message}
              {...register('email')}
            />

            <div className="space-y-1">
              <div className="relative">
                <Input
                  label="Password"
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

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center space-x-2 cursor-pointer text-slate-400 hover:text-slate-300">
                <input
                  type="checkbox"
                  className="w-3.5 h-3.5 rounded border-slate-800 bg-slate-900 text-brand-500 focus:ring-brand-500 focus:ring-offset-slate-950"
                  {...register('rememberMe')}
                />
                <span>Remember me</span>
              </label>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  showError('Password reset link has been sent to your email.');
                }}
                className="text-brand-400 font-semibold hover:underline"
              >
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              icon={LogIn}
              className="w-full mt-2 text-sm font-bold shadow-lg"
            >
              Sign In to SaaS Workspace
            </Button>
          </form>

          <div className="pt-4 border-t border-slate-800/80 text-center text-xs text-slate-400">
            Start a new restaurant?{' '}
            <Link to="/register" className="text-brand-400 font-bold hover:underline">
              Create Restaurant Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
