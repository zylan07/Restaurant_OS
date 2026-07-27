import React from 'react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { Activity, ShoppingCart, Calendar, FileText, Package } from 'lucide-react';
import { formatRelativeTime } from '../../utils/dateFormatter';

const getActivityIcon = (type) => {
  switch (type) {
    case 'order': return <ShoppingCart className="w-3.5 h-3.5 text-emerald-400" />;
    case 'reservation': return <Calendar className="w-3.5 h-3.5 text-blue-400" />;
    case 'bill': return <FileText className="w-3.5 h-3.5 text-purple-400" />;
    case 'inventory': return <Package className="w-3.5 h-3.5 text-rose-400" />;
    default: return <Activity className="w-3.5 h-3.5 text-brand-400" />;
  }
};

const ActivityTimeline = ({ events = [] }) => {
  const displayEvents = events.slice(0, 6);

  return (
    <Card title="Live Activity Feed" subtitle="Real-time timeline of restaurant events">
      {displayEvents.length === 0 ? (
        <EmptyState title="No recent activity" description="Live system events will record here." icon={Activity} />
      ) : (
        <div className="relative border-l border-slate-800 ml-3 space-y-4 py-1">
          {displayEvents.map((evt, idx) => (
            <div key={idx} className="relative pl-5 group">
              <div className="absolute -left-[11px] top-0.5 w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                {getActivityIcon(evt.type)}
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-200">{evt.title}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{evt.description}</p>
                <span className="text-[10px] text-slate-500 mt-1 block">{formatRelativeTime(evt.timestamp || new Date())}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default ActivityTimeline;
