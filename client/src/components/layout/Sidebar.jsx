import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  UtensilsCrossed,
  Table,
  Package,
  ShoppingCart,
  Calendar,
  FileText,
  Bell,
  Sparkles,
  User,
  Building,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Utensils,
  FolderTree,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../constants/index.js';

// Role-based Navigation Configuration
const getNavigationForRole = (role) => {
  switch (role) {
    case ROLES.CUSTOMER:
      return [
        { label: 'Home', path: '/', icon: Utensils },
        { label: 'Menu', path: '/menu', icon: UtensilsCrossed },
        { label: 'Reservations', path: '/reservations', icon: Calendar },
        { label: 'AI Assistant', path: '/ai', icon: Sparkles },
        { label: 'Profile', path: '/profile', icon: User },
      ];

    case ROLES.WAITER:
      return [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Orders', path: '/orders', icon: ShoppingCart },
        { label: 'Tables', path: '/tables', icon: Table },
        { label: 'Reservations', path: '/reservations', icon: Calendar },
        { label: 'Notifications', path: '/notifications', icon: Bell },
      ];

    case ROLES.KITCHEN_STAFF:
      return [
        { label: 'Kitchen Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Orders', path: '/orders', icon: ShoppingCart },
        { label: 'Inventory', path: '/inventory', icon: Package },
        { label: 'Notifications', path: '/notifications', icon: Bell },
      ];

    case ROLES.SUPER_ADMIN:
      return [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Restaurants', path: '/restaurants', icon: Building },
        { label: 'Users', path: '/users', icon: Users },
        { label: 'Analytics', path: '/analytics', icon: BarChart3 },
        { label: 'AI Intelligence', path: '/ai', icon: Sparkles },
        { label: 'Settings', path: '/settings', icon: Settings },
      ];

    case ROLES.RESTAURANT_ADMIN:
    default:
      return [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Venue Profile', path: '/restaurant/profile', icon: Building },
        { label: 'Venue Settings', path: '/restaurant/settings', icon: Settings },
        { label: 'Tables', path: '/tables', icon: Table },
        { label: 'Menu Categories', path: '/menu-categories', icon: FolderTree },
        { label: 'Menu Catalogue', path: '/menu', icon: UtensilsCrossed },
        { label: 'Inventory', path: '/inventory', icon: Package },
        { label: 'Orders', path: '/orders', icon: ShoppingCart },
        { label: 'Billing', path: '/billing', icon: FileText },
        { label: 'Reservations', path: '/reservations', icon: Calendar },
        { label: 'AI Intelligence', path: '/ai', icon: Sparkles },
        { label: 'Notifications', path: '/notifications', icon: Bell },
        { label: 'Profile', path: '/profile', icon: User },
      ];
  }
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navItems = getNavigationForRole(user?.role);

  return (
    <aside className="w-64 bg-slate-900/90 border-r border-slate-800/80 min-h-screen flex flex-col p-4 shadow-xl">
      {/* Brand Header */}
      <div className="flex items-center space-x-3 px-2 py-3 mb-4 border-b border-slate-800/80">
        <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
          <Utensils className="w-5 h-5" />
        </div>
        <div>
          <span className="text-base font-bold text-slate-100 tracking-tight">
            Restaurant<span className="text-brand-400">OS</span>
          </span>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Enterprise SaaS</p>
        </div>
      </div>

      <div className="mb-3 px-2">
        <h2 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          {user?.role || 'Staff'} Control
        </h2>
      </div>

      {/* Navigation Items */}
      <nav className="space-y-1 flex-1 overflow-y-auto pr-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-500/15 text-brand-400 border border-brand-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Footer & Logout */}
      <div className="mt-auto pt-4 border-t border-slate-800/80 px-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 truncate">
            <div className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center text-xs font-bold shrink-0">
              {user?.name?.[0] || 'U'}
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-slate-200 truncate">{user?.name || 'Staff User'}</p>
              <p className="text-[10px] text-slate-400 truncate">{user?.role || 'User'}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            title="Sign Out"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
