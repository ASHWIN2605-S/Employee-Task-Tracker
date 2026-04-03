import React from 'react';
import { cn } from '../../lib/utils';

const Input = React.forwardRef(({ label, error, className, icon: Icon, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-slate-300 text-sm font-medium mb-1">{label}</label>}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 text-slate-400">
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 transition-all py-2 px-3 focus:outline-none disabled:opacity-50 disabled:bg-slate-800",
            Icon && "pl-10",
            error && "border-red-500 focus:ring-red-500/20",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
