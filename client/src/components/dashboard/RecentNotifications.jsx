import React from 'react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { Bell, Info, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { formatRelativeTime } from '../../utils/dateFormatter';

const getNotificationIcon = (type) => {
  switch (type) {
    case 'warning': return <AlertCircle className="w-4 h-4 text-amber-400" />;
    case 'success': return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    case 'error': return <AlertCircle className="w-4 h-4 text-rose-400" />;
    default: return <Info className="w-4 h-4 text-blue-400" />;
  }
};

const RecentNotifications = ({ notifications = [] }) => {
  const displayNotifications = notifications.slice(0, 5);

  return (
    <Card
      title="Live System Notifications"
      subtitle="Real-time alerts and operational events"
      headerAction={
        <a href="/notifications" className="text-xs text-brand-400 hover:underline flex items-center gap-1 font-semibold">
          View All <ChevronRight className="w-3.5 h-3.5" />
        </a>
      }
    >
      {displayNotifications.length === 0 ? (
        <EmptyState title="No unread notifications" description="System notifications will trigger here in real-time." icon={Bell} />
      ) : (
        <div className="space-y-2.5">
          {displayNotifications.map((notif) => (
            <div
              key={notif._id || notif.id}
              className={`p-3 rounded-lg border flex items-start space-x-3 transition-colors ${
                notif.isRead
                  ? 'bg-slate-900/40 border-slate-800/60 opacity-75'
                  : 'bg-slate-900/80 border-slate-700/80 shadow-sm'
              }`}
            >
              <div className="mt-0.5 shrink-0">{getNotificationIcon(notif.type)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">{notif.title || 'System Notification'}</p>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{notif.message}</p>
                <span className="text-[10px] text-slate-500 mt-1 block">{formatRelativeTime(notif.createdAt || new Date())}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentNotifications;
