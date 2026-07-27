import React from 'react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { formatCurrency } from '../../utils/currencyFormatter';
import { formatRelativeTime } from '../../utils/dateFormatter';

const getStatusBadge = (status) => {
  switch (status) {
    case 'Pending': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case 'Preparing': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case 'Ready': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case 'Served': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    case 'Paid': return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    default: return 'bg-slate-800 text-slate-400 border-slate-700';
  }
};

const RecentOrders = ({ orders = [] }) => {
  const displayOrders = orders.slice(0, 5);

  return (
    <Card
      title="Recent Orders"
      subtitle="Live active orders from tables & online POS"
      headerAction={
        <a href="/orders" className="text-xs text-brand-400 hover:underline flex items-center gap-1 font-semibold">
          View All <ChevronRight className="w-3.5 h-3.5" />
        </a>
      }
    >
      {displayOrders.length === 0 ? (
        <EmptyState title="No recent orders" description="New incoming orders will appear here automatically." icon={ShoppingBag} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Table / Type</th>
                <th className="pb-3">Items</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {displayOrders.map((order) => (
                <tr key={order._id || order.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3 font-mono font-medium text-slate-200">#{order._id?.slice(-6) || '10294'}</td>
                  <td className="py-3 text-slate-300">{order.tableNumber ? `Table ${order.tableNumber}` : 'Dine-In'}</td>
                  <td className="py-3 text-slate-400">{order.items?.length || 2} items</td>
                  <td className="py-3 font-bold text-slate-100">{formatCurrency(order.totalAmount || order.total || 34.5)}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(order.status || 'Pending')}`}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 text-right text-slate-500">{formatRelativeTime(order.createdAt || new Date())}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default RecentOrders;
