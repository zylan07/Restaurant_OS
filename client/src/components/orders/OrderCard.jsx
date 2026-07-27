import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/currencyFormatter';
import { formatTime } from '../../utils/dateFormatter';
import { Clock, CheckCircle, Utensils } from 'lucide-react';

const OrderCard = ({ order, onViewDetails }) => {
  const isPending = order.status === 'Pending';
  const isPreparing = order.status === 'Preparing';

  return (
    <Card className="hover:border-slate-700 transition-colors flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Utensils className="w-4 h-4 text-brand-400" /> Order #{order._id?.slice(-6) || '8092'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Table: {order.table?.tableNumber || order.tableNumber || 'Takeaway'} • {formatTime(order.createdAt || new Date())}
            </p>
          </div>

          <span
            className={`px-2.5 py-0.5 rounded-full border text-[10px] font-semibold flex items-center gap-1 ${
              isPending
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                : isPreparing
                ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            }`}
          >
            {isPending ? <Clock className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
            {order.status || 'Pending'}
          </span>
        </div>

        {/* Item List Summary */}
        <div className="mt-3 space-y-1 text-xs text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
          {Array.isArray(order.orderedItems) && order.orderedItems.length > 0 ? (
            order.orderedItems.slice(0, 3).map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="truncate">{item.name}</span>
                <span className="font-semibold text-slate-400">x{item.quantity}</span>
              </div>
            ))
          ) : (
            <p className="text-slate-500 text-[11px]">No item snapshot recorded.</p>
          )}
          {order.orderedItems?.length > 3 && (
            <p className="text-[10px] text-brand-400 pt-1">+ {order.orderedItems.length - 3} more items</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-800">
        <span className="text-sm font-black text-emerald-400">{formatCurrency(order.totalAmount || 0)}</span>
        <Button variant="ghost" size="sm" onClick={() => onViewDetails(order)}>
          View Receipt Details
        </Button>
      </div>
    </Card>
  );
};

export default OrderCard;
