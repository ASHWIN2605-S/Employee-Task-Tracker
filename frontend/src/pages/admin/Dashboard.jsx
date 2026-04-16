import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  ArrowUpRight,
  Video,
  ChevronRight,
  Clock,
  Pause,
  Square,
  MoreVertical,
  UserPlus,
  AlertTriangle,
  MessageSquare,
} from 'lucide-react';
import Card from '../../components/ui/Card';
import TimeTracker from '../../components/widgets/TimeTracker';
import { cn } from '../../lib/utils';

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedMember, setSelectedMember] = useState("All");
  const [projectList, setProjectList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/projects', {
          headers: { 'Authorization': `Bearer ${token}` }
        }); 
        const data = await response.json();
        setProjectList(data);
      } catch (error) {
        console.error("Failed to fetch real projects:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const projectsData = projectList;

  // 1. Total Projects
  const totalCount = projectList.length;

  // 2. Ended (Completed) Projects
  const endedCount = projectList.filter(project => project.status === 'Completed').length;

  // 3. Active Projects (Combining In Progress and To Do)
  const activeCount = projectList.filter(project => project.status === 'In Progress' || project.status === 'To Do').length;

  // 4. Overdue Projects
  const overdueCount = projectList.filter(project => project.status === 'Overdue').length;

  // Fallback Safety Net
  useEffect(() => {
    if (endedCount + activeCount + overdueCount !== totalCount) {
      console.warn(`Dashboard KPI Warning: Project categorized states (${endedCount + activeCount + overdueCount}) do not add up to the total amount of projects (${totalCount}). Please check for missing custom status mappings.`);
    }
  }, [endedCount, activeCount, overdueCount, totalCount]);

  // Additional computation for the rest of UI
  const { pendingProjects } = useMemo(() => {
    const filteredProjects = selectedMember === "All"
      ? projectsData
      : projectsData.filter(project => project.assignedTo === selectedMember);

    return {
      pendingProjects: filteredProjects.filter(p => p.status === 'To Do').length
    };
  }, [selectedMember, projectsData]);

  const globalTasks = useMemo(() => [
    { id: 1, title: 'Fix Database Schema', assignee: 'Om Prakash', dueDate: 'Yesterday', status: 'Overdue', priority: 'High', avatar: 'https://i.pravatar.cc/150?u=om' },
    { id: 2, title: 'Update Authentication', assignee: 'Sophia Bennett', dueDate: 'In 2 hours', status: 'Pending', priority: 'High', avatar: 'https://i.pravatar.cc/150?u=sophia' },
    { id: 3, title: 'Optimize Hero Image', assignee: 'Amanda Kelly', dueDate: 'Tomorrow', status: 'To Do', priority: 'Medium', avatar: 'https://i.pravatar.cc/150?u=amanda' },
    { id: 4, title: 'Deploy to Testing', assignee: 'David Oshodi', dueDate: 'Yesterday', status: 'Overdue', priority: 'High', avatar: 'https://i.pravatar.cc/150?u=david' },
    { id: 5, title: 'Write Weekly Report', assignee: 'Isaac O.', dueDate: 'Today', status: 'Pending', priority: 'Medium', avatar: 'https://i.pravatar.cc/150?u=isaac' },
  ], []);

  const urgentTasks = useMemo(() => {
    return globalTasks
      .filter((task) => {
        const isUrgent = task.status === 'Overdue' || (task.priority === 'High' && (task.dueDate.includes('Today') || task.dueDate.includes('hour')));
        return isUrgent;
      })
      .sort((a, b) => (a.status === 'Overdue' && b.status !== 'Overdue' ? -1 : 1))
      .slice(0, 4);
  }, [globalTasks]);

  const kpiCards = [
    { label: "Total Projects", value: totalCount, change: "⤴ 15% Increased from last month", filter: "all" },
    { label: "Ended Projects", value: endedCount, change: "⤴ 10% Increased from last month", filter: "completed" },
    { label: "Active Projects", value: activeCount, change: "⤴ 12% Increased from last month", filter: "active" },
    { label: "Overdue Projects", value: overdueCount, change: "Requires Attention", filter: "overdue" },
  ];

  const team = [
    { name: "Alexandra Deff", task: "Working on Github Project Repository", status: "Completed", color: "bg-emerald-100 text-emerald-700" },
    { name: "Edwin Adenike", task: "Working on Integrate User Authentication System", status: "In Progress", color: "bg-amber-100 text-amber-700" },
    { name: "Isaac Oluwatemilorun", task: "Working on Develop Search and Filter Functionality", status: "Pending", color: "bg-rose-100 text-rose-700" },
    { name: "David Oshodi", task: "Working on Responsive Layout for Homepage", status: "In Progress", color: "bg-amber-100 text-amber-700" },
  ];

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const safeTotal = totalCount > 0 ? totalCount : 1;
  const completionPercentage = Math.round((endedCount / safeTotal) * 100);
  
  const completedStroke = (endedCount / safeTotal) * circumference;
  const runningStroke = (activeCount / safeTotal) * circumference;
  const pendingStroke = (pendingProjects / safeTotal) * circumference;

  const runningRotation = (endedCount / safeTotal) * 360;
  const pendingRotation = ((endedCount + activeCount) / safeTotal) * 360;

  return (
    <div className="min-h-screen transition-colors duration-300 ease-in-out p-2 pt-6 space-y-8 animate-in fade-in duration-700 pb-20">
      {/* Page Header */}
      <header className="mb-2 px-2">
        <h1 className="text-3xl font-black text-white tracking-tight transition-colors duration-300 ease-in-out">
          Admin Dashboard
        </h1>
        <p className="text-sm font-bold text-slate-400 mt-1 tracking-widest opacity-80 transition-colors duration-300 ease-in-out uppercase">
          Overview & Live Statistics
        </p>
      </header>
      
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, idx) => (
          <Card key={idx}
            role="button"
            tabIndex={0}
            onClick={() => navigate(`/admin/projects?filter=${card.filter}`)}
            className="p-8 border-none rounded-2xl relative overflow-hidden group transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-1 hover:shadow-md hover:bg-blue-600 active:scale-95 text-left"
          >
            <div className="flex justify-between items-start mb-10">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-blue-100 transition-colors duration-300 ease-in-out">
                {card.label}
              </span>
              <ArrowUpRight size={18} className="text-slate-500 group-hover:text-white transition-colors duration-300 ease-in-out" />
            </div>
            <div className="space-y-4">
              <h3 className="text-5xl font-black tracking-tighter leading-none text-white group-hover:text-white transition-colors duration-300 ease-in-out">{card.value}</h3>
              <p className="text-[10px] font-black uppercase tracking-tight text-blue-500 group-hover:text-blue-200 transition-colors duration-300 ease-in-out">
                {card.change}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Middle Row Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Reminders (Left aligned) */}
        <Card className="lg:col-span-5 p-8 border-none shadow-sm flex flex-col items-center justify-between text-center relative overflow-hidden group text-white">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/50 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="space-y-6 flex flex-col items-center pt-2">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">REMINDERS</span>
            <div className="space-y-3 flex flex-col items-center">
              <h4 className="text-2xl font-bold text-white tracking-tight leading-tight max-w-[200px]">Meeting with Arc Company</h4>
            </div>
          </div>
          <a
            href="https://zoom.us/signin#/login"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-blue-600 text-white py-4 rounded-full font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg shadow-blue-900/30 hover:bg-blue-500 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all mt-8 active:scale-95"
          >
            <Video size={16} fill="currentColor" className="text-white" /> START MEETING
          </a>
        </Card>

        {/* Project List (Right) */}
        <Card className="lg:col-span-7 p-8 border-none shadow-sm flex flex-col justify-between text-white">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-white tracking-tight">Project</h3>
          </div>
          <div className="space-y-4 flex-1">
            {isLoading ? (
              <div className="flex justify-center p-8 text-slate-400">Loading...</div>
            ) : [...projectList]
              .sort((a, b) => new Date(b.parsedDate || b.startDate || b.dueDate || 0) - new Date(a.parsedDate || a.startDate || a.dueDate || 0))
              .slice(0, 5)
              .map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between group cursor-pointer hover:bg-slate-700 transition-colors p-3 -mx-3 rounded-2xl"
                onClick={() => navigate(`/admin/projects/${project.id}`)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner font-black text-lg bg-blue-900/30 text-blue-400">
                    {project.initial || "P"}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white transition-colors group-hover:text-white">
                      {project.taskName || project.name}
                    </h5>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tight mt-0.5">
                      {project.dueDate ? project.dueDate.toUpperCase() : "NOV 28, 2024"}
                    </p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all rounded-full" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row Detailed Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Action Required (Left) */}
        <Card className="lg:col-span-5 p-8 border-none shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-500/10 text-red-500 w-10 h-10 rounded-[1rem] flex items-center justify-center">
                <AlertTriangle size={20} className="stroke-[2.5]" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">Action Required</h3>
            </div>
            <div className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shadow-md shadow-red-900/50">
              {urgentTasks.length}
            </div>
          </div>
          
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {urgentTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3.5 -mx-3 rounded-2xl hover:bg-slate-700/50 transition-colors group cursor-pointer border border-transparent hover:border-red-500/20 relative">
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-white tracking-tight group-hover:text-red-400 transition-colors mb-1">{task.title}</h5>
                  <p className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                    {task.status === 'Overdue' && <Clock size={10} strokeWidth={3} />} {task.dueDate}
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <button className="flex items-center justify-center gap-2 bg-slate-900 text-slate-400 group-hover:bg-red-500/10 group-hover:text-red-500 group-hover:shadow-sm border border-slate-700 font-bold text-[10px] uppercase tracking-widest px-3 py-2 rounded-xl transition-all active:scale-95">
                    <MessageSquare size={14} className="group-hover:text-red-500" /> <span className="hidden sm:inline">Nudge</span>
                  </button>
                  <div className="w-10 h-10 rounded-[1rem] bg-slate-900 flex items-center justify-center text-slate-500 font-bold text-xs ring-[3px] ring-slate-800 shadow-sm overflow-hidden z-10">
                    <img src={task.avatar} alt={task.assignee} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Project Progress (Center) */}
        <Card className="lg:col-span-3 p-8 border-none shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold text-white tracking-tight w-full text-left mb-6">Project Progress</h3>
          <div className="relative w-48 h-48 flex items-center justify-center mb-8 scale-110">
            <svg className="w-full h-full -rotate-90">
              <defs>
                <pattern id="hatched" width="8" height="8" patternTransform="rotate(45)">
                  <rect width="8" height="8" fill="transparent"/>
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#334155" strokeWidth="4" />
                </pattern>
              </defs>
              <circle cx="96" cy="96" r="80" className="stroke-gray-700 fill-transparent" strokeWidth="12" />
              <circle
                cx="96" cy="96" r="80"
                className="stroke-blue-600 fill-transparent transition-all duration-1000"
                strokeWidth="12"
                strokeDasharray={`${Math.max(0, completedStroke - 4)} ${circumference}`}
                strokeLinecap="round"
              />
              <circle
                cx="96" cy="96" r="80"
                className="stroke-blue-400 fill-transparent transition-all duration-1000"
                strokeWidth="12"
                strokeDasharray={`${Math.max(0, runningStroke - 4)} ${circumference}`}
                strokeLinecap="round"
                style={{ transform: `rotate(${runningRotation}deg)`, transformOrigin: '96px 96px' }}
              />
              <circle
                cx="96" cy="96" r="80"
                stroke="url(#hatched)"
                className="fill-transparent transition-all duration-1000"
                strokeWidth="12"
                strokeDasharray={`${Math.max(0, pendingStroke - 4)} ${circumference}`}
                strokeLinecap="round"
                style={{ transform: `rotate(${pendingRotation}deg)`, transformOrigin: '96px 96px' }}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-bold text-white tracking-tighter">{completionPercentage}%</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">PROJECT ENDED</span>
            </div>
          </div>
          <div className="flex flex-col gap-4 w-full px-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-600 shadow-sm"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completed</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-400 shadow-sm"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">In Progress</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full shadow-sm" style={{ background: 'repeating-linear-gradient(45deg, #334155, #334155 2px, transparent 2px, transparent 4px)' }}></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pending</span>
            </div>
          </div>
        </Card>

        {/* Time Tracker (Right) - Built inside external component */}
        <TimeTracker projects={projectsData} />
      </div>
    </div>
  );
};

export default Dashboard;
