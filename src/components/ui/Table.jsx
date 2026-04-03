import React from 'react';
import { cn } from '../../lib/utils';

const Table = ({ headers, data, renderRow, className }) => {
  return (
    <div className={cn('w-full overflow-hidden rounded-xl bg-white dark:bg-slate-800 shadow-md border border-transparent dark:border-slate-700', className)}>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
              {headers.map((header, idx) => (
                <th key={idx} className="px-5 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="">
            {data.map((item, idx) => (
              <tr key={idx} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-800/80 transition-colors group">
                {renderRow(item)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
