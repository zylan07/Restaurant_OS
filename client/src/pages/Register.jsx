import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  User,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { registerSchema } from '../validation/authValidation';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { showSuccess, showError } from '../utils/toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const features = [
  'Tables & Dynamic Floor Plans',
  'Digital Menu & Pricing',
  'Inventory & Low Stock Alerts',
  'POS Orders & Kitchen Display System (KDS)',
  'Billing & Tax Invoices',
  'Guest Table Reservations',
  'Staff Role Access Control',
  'Google Gemini AI Analytics & Reports',
];

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password', '');

  // Calculate Password Strength Score (0-4)
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: '' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    switch (score) {
      case 1:
        return { score, label: 'Weak', color: 'bg-rose-500' };
      case 2:
        return { score, label: 'Fair', color: 'bg-amber-500' };
      case 3:
        return { score, label: 'Good', color: 'bg-blue-500' };
      case 4:
        return { score, label: 'Strong', color: 'bg-emerald-500' };
      default:
        return { score: 0, label: 'Weak', color: 'bg-rose-500' };
    }
  };

  const strength = getPasswordStrength(passwordValue);

  const handleRegisterSuccess = (user, token, isNewUser = true) => {
    login(user, token);
    if (isNewUser || !user?.restaurant) {
      showSuccess('Restaurant Owner account created! Welcome to setup wizard.');
      navigate('/restaurant/setup', { replace: true });
    } else {
      showSuccess(`Welcome back, ${user?.name || 'Owner'}!`);
      navigate('/dashboard', { replace: true });
    }
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone || undefined,
      };

      const response = await authService.registerUser(payload);
      const { user, token } = response.data || response;
      handleRegisterSuccess(user, token, true);
    } catch (error) {
      const message =
        error.parsedMessage || error.response?.data?.message || 'Registration failed.';
      showError(message);
    }
  };

  return (
    <div className="flex-1 min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: SaaS Value Proposition Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SaaS Restaurant Operating System</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight flex items-center gap-2">
              <span className="text-3xl">🏪</span> Start Your Restaurant
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Manage your entire restaurant operation using RestaurantOS enterprise platform.
            </p>
          </div>

          {/* Features Highlights Bullet Checklist */}
          <div className="space-y-3 pt-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Everything Included in Your Plan:
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 leading-relaxed">
            <strong className="text-slate-200">Owner Control Center:</strong> You are registering as the primary Restaurant Owner. Staff accounts for waiters, chefs, and cashiers are added later inside your dashboard.
          </div>
        </div>

        {/* Right Side: Registration Form Card */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-2xl space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-extrabold text-slate-100">Create Restaurant Account</h2>
              <p className="text-xs text-slate-400">
                Get started in 30 seconds. No credit card required.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Owner / Contact Name"
                placeholder="e.g. Marcus Vance"
                icon={User}
                error={errors.name?.message}
                {...register('name')}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Work Email Address"
                  type="email"
                  placeholder="marcus@bistrocentral.com"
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
              </div>

              <div className="space-y-1">
                <div className="relative">
                  <Input
                    label="Account Password"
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

                {/* Password Strength Indicator */}
                {passwordValue && (
                  <div className="pt-1.5 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-400">
                      <span>Password Strength: {strength.label}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden flex">
                      <div
                        className={`h-full transition-all duration-300 ${strength.color}`}
                        style={{ width: `${(strength.score / 4) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <Input
                label="Confirm Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                icon={Lock}
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
              />

              <Button
                type="submit"
                size="lg"
                isLoading={isSubmitting}
                icon={ArrowRight}
                className="w-full mt-2 text-sm font-bold shadow-lg"
              >
                Create Restaurant Account
              </Button>
            </form>

            <div className="pt-4 border-t border-slate-800/80 text-center text-xs text-slate-400">
              Already managing a restaurant?{' '}
              <Link to="/login" className="text-brand-400 font-bold hover:underline">
                Sign In Here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
