import React from 'react';
import { Clock, Utensils, CheckCircle, PackageCheck, CheckCheck, XCircle } from 'lucide-react';

const getBadgeConfig = (status) => {
  switch (status) {
    case 'Pending':
      return { color: 'bg-amber-500/10 text-amber-400 border-amber-500/20', icon: Clock };
    case 'Preparing':
      return { color: 'bg-blue-500/10 text-blue-400 border-blue-500/20', icon: Utensils };
    case 'Ready':
      return { color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', icon: CheckCircle };
    case 'Served':
      return { color: 'bg-purple-500/10 text-purple-400 border-purple-500/20', icon: PackageCheck };
    case 'Paid':
      return { color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', icon: CheckCheck };
    case 'Cancelled':
      return { color: 'bg-rose-500/10 text-rose-400 border-rose-500/20', icon: XCircle };
    default:
      return { color: 'bg-slate-800 text-slate-400 border-slate-700', icon: Clock };
  }
};

const OrderStatusBadge = ({ status = 'Pending', className = '' }) => {
  const config = getBadgeConfig(status);
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${config.color} ${className}`}>
      <Icon className="w-3 h-3" />
      <span>{status}</span>
    </span>
  );
};

export default OrderStatusBadge;
