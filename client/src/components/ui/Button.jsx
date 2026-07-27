import React from 'react';
import LoadingSpinner from '../loaders/LoadingSpinner';

const variants = {
  primary: 'bg-brand-500 hover:bg-brand-600 text-white shadow-glow focus:ring-brand-500',
  secondary: 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 focus:ring-slate-600',
  outline: 'border border-brand-500/50 text-brand-400 hover:bg-brand-500/10 focus:ring-brand-500',
  danger: 'bg-rose-600 hover:bg-rose-700 text-white focus:ring-rose-500',
  ghost: 'hover:bg-slate-800 text-slate-300 hover:text-white focus:ring-slate-600',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  icon: Icon,
  onClick,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <LoadingSpinner size="sm" className="mr-2" />
      ) : Icon ? (
        <Icon className="w-4 h-4 mr-2" />
      ) : null}
      {children}
    </button>
  );
};

export default Button;
