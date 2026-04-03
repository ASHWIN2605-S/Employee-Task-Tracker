import React from 'react';
import { cn } from '../../lib/utils';

const Card = ({ children, title, subtitle, className, footer, ...props }) => {
  return (
    <div 
      className={cn(
        'bg-slate-800 border border-slate-700/50 rounded-xl shadow-lg overflow-hidden transition-all duration-300',
        props.onClick ? 'cursor-pointer' : '',
        className
      )}
      {...props}
    >
      {(title || subtitle) && (
        <div className="px-5 py-4 border-b border-slate-700/50 bg-slate-800">
          {title && <h3 className="text-lg font-bold text-white tracking-tight leading-tight">{title}</h3>}
          {subtitle && <p className="text-sm border-slate-700 text-slate-400 mt-1 uppercase tracking-wider font-medium">{subtitle}</p>}
        </div>
      )}
      <div className="px-5 py-4">
        {children}
      </div>
      {footer && (
        <div className="px-5 py-3 bg-slate-900/50 border-t border-slate-700/50">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
