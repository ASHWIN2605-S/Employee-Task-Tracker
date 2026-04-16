import React, { useState, useEffect, useRef } from 'react';
import { Clock, Play, Pause, Square } from 'lucide-react';
import { cn } from '../../lib/utils';

const TimeTracker = ({ projects = [] }) => {
  const [secondsElapsed, setSecondsElapsed] = useState(5048); // 01:24:08 is exactly 5048 seconds
  const [isActive, setIsActive] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  
  // States for manual editing feature
  const [editHours, setEditHours] = useState('00');
  const [editMinutes, setEditMinutes] = useState('00');
  const [editSeconds, setEditSeconds] = useState('00');
  const editRef = useRef(null);

  useEffect(() => {
    let interval = null;
    
    if (isActive) {
      interval = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    } else if (!isActive && interval) {
      clearInterval(interval);
    }
    
    // Cleanup on unmount securely to prevent memory leaks from dangling intervals
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);

  const toggleTimer = () => setIsActive(!isActive);

  const stopTimer = () => {
    setIsActive(false);
    // Optional persistence hook could exist here (e.g. POST to save time tracker globally)
    setSecondsElapsed(0); // reset directly to 00:00:00
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return {
      hh: hours.toString().padStart(2, '0'),
      mm: minutes.toString().padStart(2, '0'),
      ss: seconds.toString().padStart(2, '0')
    };
  };

  const { hh, mm, ss } = formatTime(secondsElapsed);

  const openEditMode = () => {
    setIsActive(false); // Securely pause stopwatch when editing starts
    setEditHours(hh);
    setEditMinutes(mm);
    setEditSeconds(ss);
    setIsEditMode(true);
  };

  const saveEdit = () => {
    const h = parseInt(editHours) || 0;
    const m = parseInt(editMinutes) || 0;
    const s = parseInt(editSeconds) || 0;
    const totalNewSeconds = (h * 3600) + (m * 60) + s;
    setSecondsElapsed(totalNewSeconds);
    setIsEditMode(false);
  };

  // Click outside listener specifically for cleanly dropping out of edit mode
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (editRef.current && !editRef.current.contains(event.target)) {
        saveEdit();
      }
    };
    if (isEditMode) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isEditMode, editHours, editMinutes, editSeconds]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      saveEdit();
    }
  };

  return (
    <div className="lg:col-span-4 p-10 border-none shadow-2xl bg-blue-600 rounded-3xl relative overflow-hidden group flex flex-col justify-between min-h-[360px]">
      {/* Background Translucent Wave Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 50 Q 25 25 50 50 T 100 50" stroke="white" fill="transparent" strokeWidth="2" />
          <path d="M0 70 Q 25 45 50 70 T 100 70" stroke="white" fill="transparent" strokeWidth="2" />
        </svg>
      </div>

      {/* Primary Header Segment */}
      <div className="relative z-10 space-y-4 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-700/50 rounded-2xl flex items-center justify-center border border-white/5">
            <Clock size={24} />
          </div>
          <h3 className="text-2xl font-black tracking-tight drop-shadow-sm">Time Tracker</h3>
        </div>

        {/* Dynamic Project Selector */}
        <select 
          className="w-full bg-white/20 text-white font-bold text-sm px-4 py-3 rounded-xl border border-white/10 shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer appearance-none transition-all hover:bg-white/30"
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
        >
          <option value="" className="text-slate-800">Select Project...</option>
          {projects.map(p => (
            <option key={p.id} value={p.id} className="text-slate-800 font-bold">
              {p.projectName || p.name || p.taskName || 'Unnamed Project'}
            </option>
          ))}
        </select>
      </div>

      {/* Central Interactive Timer Display */}
      <div className="relative z-10 text-center py-6 flex-1 flex items-center justify-center">
        {!isEditMode ? (
          <h2 
            className="text-7xl font-black tracking-tighter text-white tabular-nums drop-shadow-2xl cursor-pointer hover:scale-105 transition-transform"
            onClick={openEditMode}
            title="Click to manually edit time"
          >
            {hh}:{mm}:{ss}
          </h2>
        ) : (
          <div ref={editRef} className="flex items-center gap-2 text-7xl font-black tracking-tighter text-white drop-shadow-2xl animate-in zoom-in duration-200">
            <input 
              type="text" 
              maxLength={2} 
              className="w-24 bg-white/20 text-center rounded-2xl outline-none focus:ring-4 focus:ring-white/30 transition-all border border-white/20" 
              value={editHours} 
              onChange={e => setEditHours(e.target.value.replace(/[^0-9]/g, ''))} 
              onKeyDown={handleKeyDown} 
              autoFocus
            />
            <span className="opacity-80 pb-3">:</span>
            <input 
              type="text" 
              maxLength={2} 
              className="w-24 bg-white/20 text-center rounded-2xl outline-none focus:ring-4 focus:ring-white/30 transition-all border border-white/20" 
              value={editMinutes} 
              onChange={e => setEditMinutes(e.target.value.replace(/[^0-9]/g, ''))} 
              onKeyDown={handleKeyDown} 
            />
            <span className="opacity-80 pb-3">:</span>
            <input 
              type="text" 
              maxLength={2} 
              className="w-24 bg-white/20 text-center rounded-2xl outline-none focus:ring-4 focus:ring-white/30 transition-all border border-white/20" 
              value={editSeconds} 
              onChange={e => setEditSeconds(e.target.value.replace(/[^0-9]/g, ''))} 
              onKeyDown={handleKeyDown} 
            />
          </div>
        )}
      </div>

      {/* Media Controls Block */}
      <div className="relative z-10 flex items-center justify-center gap-6 mt-2">
        <button 
          onClick={toggleTimer}
          className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all border border-white/20 shadow-xl active:scale-95"
          title={isActive ? "Pause Timer" : "Resume Timer"}
        >
          {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>
        
        {/* Visual Seperator Line */}
        <div className="w-px h-10 border-l border-white/30"></div>
        
        <button 
          onClick={stopTimer}
          className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 hover:bg-rose-500/20 hover:border-rose-500/30 transition-all border border-white/20 shadow-xl active:scale-95 text-rose-100/80 hover:text-rose-100"
          title="Stop & Reset Timeline"
        >
          <Square size={24} fill="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default TimeTracker;
