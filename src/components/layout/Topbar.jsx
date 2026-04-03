import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, LayoutDashboard, Users, CheckSquare, Settings, Workflow, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import Button from '../ui/Button';
import LanguageSelector from '../ui/LanguageSelector';

const Topbar = () => {
  const navigate = useNavigate();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const [notifications, setNotifications] = useState([
    { id: 1, text: "Jane Doe completed Build Dashboard", time: "10 minutes ago", icon: <CheckSquare size={14} />, unread: true, linkUrl: "/projects" },
    { id: 2, text: "New comment on Mobile App Redesign", time: "1 hour ago", icon: <User size={14} />, unread: true, linkUrl: "/projects" },
    { id: 3, text: "System update scheduled for midnight", time: "3 hours ago", icon: <Settings size={14} />, unread: false, linkUrl: "/" },
    { id: 4, text: "Project 'Client Onboarding' is overdue", time: "1 day ago", icon: <Bell size={14} />, unread: false, linkUrl: "/projects" }
  ]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (url) => {
    setIsNotifOpen(false);
    navigate(url || '/');
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-[260px] right-0 h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-50 px-8 lg:px-12 flex items-center justify-between shadow-sm transition-colors duration-300">
      <div className="flex-1 max-w-2xl">
        {/* HIGHLIGHTED SEARCH BAR */}
        <div className="flex items-center bg-slate-800/50 border-2 border-slate-700/50 rounded-full px-5 py-2.5 focus-within:bg-slate-800 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/20 transition-all duration-300 shadow-sm group">
          <Search size={18} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search teams, projects, or staff..." 
            className="bg-transparent border-none outline-none text-sm font-bold ml-3 w-full text-white placeholder:text-slate-500"
          />
        </div>
      </div>

        <div className="flex items-center gap-2">
          <LanguageSelector />
          
          <div className="h-6 w-px bg-slate-700 mx-2 hidden md:block"></div>

          <div className="relative" ref={notifRef}>
            <Button variant="ghost" size="icon" className="relative group w-10 h-10 rounded-2xl hover:bg-slate-800 transition-all" onClick={() => setIsNotifOpen(!isNotifOpen)}>
              <Bell size={20} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
              {notifications.some(n => n.unread) && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-900 group-hover:scale-125 transition-transform shadow-lg shadow-blue-500/50"></span>
              )}
            </Button>

            {isNotifOpen && (
              <div className="absolute right-0 top-full mt-3 w-80 sm:w-96 z-50 overflow-hidden bg-slate-800 border border-slate-700 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Header */}
                <div className="p-4 border-b border-slate-700 flex justify-between items-center">
                  <span className="text-white font-bold">Notifications</span>
                  <span onClick={markAllRead} className="text-blue-500 hover:text-blue-400 text-xs font-semibold cursor-pointer transition-colors">Mark all read</span>
                </div>

                {/* Body Feed */}
                <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent">
                  {notifications.map(notif => (
                    <div key={notif.id} onClick={() => handleNavigation(notif.linkUrl)} className={`p-4 border-b last:border-0 border-slate-700/50 hover:bg-slate-700/30 transition-colors cursor-pointer flex gap-3 ${notif.unread ? 'bg-blue-900/10' : ''}`}>
                      <div className="text-slate-400 bg-slate-900 rounded-full p-2 h-fit shrink-0 relative">
                        {notif.icon}
                        {notif.unread && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-500 rounded-full border border-slate-900"></span>}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-slate-200 text-sm font-medium leading-snug">{notif.text}</span>
                        <span className="text-slate-500 text-xs mt-1">{notif.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-3 border-t border-slate-700 text-center bg-slate-900/30">
                  <span onClick={() => handleNavigation('/activity')} className="text-slate-400 hover:text-white text-sm font-medium transition-colors cursor-pointer block w-full py-1">View All Activity</span>
                </div>
              </div>
            )}
          </div>
          
          <Button variant="ghost" size="icon" className="w-10 h-10 rounded-2xl hover:bg-slate-800 transition-all group">
            <User size={20} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleLogout} 
            className="hidden sm:flex border-slate-700 bg-transparent text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/50 font-black text-[10px] uppercase tracking-widest px-4 py-2.5 ml-2 rounded-xl transition-all shadow-sm active:scale-95"
          >
            Terminal Output
          </Button>
        </div>
        </header>
    );
};

export default Topbar;
