import React, { useState, useEffect } from 'react';
import { 
  Download, 
  ArrowUpRight, 
  MoreHorizontal, 
  ChevronRight, 
  Check, 
  X,
  Plus,
  Calendar as CalendarIcon,
  Video,
  ClipboardList,
  Clock,
  TrendingUp,
  Activity,
  Flag,
  Code,
  FileText,
  ExternalLink,
  Users
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend 
} from 'recharts';

// --- MOCK DATA ---
const TASK_COMPLETION_DATA = [
  { month: 'Jan', admin: 65, staff: 45 },
  { month: 'Feb', admin: 59, staff: 52 },
  { month: 'Mar', admin: 80, staff: 48 },
  { month: 'Apr', admin: 81, staff: 61 },
  { month: 'May', admin: 56, staff: 55 },
  { month: 'Jun', admin: 55, staff: 40 },
  { month: 'Jul', admin: 40, staff: 35 },
  { month: 'Aug', admin: 48, staff: 50 },
  { month: 'Sep', admin: 52, staff: 64 },
  { month: 'Oct', admin: 71, staff: 72 },
  { month: 'Nov', admin: 88, staff: 80 },
  { month: 'Dec', admin: 92, staff: 85 },
];

const STATUS_DISTRIBUTION = [
  { name: 'Completed', value: 185, color: '#10B981' }, // Green Accent
  { name: 'In Progress', value: 120, color: '#3B82F6' }, // Blue Accent
  { name: 'Overdue', value: 45, color: '#A855F7' },    // Purple Accent
  { name: 'Critical', value: 25, color: '#F97316' },   // Orange Accent
  { name: 'Not Started', value: 10, color: '#8BA3CB' }, // Secondary Text color
];

const RECENT_ACTIVITY_MOCK = [];
const CRITICAL_TASKS_MOCK = [];

