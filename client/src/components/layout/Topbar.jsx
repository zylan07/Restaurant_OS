import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useNotifications from '../../hooks/useNotifications';
import { Menu, Bell, User, LogOut, Shield } from 'lucide-react';
import Button from '../ui/Button';

const Topbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const { notifications, markAsRead } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-md">
      {/* Left: Mobile Toggle & Breadcrumb Title */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:block">
          <span className="text-xs font-semibold text-slate-400">Venue Workspace /</span>
          <h2 className="text-sm font-bold text-slate-100">{user?.restaurant?.name || 'RestaurantOS Venue'}</h2>
        </div>
      </div>

      {/* Right: Notifications Dropdown & Profile Quick Menu */}
      <div className="flex items-center space-x-3">
        {/* Notification Bell Icon */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse" />
            )}
          </button>

          {/* Quick Notification Overlay Menu */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 p-3 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-200">Alerts & System Events</span>
                <span className="text-[10px] font-semibold text-brand-400">{unreadCount} Unread</span>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-1.5 py-1">
                {notifications.length > 0 ? (
                  notifications.slice(0, 5).map((n) => (
                    <div
                      key={n._id}
                      onClick={() => markAsRead(n._id)}
                      className={`p-2 rounded-lg text-xs cursor-pointer border ${
                        n.isRead ? 'bg-slate-950/40 border-slate-800 text-slate-400' : 'bg-slate-800/80 border-brand-500/30 text-slate-200'
                      }`}
                    >
                      <p className="font-semibold text-slate-200">{n.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 text-center py-4">No recent notification alerts.</p>
                )}
              </div>

              <Link
                to="/notifications"
                onClick={() => setShowNotifications(false)}
                className="block text-center text-xs font-bold text-brand-400 hover:underline pt-2 border-t border-slate-800"
              >
                View Notification Center →
              </Link>
            </div>
          )}
        </div>

        {/* User Role Badge & Profile Link */}
        <div className="flex items-center space-x-2 pl-3 border-l border-slate-800">
          <Link to="/profile" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 border border-brand-500/40 text-brand-400 font-bold flex items-center justify-center text-xs group-hover:scale-105 transition-transform">
              {user?.name?.[0] || <User className="w-4 h-4" />}
            </div>
            <div className="hidden md:block text-left">
              <span className="block text-xs font-bold text-slate-200 group-hover:text-brand-400 transition-colors">
                {user?.name || 'Staff User'}
              </span>
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <Shield className="w-3 h-3 text-brand-400" /> {user?.role || 'User'}
              </span>
            </div>
          </Link>

          <Button variant="ghost" size="sm" icon={LogOut} onClick={handleLogout} className="text-slate-400 hover:text-rose-400" />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
