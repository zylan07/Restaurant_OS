import React from 'react';
import KitchenCard from './KitchenCard';
import { Clock, Utensils, CheckCircle } from 'lucide-react';

const KitchenQueue = ({ orders = [], onStatusBump }) => {
  const pendingOrders = orders.filter((o) => o.status === 'Pending');
  const preparingOrders = orders.filter((o) => o.status === 'Preparing');
  const readyOrders = orders.filter((o) => o.status === 'Ready');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 1. Pending Column */}
      <div className="space-y-4">
        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-2 text-amber-400 font-extrabold text-sm">
            <Clock className="w-4 h-4" />
            <span>Pending Tickets ({pendingOrders.length})</span>
          </div>
        </div>

        <div className="space-y-4">
          {pendingOrders.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-8">No pending tickets</p>
          ) : (
            pendingOrders.map((ord) => (
              <KitchenCard key={ord._id} order={ord} onStatusBump={onStatusBump} />
            ))
          )}
        </div>
      </div>

      {/* 2. Preparing Column */}
      <div className="space-y-4">
        <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-2 text-blue-400 font-extrabold text-sm">
            <Utensils className="w-4 h-4" />
            <span>Cooking / Preparing ({preparingOrders.length})</span>
          </div>
        </div>

        <div className="space-y-4">
          {preparingOrders.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-8">No orders in preparation</p>
          ) : (
            preparingOrders.map((ord) => (
              <KitchenCard key={ord._id} order={ord} onStatusBump={onStatusBump} />
            ))
          )}
        </div>
      </div>

      {/* 3. Ready Column */}
      <div className="space-y-4">
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-2 text-emerald-400 font-extrabold text-sm">
            <CheckCircle className="w-4 h-4" />
            <span>Ready for Pickup / Waiter ({readyOrders.length})</span>
          </div>
        </div>

        <div className="space-y-4">
          {readyOrders.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-8">No ready tickets</p>
          ) : (
            readyOrders.map((ord) => (
              <KitchenCard key={ord._id} order={ord} onStatusBump={onStatusBump} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default KitchenQueue;
