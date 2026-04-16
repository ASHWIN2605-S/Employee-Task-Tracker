import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, Settings, HelpCircle, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';

const DashboardHeader = () => {
  const navigate = useNavigate();
  // Using the requested system clock initialization
  const [currentDate, setCurrentDate] = useState(new Date("2026-03-25T08:17:43+05:30"));
  const [isPayrollMode, setIsPayrollMode] = useState(false);

  useEffect(() => {
    setCurrentDate(new Date());
  }, []);

  const handlePrevMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const getFormatRange = (date) => {
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return `${startStr} - ${endStr}`;
  };

  const dateRangeStr = getFormatRange(currentDate);

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      {/* Top Header Container */}
      <div className="bg-white rounded-3xl px-6 py-4 flex items-center justify-between shadow-sm border border-slate-100">
        
        {/* Left: Search */}
        <div className="flex-1 max-w-sm">
          <div className="flex items-center bg-slate-50 border border-slate-100/50 rounded-2xl px-4 py-2.5 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100/50 transition-all duration-300">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search team member..." 
              className="bg-transparent border-none outline-none text-sm font-bold ml-3 w-full text-slate-600 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Center: Date Selector */}
        <div className="flex-1 flex flex-col items-center justify-center -mt-1">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">
            Pay Period
          </span>
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrevMonth}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all active:scale-95"
            >
              <ChevronLeft size={16} strokeWidth={3} />
            </button>
            <span className="text-sm font-black text-slate-800 tracking-tight min-w-[140px] text-center px-2">
              {dateRangeStr}
            </span>
            <button 
              onClick={handleNextMonth}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all active:scale-95"
            >
              <ChevronRight size={16} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex-1 flex items-center justify-end gap-4">
          {/* Payroll Mode Toggle */}
          <div className="flex items-center gap-3 mr-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Payroll Mode</span>
            <button 
              onClick={() => setIsPayrollMode(!isPayrollMode)}
              className={cn(
                "w-12 h-6 rounded-full relative transition-colors duration-300 shadow-inner",
                isPayrollMode ? "bg-emerald-500" : "bg-slate-200"
              )}
            >
              <div className={cn(
                "w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-300 shadow-sm",
                isPayrollMode ? "left-7" : "left-1"
              )} />
            </button>
          </div>

          <div className="w-px h-8 bg-slate-100 mx-2"></div>

          <button 
            onClick={() => navigate('/systems')}
            className="w-10 h-10 rounded-2xl flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all shadow-sm active:scale-95"
          >
            <Settings size={18} />
          </button>
          
          <button className="w-10 h-10 rounded-2xl flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all shadow-sm active:scale-95">
            <HelpCircle size={18} />
          </button>
          
          <div className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-white shadow-sm ring-2 ring-slate-50 opacity-90 hover:opacity-100 transition-opacity ml-2">
            <img src="https://i.pravatar.cc/150?u=admin" alt="User Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Sub-header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-2 pt-2">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
          Logged Time <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-xl text-lg">{dateRangeStr}</span>
        </h2>
        <button className="bg-[#0f172a] text-white font-black text-[10px] uppercase tracking-[0.2em] px-8 py-3.5 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200/50 active:scale-95 flex items-center gap-2">
          Download CSV
        </button>
      </div>

    </div>
  );
};

export default DashboardHeader;
