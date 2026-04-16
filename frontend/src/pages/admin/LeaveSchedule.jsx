import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Search, ChevronLeft, ChevronRight, Settings, HelpCircle, 
  Grid, CalendarDays, GripVertical, AlertTriangle, User, Calendar
} from 'lucide-react';
import { cn } from '../../lib/utils';

// Helper data
const DUMMY_DAYS = [
  { date: '10', day: 'Wed', fullDate: '2024-01-10' },
  { date: '11', day: 'Thu', fullDate: '2024-01-11' },
  { date: '12', day: 'Fri', fullDate: '2024-01-12' },
  { date: '13', day: 'Sat', fullDate: '2024-01-13' },
  { date: '14', day: 'Sun', fullDate: '2024-01-14' },
  { date: '15', day: 'Mon', fullDate: '2024-01-15' },
  { date: '16', day: 'Tue', fullDate: '2024-01-16' },
];

import { useAppContext } from '../../contexts/AppContext';

const LEAVE_TYPES = {
  "Paid Leave": { color: "bg-emerald-100", border: "border-emerald-200", text: "text-emerald-800", icon: "🌴" },
  "Sick Leave": { color: "bg-orange-100", border: "border-orange-200", text: "text-orange-800", icon: "🤒" },
  "Casual Leave": { color: "bg-purple-100", border: "border-purple-200", text: "text-purple-800", icon: "⛱️" },
  "Emergency Leave": { color: "bg-blue-100", border: "border-blue-200", text: "text-blue-800", icon: "⚠️" },
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

const LeaveSchedule = () => {
  const { staffList, leaveRequests } = useAppContext();
  const [viewMode, setViewMode] = useState('timeline'); // 'timeline' or 'monthly'
  const [currentMonth, setCurrentMonth] = useState('January 2024');
  const [selectedYear, setSelectedYear] = useState(2024);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [teamFilter, setTeamFilter] = useState('All Teams');

  const filteredStaff = useMemo(() => {
    return (staffList || []).filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTeam = teamFilter === 'All Teams' || emp.department === teamFilter;
      return matchesSearch && matchesTeam;
    });
  }, [staffList, searchTerm, teamFilter]);

  // Close calendar popover on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute monthly stats
  const monthlyStats = useMemo(() => {
    let totalAbsences = 0;
    const individualBreakdown = filteredStaff.map(user => {
      let total = 0;
      const typeCount = {};
      const userLeaves = leaveRequests.filter(l => l.employeeId === user.id);
      userLeaves.forEach(leave => {
        total += leave.duration;
        totalAbsences += leave.duration;
        typeCount[leave.type] = (typeCount[leave.type] || 0) + leave.duration;
      });
      
      const breakdownStr = Object.entries(typeCount)
        .map(([type, count]) => `${count} ${type.replace(' Leave', '')}`)
        .join(', ');

      return {
        ...user,
        total,
        breakdownStr: breakdownStr ? `(${breakdownStr})` : '',
        avatar: user.avatarUrl || `https://ui-avatars.com/api/?name=${user.name}&background=random`
      };
    });

    return { totalAbsences, individualBreakdown };
  }, [filteredStaff, leaveRequests]);

  const handleSelectMonth = (month) => {
    setCurrentMonth(`${month} ${selectedYear}`);
    setViewMode('monthly'); // Switch to monthly summary view upon selecting a month
    setIsCalendarOpen(false);
  };

  return (
    <div className="min-h-screen p-4 lg:p-8 font-sans space-y-6 animate-in fade-in duration-500 pb-20">
      {/* 1. Header & Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-700/50 text-slate-200">
        <div className="flex items-center gap-4">
          <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-700 text-slate-400 transition-colors">
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm font-bold text-slate-200 min-w-[120px] text-center">{currentMonth}</span>
          <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-700 text-slate-400 transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-slate-900 p-1 rounded-lg border border-slate-700/50 flex items-center">
            <button 
              onClick={() => setViewMode('timeline')}
              className={cn("px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2", viewMode === 'timeline' ? "bg-slate-700 shadow text-white" : "text-slate-400 hover:text-slate-200")}
            >
              <Grid size={14} /> Timeline
            </button>
            <button 
              onClick={() => setViewMode('monthly')}
              className={cn("px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2", viewMode === 'monthly' ? "bg-slate-700 shadow text-white" : "text-slate-400 hover:text-slate-200")}
            >
              <CalendarDays size={14} /> Monthly Summary
            </button>
          </div>
          <button className="w-10 h-10 rounded-xl border border-slate-700/50 flex items-center justify-center text-slate-400 hover:bg-slate-700 hover:text-slate-200 transition-colors">
            <Settings size={18} />
          </button>
          <div className="w-10 h-10 shadow-sm rounded-xl overflow-hidden border border-slate-700/50 cursor-pointer hover:ring-2 hover:ring-blue-500/50 transition-all shrink-0">
            <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* 2. Page Title & Filter Bar */}
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight mb-6">Leave Calendar</h1>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Left: Search */}
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search employee..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-sm rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-200 placeholder:text-slate-500 font-medium shadow-sm"
            />
          </div>

          {/* Right: Filters & Calendar Popover */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto relative" ref={calendarRef}>
            <select 
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm cursor-pointer min-w-[120px]"
            >
              <option>All Teams</option>
              <option>Human Resources</option>
              <option>Marketing</option>
              <option>Engineering</option>
              <option>Design</option>
              <option>Operations</option>
              <option>Product</option>
              <option>Quality</option>
            </select>
            <select className="bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm cursor-pointer min-w-[140px]">
              <option>All Leave Types</option>
              <option>Paid Leave</option>
              <option>Sick Leave</option>
              <option>Casual Leave</option>
            </select>
            
            {/* New Calendar Trigger Button */}
            <button 
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              className={cn(
                "bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-bold rounded-xl px-4 py-2.5 flex items-center gap-2 transition-all shadow-sm",
                isCalendarOpen ? "ring-2 ring-blue-500 bg-slate-700" : ""
              )}
            >
              <Calendar size={16} className="text-blue-500" /> Calendar
            </button>

            {/* Interactive Calendar Popover */}
            {isCalendarOpen && (
              <div className="absolute right-0 top-14 mt-1 bg-slate-800 border border-slate-700/50 rounded-2xl shadow-xl p-4 z-50 w-[240px] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="border-b border-slate-700/50 pb-2 mb-3 flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">Select Month</span>
                  <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-700/50">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedYear(prev => prev - 1); }} className="text-slate-400 hover:text-white"><ChevronLeft size={12} /></button>
                    <span className="text-xs font-bold text-slate-200">{selectedYear}</span>
                    <button onClick={(e) => { e.stopPropagation(); setSelectedYear(prev => prev + 1); }} className="text-slate-400 hover:text-white"><ChevronRight size={12} /></button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {MONTHS.map((month, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectMonth(month)}
                      className={cn(
                        "p-2 text-xs font-bold rounded-xl transition-all text-center",
                        currentMonth.startsWith(month) 
                          ? "bg-blue-600 text-white shadow-md shadow-blue-900/50" 
                          : "text-slate-400 hover:bg-slate-700 hover:text-white"
                      )}
                    >
                      {month.substring(0, 3)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Main Content Area */}
      <div className="bg-slate-800 border border-slate-700/50 rounded-xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {viewMode === 'timeline' ? (
          /* --- TIMELINE VIEW (GANTT) --- */
          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              {/* Header Row */}
              <div className="grid grid-cols-[280px_repeat(7,1fr)] border-b border-slate-700/50 bg-slate-900/50">
                <div className="p-4 text-sm font-semibold uppercase tracking-widest text-slate-400 border-r border-slate-700/50 flex items-center">
                  Team member
                </div>
                {DUMMY_DAYS.map((day, idx) => (
                  <div className="p-4 text-center border-r border-slate-700/50 last:border-0" key={idx}>
                    <div className="text-lg font-black text-slate-300">{day.date}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{day.day}</div>
                  </div>
                ))}
              </div>

              {/* Grid Rows */}
              <div className="relative">
                {/* Background Grid Lines (Absolute overlay for exact alignment) */}
                <div className="absolute inset-0 grid grid-cols-[280px_repeat(7,1fr)] pointer-events-none">
                  <div className="border-r border-slate-700/50"></div>
                  {DUMMY_DAYS.map((_, i) => (
                    <div key={i} className="border-r border-slate-700/50 border-dashed last:border-0"></div>
                  ))}
                </div>

                {filteredStaff.map((user) => {
                  const avatarSrc = user.avatarUrl || `https://ui-avatars.com/api/?name=${user.name}&background=random`;
                  const userLeaves = leaveRequests.filter(l => l.employeeId === user.id);
                  return (
                  <div key={user.id} className="relative grid grid-cols-[280px_repeat(7,1fr)] border-b border-slate-700/50 last:border-0 group hover:bg-slate-700/30 transition-colors">
                    {/* User Info Column */}
                    <div className="p-4 flex items-center gap-3 bg-slate-800 group-hover:bg-slate-700/30 relative z-10 border-r border-slate-700/50">
                      <GripVertical size={16} className="text-slate-400 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-700 shrink-0">
                        <img src={avatarSrc} alt={user.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-medium text-slate-100 tracking-tight truncate w-full">{user.name}</h4>
                        <p className="text-[11px] font-semibold text-slate-400 truncate w-full">{user.role || user.department}</p>
                      </div>
                    </div>

                    {/* Timeline Data Row */}
                    <div className="col-span-7 relative h-20">
                      {userLeaves.map(leave => {
                        const styleConfig = LEAVE_TYPES[leave.type] || LEAVE_TYPES["Casual Leave"];
                        return (
                          <div 
                            key={leave.id}
                            className={cn(
                              "absolute top-1/2 -translate-y-1/2 h-14 rounded-xl border p-2 flex flex-col justify-center shadow-sm hover:shadow-md hover:scale-[1.01] transition-all cursor-pointer z-10 overflow-hidden",
                              styleConfig.color, styleConfig.border
                            )}
                            style={{
                              left: `calc((${leave.startIdx} / 7) * 100% + 8px)`,
                              width: `calc((${leave.duration} / 7) * 100% - 16px)`,
                            }}
                          >
                            <div className="flex items-center gap-1.5 whitespace-nowrap">
                              <span className="text-sm">{styleConfig.icon}</span>
                              <span className={cn("text-xs font-bold truncate", styleConfig.text)}>{leave.type}</span>
                            </div>
                            <span className={cn("text-[10px] font-medium truncate mt-0.5 opacity-80", styleConfig.text)}>
                              Note: {leave.note}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )})}
              </div>
            </div>
          </div>
        ) : (
          /* --- MONTHLY SUMMARY VIEW --- */
          <div className="p-6 lg:p-10">
            <div className="mb-8">
              <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Monthly Summary Dashboard</h2>
              <p className="text-sm font-medium text-slate-500">Aggregated leave data for {currentMonth}.</p>
            </div>

            {/* KPI Card */}
            <div className="bg-blue-600 rounded-3xl p-8 text-white max-w-sm mb-10 shadow-xl shadow-blue-200/50 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
               <span className="text-xs font-black uppercase tracking-widest text-blue-200 mb-2 block">Total Team Absences</span>
               <div className="flex items-end gap-3">
                  <span className="text-6xl font-black tracking-tighter leading-none">{monthlyStats.totalAbsences}</span>
                  <span className="text-blue-200 font-bold mb-1">Days</span>
               </div>
            </div>

            {/* Individual Breakdown */}
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 px-2 border-b border-slate-100 pb-2">Individual Breakdown</h3>
              <div className="space-y-2">
                {monthlyStats.individualBreakdown.map((user) => (
                  <div key={user.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-100 shrink-0">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-800 tracking-tight">{user.name}</h4>
                        <p className="text-[11px] font-semibold text-slate-400">{user.department}</p>
                      </div>
                    </div>
                    <div className="sm:text-right bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-xl">
                      <div className="text-sm font-black text-slate-800">
                        {user.total} Days Total <span className="text-slate-500 font-semibold ml-1">{user.breakdownStr}</span>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">
                        Recorded Leaves
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default LeaveSchedule;
