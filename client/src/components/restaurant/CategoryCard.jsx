import React from 'react';
import { UtensilsCrossed, Edit, Trash2, Hash } from 'lucide-react';

const CategoryCard = ({ category, onEdit, onDelete }) => {
  return (
    <div className="glass-panel rounded-xl p-5 border border-slate-800/80 hover:border-slate-700/80 transition-all duration-200 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
          <UtensilsCrossed className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-base font-bold text-slate-100">{category.name}</h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-0.5">
              <Hash className="w-2.5 h-2.5" /> Order: {category.displayOrder || 1}
            </span>
          </div>
          {category.description && (
            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{category.description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {onEdit && (
          <button
            onClick={() => onEdit(category)}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            title="Edit Category"
          >
            <Edit className="w-4 h-4" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(category)}
            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            title="Delete Category"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default CategoryCard;