const AdminDashboard = () => {
  const [teamFilter, setTeamFilter] = useState('All Team');
  const [yearFilter, setYearFilter] = useState('2024');
  const [trends, setTrends] = useState([]);
  const [loadingTrends, setLoadingTrends] = useState(true);

  const [staffMetrics, setStaffMetrics] = useState({
    activeStaffCount: 0,
    completedTasks: 0,
    totalAssignedTasks: 0,
    completionRate: 0,
    avgHoursLogged: 0,
    maxCapacityHours: 1,
    assignedHours: 0
  });

  useEffect(() => {
    const fetchStaffMetrics = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/staff/performance-metrics', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (!data.error) {
          setStaffMetrics(data);
        }
      } catch (error) {
        console.error("Error fetching staff metrics:", error);
      }
    };
    fetchStaffMetrics();
  }, []);

  const [criticalTasks, setCriticalTasks] = useState(CRITICAL_TASKS_MOCK);
  const [recentActivity, setRecentActivity] = useState(RECENT_ACTIVITY_MOCK);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      setLoadingTrends(true);
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/dashboard/stats', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.trends && data.trends.length) setTrends(data.trends);
        if (data.criticalTasks && data.criticalTasks.length) setCriticalTasks(data.criticalTasks);
        if (data.recentActivity && data.recentActivity.length) setRecentActivity(data.recentActivity);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        setTrends(TASK_COMPLETION_DATA); // Fallback
      } finally {
        setLoadingTrends(false);
      }
    };
    fetchDashboardStats();
  }, []);

  // Dynamic Metrics Calculation
  const currentMonthIdx = new Date().getMonth();
  const currentMonth = trends[currentMonthIdx] || { assigned: 0, completed: 0 };
  const prevMonth = trends[currentMonthIdx - 1] || trends[11] || { assigned: 0, completed: 0 };

  const currentRate = currentMonth.assigned > 0 ? (currentMonth.completed / currentMonth.assigned) * 100 : 0;
  const prevRate = prevMonth.assigned > 0 ? (prevMonth.completed / prevMonth.assigned) * 100 : 0;
  const trendDiff = prevRate > 0 ? ((currentRate - prevRate) / prevRate) * 100 : 0;


  return (
    <div className="bg-[#0B1121] min-h-screen p-6 lg:p-10 font-sans text-white">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight flex items-center gap-3">
             <Activity className="text-[#3B82F6]" /> Admin Overview
          </h1>
        </div>
        <button className="flex items-center gap-2 bg-[#2A344A] hover:bg-[#323D57] text-white border border-slate-700 px-4 py-2 rounded-md text-sm font-semibold transition-all shadow-sm active:scale-95">
          <Download size={16} className="text-[#8BA3CB]" />
          Download CSV
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ROW 1: Card 1 - Quick Zoom Meeting */}
        <div className="bg-[#151D2F] rounded-xl p-6 border border-[#2A344A] relative flex flex-col items-center justify-between">
          <div className="w-full">
            <h3 className="text-white font-semibold text-lg mb-2">Virtual Workspace</h3>
            <p className="text-[#8BA3CB] text-xs uppercase tracking-widest font-bold">Team Sync</p>
          </div>
          
          <div className="flex flex-col items-center justify-center py-6">
            <div className="bg-blue-500/10 text-[#3B82F6] p-6 rounded-full shadow-[0_0_30px_rgba(59,130,246,0.15)] mb-4">
              <Video size={48} strokeWidth={1.5} />
            </div>
            <p className="text-[#8BA3CB] text-sm text-center max-w-[200px] leading-relaxed">
              Launch your personal meeting room or join the daily admin standup.
            </p>
          </div>

          <button 
            onClick={() => window.open('https://zoom.us/j/YOUR_MEETING_ID_HERE', '_blank')}
            className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-all flex justify-center items-center gap-2 shadow-lg shadow-blue-500/20 active:scale-[0.98] mt-4"
          >
            Launch Zoom Meeting <ExternalLink size={16} />
          </button>
        </div>

        {/* ROW 1: Card 2 - Critical & Overdue Tasks */}
        <div className="bg-[#151D2F] rounded-xl p-8 border border-[#2A344A] lg:col-span-1 relative">
          <button className="absolute top-6 right-6 text-[#8BA3CB] hover:text-white transition-colors">
            <ArrowUpRight size={20} />
          </button>
          <div className="flex items-center gap-3 mb-8">
             <ClipboardList className="text-[#F97316] w-5 h-5" />
             <h3 className="text-white font-semibold text-lg">Critical & Overdue Tasks</h3>
          </div>
          <div className="w-full">
            {/* Header Row */}
            <div className="grid grid-cols-[3fr_2fr_1.5fr_auto] gap-6 pb-3 border-b border-[#2A344A] text-[#8BA3CB] text-[10px] uppercase tracking-[0.2em] font-black">
              <div>Task Name</div>
              <div>Project</div>
              <div>Assignee</div>
              <div className="text-right min-w-[80px]">Status</div>
            </div>

            {/* Data Rows */}
            <div className="divide-y divide-[#2A344A]/50">
              {criticalTasks.length === 0 && (
                 <div className="py-4 text-center text-[#8BA3CB] text-xs">No critical tasks.</div>
              )}
              {criticalTasks.map((task) => (
                <div key={task.id} className="grid grid-cols-[3fr_2fr_1.5fr_auto] gap-6 py-4 items-center hover:bg-white/5 transition-colors group">
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm truncate leading-tight">{task.name}</p>
                    <p className="text-[#8BA3CB] text-[10px] mt-1 uppercase tracking-wider">{task.id}</p>
                  </div>
                  <div className="text-[#8BA3CB] text-xs truncate">
                    {task.project}
                  </div>
                  <div className="text-white font-semibold text-xs truncate">
                    {task.employee}
                  </div>
                  <div className="flex justify-end min-w-[80px]">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded border leading-none whitespace-nowrap ${
                        task.status === 'Critical' ? 'text-[#F97316] border-[#F97316]/30 bg-[#F97316]/10' : 
                        task.status === 'Overdue' ? 'text-[#A855F7] border-[#A855F7]/30 bg-[#A855F7]/10' : 
                        'text-[#3B82F6] border-[#3B82F6]/30 bg-[#3B82F6]/10'
                      }`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full mt-6 py-2 bg-[#2A344A] hover:bg-[#323D57] text-white border border-slate-700 rounded-md text-xs font-bold uppercase tracking-widest transition-all">
             View All Task Board
          </button>
        </div>

        {/* ROW 1: Card 3 - Upcoming Deadlines */}
        <div className="bg-[#151D2F] rounded-xl p-8 border border-[#2A344A] relative">
          <button className="absolute top-6 right-6 text-[#8BA3CB] hover:text-white transition-colors">
            <ArrowUpRight size={20} />
          </button>
          <div className="flex items-center gap-3 mb-8">
             <CalendarIcon className="text-[#10B981] w-5 h-5" />
             <h3 className="text-white font-semibold text-lg">Upcoming Task Deadlines</h3>
          </div>
          <div className="space-y-6">
            
            {/* Item 1 */}
            <div className="flex gap-4 p-3 rounded-lg bg-white/5 border border-[#2A344A]">
              <div className="flex flex-col items-center justify-center min-w-[50px] h-[54px] bg-[#10B981] rounded text-white shadow-lg shadow-[#10B981]/20">
                <span className="text-[10px] font-black uppercase leading-none">Mon</span>
                <span className="text-xl font-bold leading-none mt-1">3</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-semibold text-white truncate">Deploy Core API v2</h4>
                  <span className="text-[10px] font-bold text-[#10B981] uppercase">09:30 AM</span>
                </div>
                <p className="text-[11px] text-[#8BA3CB] mt-1 truncate">Backend Team • High Priority</p>
                <div className="flex items-center gap-1.5 mt-2 text-[#3B82F6] font-bold text-[9px] uppercase tracking-widest">
                  <Flag size={10} strokeWidth={3} /> Sprint 4 Milestone
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-[#2A344A]">
              <div className="flex flex-col items-center justify-center min-w-[50px] h-[54px] bg-[#F97316] rounded text-white shadow-lg shadow-[#F97316]/20">
                <span className="text-[10px] font-black uppercase leading-none">Tue</span>
                <span className="text-xl font-bold leading-none mt-1">4</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-semibold text-white truncate">Finalize Auth Debugging</h4>
                  <span className="text-[10px] font-bold text-[#F97316] uppercase">02:00 PM</span>
                </div>
                <p className="text-[11px] text-[#8BA3CB] mt-1 truncate">Security Team • Pending QA</p>
                <div className="flex items-center gap-1.5 mt-2 text-[#3B82F6] font-bold text-[9px] uppercase tracking-widest">
                  <Code size={10} strokeWidth={3} /> Code Freeze
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex gap-4 p-3 rounded-lg hover:bg-white/5 block border border-transparent hover:border-[#2A344A] opacity-60">
              <div className="flex flex-col items-center justify-center min-w-[50px] h-[54px] bg-[#2A344A] rounded text-[#8BA3CB]">
                <span className="text-[10px] font-black uppercase leading-none">Wed</span>
                <span className="text-xl font-bold leading-none mt-1">5</span>
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <h4 className="text-sm font-semibold text-white truncate">Database Schema Migration</h4>
                <p className="text-[11px] text-[#8BA3CB] mt-1 truncate">DevOps • Downtime Required</p>
                <div className="flex items-center gap-1.5 mt-2 text-[#3B82F6] font-bold text-[9px] uppercase tracking-widest mt-1">
                  <FileText size={10} strokeWidth={3} /> Maintenance Window
                </div>
              </div>
            </div>

          </div>
          <button className="w-full mt-6 py-3 border border-dashed border-[#2A344A] rounded-lg text-[#8BA3CB] hover:text-white hover:border-[#8BA3CB] transition-all flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest">
            <Plus size={14} /> Add New Schedule item
          </button>
        </div>

        {/* ROW 2: Card 4 - Completion Trend */}
        <div className="bg-[#151D2F] rounded-xl p-8 border border-[#2A344A] lg:col-span-1 relative">
          <div className="flex justify-between items-start mb-10">
            <div>
               <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="text-[#3B82F6] w-5 h-5" />
                  <h3 className="text-white font-semibold text-lg">Task Completion Trend</h3>
               </div>
              <div className="flex items-baseline gap-2 mt-4">
                <span className="text-3xl font-bold text-[#10B981] tracking-tight">
                  {loadingTrends ? '--' : `${currentRate.toFixed(2)}%`}
                </span>
                {!loadingTrends && (
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded flex items-center gap-0.5 border ${
                    trendDiff >= 0 
                      ? 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/20' 
                      : 'text-red-500 bg-red-500/10 border-red-500/20'
                  }`}>
                    {trendDiff >= 0 ? <ArrowUpRight size={10} strokeWidth={3} /> : <div className="rotate-90"><ArrowUpRight size={10} strokeWidth={3} /></div>}
                    {Math.abs(trendDiff).toFixed(0)}%
                  </span>
                )}
              </div>
              <p className="text-[10px] text-[#8BA3CB] uppercase tracking-widest mt-2">Current Month Completion Rate</p>
            </div>
            <div className="flex gap-2">
              <select 
                value={teamFilter} 
                onChange={(e) => setTeamFilter(e.target.value)}
                className="text-[10px] font-bold bg-[#151D2F] text-white border border-[#2A344A] px-3 py-1.5 rounded uppercase tracking-wider outline-none focus:border-[#3B82F6] cursor-pointer"
              >
                <option>All Team</option>
                <option>Design</option>
                <option>Dev</option>
                <option>Marketing</option>
                <option>Security</option>
              </select>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2A344A" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#8BA3CB', fontSize: 10, fontWeight: 700 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151D2F', border: '1px solid #2A344A', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 700 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="assigned" 
                  stroke="#3B82F6" 
                  strokeWidth={3} 
                  dot={{ r: 0 }}
                  activeDot={{ r: 6, fill: '#3B82F6', strokeWidth: 0 }}
                  name="Assigned"
                />
                <Line 
                  type="monotone" 
                  dataKey="completed" 
                  stroke="#A855F7" 
                  strokeWidth={3} 
                  dot={{ r: 0 }}
                  activeDot={{ r: 6, fill: '#A855F7', strokeWidth: 0 }}
                  name="Completed"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ROW 2: Card 5 - Performance Summary */}
        <div className="bg-[#151D2F] rounded-xl p-8 border border-[#2A344A] flex flex-col relative">
          <h3 className="text-white font-semibold text-lg mb-8">Staff Performance Metrics</h3>
          <div className="flex-1 flex flex-col items-center justify-center border-b border-[#2A344A] pb-8">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle cx="80" cy="80" r="72" className="stroke-[#0B1121] fill-transparent" strokeWidth="12" />
                <circle
                  cx="80" cy="80" r="72"
                  className="stroke-[#3B82F6] fill-transparent transition-all duration-1000"
                  strokeWidth="12"
                  strokeDasharray={`${(staffMetrics.completionRate / 100) * (2 * Math.PI * 72)} ${2 * Math.PI * 72}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-bold text-white tracking-tight">{Math.round(staffMetrics.completionRate)}%</span>
                <span className="text-[9px] font-black text-[#8BA3CB] uppercase tracking-[0.2em] mt-1">Staff Productivity</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-8 mt-10 w-full text-center px-4">
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#3B82F6]">{staffMetrics.activeStaffCount}</span>
                <span className="text-[9px] text-[#8BA3CB] uppercase tracking-wider mt-1 font-bold">Online Now</span>
              </div>
              <div className="flex flex-col border-x border-[#2A344A]">
                <span className="text-xl font-bold text-[#10B981]">{staffMetrics.completedTasks}</span>
                <span className="text-[9px] text-[#8BA3CB] uppercase tracking-wider mt-1 font-bold">Tasks Closed</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#A855F7]">{staffMetrics.avgHoursLogged.toFixed(1)}h</span>
                <span className="text-[9px] text-[#8BA3CB] uppercase tracking-wider mt-1 font-bold">Avg Hrs / Week</span>
              </div>
            </div>
          </div>
          <div className="pt-8 flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] border border-[#3B82F6]/20 shadow-lg shadow-[#3B82F6]/5">
                  <Users size={18} strokeWidth={3} />
               </div>
               <div>
                  <h5 className="text-xs font-semibold text-white">Workforce Capacity</h5>
                  <p className="text-[10px] text-[#8BA3CB]">Active assignments vs. Available bandwidth</p>
               </div>
             </div>
             <div className="text-right">
                <span className="text-xs font-bold text-[#3B82F6]">{staffMetrics.assignedHours} / {staffMetrics.maxCapacityHours}</span>
                <div className="w-24 h-1.5 bg-[#0B1121] rounded-full mt-1 overflow-hidden">
                   <div className="h-full bg-[#3B82F6] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${Math.min((staffMetrics.assignedHours / Math.max(staffMetrics.maxCapacityHours, 1)) * 100, 100)}%` }}></div>
                </div>
             </div>
          </div>
        </div>

        {/* ROW 2: Card 6 - Activity Feed */}
        <div className="bg-[#151D2F] rounded-xl p-8 border border-[#2A344A] relative">
          <button className="absolute top-6 right-6 text-[#8BA3CB] hover:text-white transition-colors">
            <ArrowUpRight size={20} />
          </button>
          <h3 className="text-white font-semibold text-lg mb-8">Recent Task Activity & Submissions</h3>
          <div className="space-y-4">
            {recentActivity.length === 0 && (
                <div className="py-4 text-center text-[#8BA3CB] text-xs">No recent activity.</div>
            )}
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-all group border border-transparent hover:border-[#2A344A]">
                <img src={activity.avatar} alt={activity.name} className="w-10 h-10 rounded-lg border border-[#2A344A] shadow-lg" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-semibold text-white truncate group-hover:text-[#3B82F6] transition-colors">{activity.name}</h5>
                    <span className="text-[9px] text-[#8BA3CB] whitespace-nowrap ml-2 uppercase font-bold tracking-tighter">{activity.time}</span>
                  </div>
                  <p className="text-[11px] text-[#8BA3CB] line-clamp-1 mt-1 font-medium">{activity.action}</p>
                </div>
                {activity.action.includes('Submitted') && (
                  <div className="flex gap-2 ml-2">
                    <button className="w-7 h-7 bg-[#10B981]/10 text-[#10B981] rounded border border-[#10B981]/20 flex items-center justify-center hover:bg-[#10B981] hover:text-white transition-all">
                      <Check size={14} strokeWidth={3} />
                    </button>
                    <button className="w-7 h-7 bg-[#F97316]/10 text-[#F97316] rounded border border-[#F97316]/20 flex items-center justify-center hover:bg-[#F97316] hover:text-white transition-all">
                      <X size={14} strokeWidth={3} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 bg-[#2A344A] hover:bg-[#323D57] text-white rounded-md text-xs font-bold uppercase tracking-[0.2em] transition-all border border-slate-700">
            View Expanded Log
          </button>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
