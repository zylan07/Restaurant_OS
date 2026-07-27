import React from 'react';
import OrderStatusBadge from './OrderStatusBadge';
import { formatCurrency } from '../../utils/currencyFormatter';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { Eye, Edit, Trash2 } from 'lucide-react';

const OrderTable = ({ orders = [], onViewDetails, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
            <th className="pb-3 px-3">Order ID</th>
            <th className="pb-3 px-3">Table / Type</th>
            <th className="pb-3 px-3">Customer</th>
            <th className="pb-3 px-3">Items</th>
            <th className="pb-3 px-3">Total</th>
            <th className="pb-3 px-3">Status</th>
            <th className="pb-3 px-3">Time</th>
            <th className="pb-3 px-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {orders.map((order) => (
            <tr key={order._id || order.id} className="hover:bg-slate-900/40 transition-colors">
              <td className="py-3 px-3 font-mono font-medium text-slate-200">#{order._id?.slice(-6) || '10294'}</td>
              <td className="py-3 px-3 text-slate-300">{order.tableNumber ? `Table ${order.tableNumber}` : order.orderType || 'Dine-In'}</td>
              <td className="py-3 px-3 text-slate-300 font-medium">{order.customerName || 'Guest'}</td>
              <td className="py-3 px-3 text-slate-400">{order.items?.length || 1} items</td>
              <td className="py-3 px-3 font-bold text-slate-100">{formatCurrency(order.totalAmount || order.total || 0)}</td>
              <td className="py-3 px-3">
                <OrderStatusBadge status={order.status} />
              </td>
              <td className="py-3 px-3 text-slate-500">{formatRelativeTime(order.createdAt || new Date())}</td>
              <td className="py-3 px-3 text-right space-x-1">
                {onViewDetails && (
                  <button
                    onClick={() => onViewDetails(order)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
                    title="View Order Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                )}
                {onEdit && (
                  <button
                    onClick={() => onEdit(order)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-brand-400 hover:bg-slate-800 transition-colors"
                    title="Edit Order"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(order)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete Order"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
