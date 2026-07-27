import React, { useState } from 'react';
import useNotifications from '../../hooks/useNotifications';
import SearchBar from '../../components/restaurant/SearchBar';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { Bell, CheckCheck, Trash2, AlertCircle, Info, CheckCircle2, Filter } from 'lucide-react';

const getNotificationIcon = (type) => {
  switch (type) {
    case 'warning': return <AlertCircle className="w-5 h-5 text-amber-400" />;
    case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    case 'error': return <AlertCircle className="w-5 h-5 text-rose-400" />;
    default: return <Info className="w-5 h-5 text-blue-400" />;
  }
};

const Notifications = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState('All'); // 'All', 'Unread', 'Read'

  const {
    notifications,
    isLoading,
    isError,
    refetch,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotifications();

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = notifications.filter((n) => {
    const matchesSearch =
      n.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.message?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterState === 'All' ||
      (filterState === 'Unread' && !n.isRead) ||
      (filterState === 'Read' && n.isRead);
    return matchesSearch && matchesFilter;
  });

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to Load Notifications"
        description="Could not sync in-app notifications."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Bell className="w-6 h-6 text-brand-400" /> Notifications Center
          </h1>
          <p className="text-xs text-slate-400 mt-1">Real-time system events, low stock alerts, and kitchen updates</p>
        </div>

        {unreadCount > 0 && (
          <Button icon={CheckCheck} onClick={markAllAsRead}>
            Mark All as Read ({unreadCount})
          </Button>
        )}
      </div>

      {/* Toolbar & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-900/60 border border-slate-800 rounded-xl backdrop-blur-md">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search notification content..." />

        <div className="flex items-center space-x-2">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          {['All', 'Unread', 'Read'].map((state) => (
            <button
              key={state}
              onClick={() => setFilterState(state)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                filterState === state
                  ? 'bg-brand-500 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List Feed */}
      {filteredNotifications.length === 0 ? (
        <EmptyState
          title="No notifications yet."
          description="Real-time alerts will appear here as orders and stock updates trigger."
          icon={Bell}
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notif) => (
            <div
              key={notif._id || notif.id}
              className={`p-4 rounded-xl border flex items-start justify-between gap-4 transition-all duration-150 ${
                notif.isRead
                  ? 'bg-slate-900/40 border-slate-800/60 opacity-80'
                  : 'bg-slate-900 border-slate-700/80 shadow-md'
              }`}
            >
              <div className="flex items-start space-x-3.5 flex-1">
                <div className="mt-0.5 shrink-0">{getNotificationIcon(notif.type)}</div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-bold text-slate-100">{notif.title || 'System Notification'}</h3>
                    {!notif.isRead && (
                      <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                    )}
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{notif.message}</p>
                  <span className="text-[10px] text-slate-500 mt-1.5 block">
                    {formatRelativeTime(notif.createdAt || new Date())}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {!notif.isRead && (
                  <button
                    onClick={() => markAsRead(notif._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-brand-400 hover:bg-slate-800 text-xs font-semibold"
                    title="Mark as read"
                  >
                    Read
                  </button>
                )}
                <button
                  onClick={() => deleteNotification(notif._id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Delete notification"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )              }
    </div>
  );
};

export default Notifications;
