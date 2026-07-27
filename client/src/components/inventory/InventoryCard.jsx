import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const InventoryCard = ({ item, onEdit, onDelete }) => {
  const isLowStock = (item.quantity || 0) <= (item.minimumStock || item.minStock || 10);

  return (
    <Card className="hover:border-slate-700 transition-colors flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-100">{item.ingredientName || item.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{item.category || 'General Ingredient'}</p>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[10px] font-semibold flex items-center gap-1 ${
              isLowStock
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            }`}
          >
            {isLowStock ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
            {isLowStock ? 'Low Stock' : 'Optimal'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4 p-3 bg-slate-950/60 rounded-lg border border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block text-[10px]">Current Quantity</span>
            <span className="font-bold text-slate-200">
              {item.quantity || 0} {item.unit || 'units'}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">Reorder Threshold</span>
            <span className="font-bold text-slate-200">
              {item.minimumStock || item.minStock || 10} {item.unit || 'units'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
        <Button variant="ghost" size="sm" onClick={() => onEdit(item)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(item)}>
          Delete
        </Button>
      </div>
    </Card>
  );
};

export default InventoryCard;
