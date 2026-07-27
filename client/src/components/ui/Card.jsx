import React from 'react';

const Card = ({ children, title, subtitle, className = '', headerAction, footer }) => {
  return (
    <div className={`glass-panel rounded-xl overflow-hidden shadow-lg border border-slate-800/80 ${className}`}>
      {(title || headerAction) && (
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            {title && <h3 className="text-base font-semibold text-slate-100">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
      {footer && <div className="px-6 py-3 bg-slate-900/50 border-t border-slate-800">{footer}</div>}
    </div>
  );
};

export default Card;
