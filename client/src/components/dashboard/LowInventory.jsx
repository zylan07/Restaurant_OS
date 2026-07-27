import React from 'react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { Package, ChevronRight, AlertTriangle } from 'lucide-react';
import Button from '../ui/Button';

const LowInventory = ({ inventory = [] }) => {
  // Filter low stock items (quantity <= minimumStock)
  const lowStockItems = inventory.filter(
    (item) => (item.quantity || 0) <= (item.minimumStock || item.minStock || 10)
  ).slice(0, 5);

  return (
    <Card
      title="Low Stock Inventory Alerts"
      subtitle="Ingredients requiring immediate supplier reorder"
      headerAction={
        <a href="/inventory" className="text-xs text-brand-400 hover:underline flex items-center gap-1 font-semibold">
          Manage Inventory <ChevronRight className="w-3.5 h-3.5" />
        </a>
      }
    >
      {lowStockItems.length === 0 ? (
        <EmptyState title="All stock levels optimal" description="No inventory items are currently below minimum thresholds." icon={Package} />
      ) : (
        <div className="space-y-3">
          {lowStockItems.map((item) => (
            <div
              key={item._id || item.id}
              className="p-3 bg-rose-950/20 border border-rose-900/40 rounded-lg flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-rose-900/30 border border-rose-800/50 flex items-center justify-center text-rose-400">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{item.ingredientName || item.name}</h4>
                  <p className="text-[11px] text-rose-300/80">
                    Remaining: <span className="font-bold">{item.quantity} {item.unit || 'units'}</span> (Min: {item.minimumStock || 10})
                  </p>
                </div>
              </div>

              <a href="/inventory">
                <Button variant="danger" size="sm">Reorder</Button>
              </a>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default LowInventory;
