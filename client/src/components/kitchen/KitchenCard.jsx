import React, { useState, useEffect } from 'react';
import { Clock, Check, Utensils, AlertCircle } from 'lucide-react';
import Button from '../ui/Button';

const KitchenCard = ({ order, onStatusBump }) => {
  const [elapsedMinutes, setElapsedMinutes] = useState(0);

  useEffect(() => {
    const createdTime = new Date(order.createdAt || new Date()).getTime();
    const updateTimer = () => {
      const diffMins = Math.floor((Date.now() - createdTime) / 60000);
      setElapsedMinutes(diffMins);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 10000);
    return () => clearInterval(interval);
  }, [order.createdAt]);

  const isUrgent = elapsedMinutes >= 15;

  return (
    <div
      className={`rounded-2xl p-5 border flex flex-col justify-between space-y-4 shadow-xl transition-all duration-200 ${
        isUrgent
          ? 'bg-rose-950/20 border-rose-800/80 shadow-rose-950/40'
          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
      }`}
    >
      {/* Ticket Header */}
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-black text-slate-100">
              {order.tableNumber ? `Table ${order.tableNumber}` : 'Takeout'}
            </h3>
            <span className="text-xs font-mono text-slate-400">Order #{order._id?.slice(-6)}</span>
          </div>

          <div
            className={`px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1.5 ${
              isUrgent
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse'
                : 'bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{elapsedMinutes} min</span>
          </div>
        </div>

        {/* Customer Notes */}
        {order.notes && (
          <div className="mt-3 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span className="font-semibold">{order.notes}</span>
          </div>
        )}

        {/* Items List */}
        <div className="mt-4 space-y-3 divide-y divide-slate-800/80">
          {(order.items || []).map((item, idx) => (
            <div key={idx} className="pt-2.5 first:pt-0 flex items-start justify-between">
              <div>
                <span className="text-sm font-black text-brand-400 mr-2">{item.quantity}x</span>
                <span className="text-sm font-bold text-slate-100">{item.menuItem?.name || item.name || 'Dish'}</span>
                {item.specialInstructions && (
                  <p className="text-xs text-rose-400 font-semibold mt-0.5 pl-6">
                    ⚠️ {item.specialInstructions}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
        {order.status === 'Pending' && (
          <Button
            size="lg"
            variant="warning"
            icon={Utensils}
            className="w-full text-sm font-bold"
            onClick={() => onStatusBump(order._id, 'Preparing')}
          >
            Start Preparing
          </Button>
        )}

        {order.status === 'Preparing' && (
          <Button
            size="lg"
            variant="success"
            icon={Check}
            className="w-full text-sm font-bold"
            onClick={() => onStatusBump(order._id, 'Ready')}
          >
            Mark Ready
          </Button>
        )}

        {order.status === 'Ready' && (
          <Button
            size="lg"
            variant="primary"
            icon={Check}
            className="w-full text-sm font-bold"
            onClick={() => onStatusBump(order._id, 'Served')}
          >
            Mark Served
          </Button>
        )}
      </div>
    </div>
  );
};

export default KitchenCard;
