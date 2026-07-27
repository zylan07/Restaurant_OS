import React from 'react';
import { Utensils, Edit, Trash2 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/currencyFormatter';

const MenuItemCard = ({ item, onEdit, onDelete }) => {
  return (
    <Card className="hover:border-slate-700 transition-colors flex flex-col justify-between overflow-hidden">
      <div>
        {/* Dish Thumbnail */}
        <div className="relative h-40 -mx-6 -mt-6 mb-4 bg-slate-900 overflow-hidden border-b border-slate-800">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-700">
              <Utensils className="w-10 h-10" />
            </div>
          )}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-emerald-400 text-xs font-black">
            {formatCurrency(item.price)}
          </div>
        </div>

        <h3 className="text-base font-bold text-slate-100">{item.name}</h3>
        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{item.description || 'No dish description provided.'}</p>

        {/* Category Badge */}
        <div className="mt-3 flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-[10px] font-semibold">
            {item.category?.name || item.categoryName || 'General Category'}
          </span>
          <span className={`text-[10px] font-semibold ${item.isAvailable ? 'text-emerald-400' : 'text-rose-400'}`}>
            {item.isAvailable ? 'Available' : 'Out of Stock'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-2 pt-4 mt-4 border-t border-slate-800">
        <Button variant="ghost" size="sm" icon={Edit} onClick={() => onEdit(item)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" icon={Trash2} onClick={() => onDelete(item)}>
          Delete
        </Button>
      </div>
    </Card>
  );
};

export default MenuItemCard;
