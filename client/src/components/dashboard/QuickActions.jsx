import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import {
  PlusCircle,
  CalendarPlus,
  UtensilsCrossed,
  Package,
  FileText,
  Sparkles,
  Building,
  Users,
} from 'lucide-react';
import { ROLES } from '../../constants/index.js';

const getActionsForRole = (role) => {
  switch (role) {
    case ROLES.CUSTOMER:
      return [
        { label: 'Book Table', path: '/reservations', icon: CalendarPlus, color: 'text-blue-400 bg-blue-500/10' },
        { label: 'Browse Menu', path: '/menu', icon: UtensilsCrossed, color: 'text-brand-400 bg-brand-500/10' },
        { label: 'AI Recommender', path: '/ai', icon: Sparkles, color: 'text-amber-400 bg-amber-500/10' },
      ];

    case ROLES.WAITER:
      return [
        { label: 'Create Order', path: '/orders', icon: PlusCircle, color: 'text-emerald-400 bg-emerald-500/10' },
        { label: 'Book Table', path: '/reservations', icon: CalendarPlus, color: 'text-blue-400 bg-blue-500/10' },
        { label: 'Table Layout', path: '/tables', icon: UtensilsCrossed, color: 'text-brand-400 bg-brand-500/10' },
      ];

    case ROLES.KITCHEN_STAFF:
      return [
        { label: 'Kitchen Orders', path: '/orders', icon: PlusCircle, color: 'text-emerald-400 bg-emerald-500/10' },
        { label: 'Check Stock', path: '/inventory', icon: Package, color: 'text-rose-400 bg-rose-500/10' },
      ];

    case ROLES.SUPER_ADMIN:
      return [
        { label: 'Add Restaurant', path: '/restaurants', icon: Building, color: 'text-brand-400 bg-brand-500/10' },
        { label: 'Manage Users', path: '/users', icon: Users, color: 'text-blue-400 bg-blue-500/10' },
        { label: 'AI Platform Health', path: '/ai', icon: Sparkles, color: 'text-amber-400 bg-amber-500/10' },
      ];

    case ROLES.RESTAURANT_ADMIN:
    default:
      return [
        { label: 'Create Order', path: '/orders', icon: PlusCircle, color: 'text-emerald-400 bg-emerald-500/10' },
        { label: 'New Reservation', path: '/reservations', icon: CalendarPlus, color: 'text-blue-400 bg-blue-500/10' },
        { label: 'Manage Menu', path: '/menu', icon: UtensilsCrossed, color: 'text-brand-400 bg-brand-500/10' },
        { label: 'Check Inventory', path: '/inventory', icon: Package, color: 'text-rose-400 bg-rose-500/10' },
        { label: 'Generate Bill', path: '/billing', icon: FileText, color: 'text-purple-400 bg-purple-500/10' },
        { label: 'AI Assistant', path: '/ai', icon: Sparkles, color: 'text-amber-400 bg-amber-500/10' },
      ];
  }
};

const QuickActions = ({ role }) => {
  const actions = getActionsForRole(role);

  return (
    <Card title="Quick Operational Actions" subtitle="Fast-track daily workflows">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {actions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <Link
              key={idx}
              to={action.path}
              className="p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl flex flex-col items-center justify-center text-center hover:border-brand-500/40 hover:bg-slate-900 transition-all duration-200 group"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform ${action.color}`}>
                <Icon className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-semibold text-slate-200 group-hover:text-brand-400 transition-colors">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </Card>
  );
};

export default QuickActions;
