import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Clock, MessageSquare, Settings, LogOut, Workflow } from 'lucide-react';

const StaffSidebar = () => {
  const navigate = useNavigate();
  const getSafeUser = () => {
    try {
      const stored = localStorage.getItem('currentUser');
      if (!stored || stored === "undefined") return {};
      return JSON.parse(stored);
    } catch { return {}; }
  };
  const currentUser = getSafeUser();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 h-screen flex flex-col p-4 flex-shrink-0">
      {/* Branding Area */}
      <div className="flex items-center gap-3 mb-10 px-2 mt-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <Workflow size={18} />
        </div>
        <div>
          <h2 className="text-white font-bold tracking-tight text-sm">TaskTracker</h2>
          <p className="text-blue-400 text-[10px] font-bold uppercase tracking-wider">Employee Portal</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        <button className="w-full flex items-center gap-3 bg-blue-600/10 text-blue-500 border-r-2 border-blue-500 rounded-lg p-3 transition-all font-medium text-sm">
          <ClipboardList size={18} />
          My Task Board
        </button>
        <button className="w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg p-3 transition-all text-sm">
          <Clock size={18} />
          Timesheets & Hours
        </button>
        <button className="w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg p-3 transition-all text-sm">
          <MessageSquare size={18} />
          Team Messages
        </button>
        <button className="w-full flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg p-3 transition-all text-sm">
          <Settings size={18} />
          My Profile / Settings
        </button>
      </nav>

      {/* Footer Area */}
      <div className="pt-4 border-t border-slate-800 mt-auto">
        <div className="flex items-center gap-3 mb-6 px-1">
          <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-blue-400 font-black text-sm border border-slate-700 shadow-inner">
            {(currentUser?.fullName || currentUser?.name || 'S').charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-black text-white truncate">{currentUser?.fullName || currentUser?.name || 'Staff Member'}</p>
            <p className="text-[10px] font-bold text-slate-500 truncate tracking-tight">{currentUser?.email || 'staff@taskflow.dev'}</p>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg p-3 transition-all text-sm font-medium"
        >
          <LogOut size={18} />
          Log Out
        </button>
      </div>
    </div>
  );
};

export default StaffSidebar;
