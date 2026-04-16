import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Users,
  User,
  Users2,
  Clock,
  Calendar,
  Folder,
  BarChart,
  Settings,
  Shield,
  HelpCircle,
  Workflow,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';

const Sidebar = () => {
  const getSafeUser = () => {
    try {
      const stored = localStorage.getItem('currentUser');
      if (!stored || stored === "undefined") return {};
      return JSON.parse(stored);
    } catch { return {}; }
  };
  const currentUser = getSafeUser();
  const sections = [
    {
      label: 'Main',
      items: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: Home, subtitle: 'System Overview' },
      ]
    },
    {
      label: 'Work',
      items: [
        { name: 'Timesheet', path: '/admin/timesheet', icon: Clock, subtitle: 'Activity logs' },
        { name: 'Leave Schedule', path: '/admin/leave', icon: Calendar, subtitle: 'Time off' },
        { name: 'Projects', path: '/admin/projects', icon: Folder, subtitle: 'Active initiatives' },
      ]
    },
    {
      label: 'Data',
      items: [
        { name: 'Clients', path: '/admin/clients', icon: Users, subtitle: 'External partners' },
        { name: 'Staff', path: '/admin/employees', icon: User, subtitle: 'Internal directory' },
        { name: 'Teams', path: '/admin/teams', icon: Users2, subtitle: 'Groupings' },
        { name: 'Roles', path: '/admin/roles', icon: Shield, subtitle: 'Access control' },
      ]
    },
    {
      label: 'System',
      items: [
        { name: 'System Settings', path: '/admin/settings', icon: Settings, subtitle: 'Configurations' },
        { name: 'Help Service', path: '/admin/support', icon: HelpCircle, subtitle: 'Support center' },
      ]
    }
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen z-40 w-[260px] bg-slate-950 border-r border-slate-800 flex flex-col py-8 px-6 shadow-sm overflow-y-auto hide-scrollbar group/sidebar select-none -translate-x-full md:translate-x-0 transition-transform duration-300">
      {/* Sidebar Header */}
      <div className="flex items-center gap-3 mb-10 px-2 group cursor-pointer" onClick={() => window.location.href = '/admin/dashboard'}>
        <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20 group-hover:rotate-12 transition-all duration-500">
          <Workflow size={22} className="stroke-[2.5]" />
        </div>
        <div>
          <h1 className="text-xl font-black text-white tracking-tighter leading-none text-[18px]">Task Tracker</h1>
          <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest mt-1.5 block">Enterprise v2.4</span>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 space-y-8 overflow-y-auto pr-2 custom-scrollbar">
        {sections.map((section) => (
          <div key={section.label} className="space-y-3">
            <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 px-3 flex items-center gap-2">
              <span className="w-1.5 h-px bg-slate-200"></span>
              {section.label}
            </h3>

            <nav className="space-y-1.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) => cn(
                      "group flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 relative",
                      isActive
                        ? "bg-slate-900 text-blue-500 shadow-xl shadow-gray-900/50 ring-1 ring-slate-800"
                        : "text-slate-400 hover:bg-slate-900/60 hover:text-white"
                    )}
                  >
                    {({ isActive }) => {
                      const isProjects = item.name === 'Projects';
                      return (
                        <>
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                            isActive
                              ? (isProjects ? "bg-purple-600 text-white shadow-lg shadow-purple-500/20" : "bg-blue-600 text-white shadow-lg shadow-blue-500/20")
                              : (isProjects ? "bg-slate-800 text-slate-500 group-hover:bg-slate-800 group-hover:text-purple-500 shadow-inner group-hover:shadow-md" : "bg-slate-800 text-slate-500 group-hover:bg-slate-800 group-hover:text-blue-500 shadow-inner group-hover:shadow-md")
                          )}>
                            <Icon size={20} className="stroke-[2.5]" />
                          </div>

                          <div className="flex-1 flex flex-col min-w-0">
                            <span className={cn(
                              "text-sm font-bold tracking-tight truncate",
                              isActive ? "text-white" : "text-slate-400 group-hover:text-white"
                            )}>
                              {item.name}
                            </span>
                            <span className={cn(
                              "text-[10px] font-semibold truncate transition-colors",
                              isActive ? (isProjects ? "text-purple-400" : "text-blue-400") : "text-slate-500 group-hover:text-slate-400"
                            )}>
                              {item.subtitle}
                            </span>
                          </div>

                          {isActive && (
                            <div className={cn("absolute -left-6 top-1/2 -translate-y-1/2 w-1.5 h-8 rounded-r-full shadow-lg", isProjects ? "bg-purple-600 shadow-purple-200" : "bg-blue-600 shadow-blue-100")}></div>
                          )}

                          <ChevronRight
                            size={14}
                            className={cn(
                              "opacity-0 transition-all duration-300",
                              isProjects ? "text-purple-400" : "text-blue-300",
                              !isActive && "group-hover:opacity-100 group-hover:translate-x-1"
                            )}
                          />
                        </>
                      )
                    }}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Footer Profile Mini */}
      <div className="mt-auto pt-6 border-t border-slate-800 px-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-500/20">
          {(currentUser?.fullName || currentUser?.name || 'A').charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-xs font-black text-white truncate">{currentUser?.fullName || currentUser?.name || 'Administrator'}</p>
          <p className="text-[10px] font-bold text-slate-400 truncate tracking-tight">{currentUser?.email || 'admin@taskflow.dev'}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
