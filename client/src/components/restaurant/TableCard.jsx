import React from 'react';
import { Users, Edit, Trash2 } from 'lucide-react';
import Card from '../ui/Card';

const TableCard = ({ table, onEdit, onDelete }) => {
  const isOccupied = table.status === 'Occupied';
  const isReserved = table.status === 'Reserved';

  return (
    <Card className="hover:border-slate-700 transition-colors flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Table Unit</span>
            <h3 className="text-xl font-black text-slate-100">#{table.tableNumber}</h3>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${
              isOccupied
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                : isReserved
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            }`}
          >
            {table.status || 'Available'}
          </span>
        </div>

        <div className="mt-4 flex items-center space-x-2 text-xs text-slate-400">
          <Users className="w-4 h-4 text-brand-400" />
          <span>Capacity: <strong className="text-slate-200">{table.capacity} Guests</strong></span>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
        <button
          onClick={() => onEdit(table)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          title="Edit Table"
        >
          <Edit className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(table)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
          title="Delete Table"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </Card>
  );
};

export default TableCard;
