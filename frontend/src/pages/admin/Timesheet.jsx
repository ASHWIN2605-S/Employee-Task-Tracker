import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { 
  Search, ChevronLeft, ChevronRight, Settings, HelpCircle, 
  ExternalLink, Download, AlertCircle, Plus, X,
  ChevronDown, ChevronUp, Trash2, Edit2, Check, Circle
} from 'lucide-react';
import { cn } from '../../lib/utils';

// ─── Add Time Modal ───────────────────────────────────────────────────────────
const PROJECTS = ['Mobile App Redesign', 'Website Overhaul', 'Internal Tools', 'Kitchen Renovation'];
const TASKS   = ['Frontend Implementation', 'Bug Fixing', 'Wireframing', 'Code Review', 'Meeting', 'Documentation'];

const AddTimeModal = ({ worker, onClose, onSave }) => {
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({ date: today, type: 'Regular', project: PROJECTS[0], task: TASKS[0], in: '09:00', out: '17:00' });

  const duration = useMemo(() => {
    const [inH, inM]   = form.in.split(':').map(Number);
    const [outH, outM] = form.out.split(':').map(Number);
    let diff = (outH * 60 + outM) - (inH * 60 + inM);
    if (diff < 0) diff += 1440;
    return (diff / 60).toFixed(1);
  }, [form.in, form.out]);

  const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      workerId: worker.id,
      date: new Date(form.date).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
      type: form.type,
      in: form.in,
      out: form.out,
      duration,
      rate: form.type === 'Regular' ? 45 : 67.5,
      project: form.project,
      task: form.task,
      status: 'Unapproved',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Log Time</h2>
            <p className="text-sm font-bold text-blue-500 mt-0.5">for {worker.name}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">
            <X size={16} strokeWidth={3} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Date + Type */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1.5">Date</label>
              <input type="date" value={form.date} onChange={e => handleChange('date', e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all" />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1.5">Type</label>
              <select value={form.type} onChange={e => handleChange('type', e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-100 transition-all">
                <option value="Regular">Regular</option>
                <option value="Overtime">Overtime</option>
              </select>
            </div>
          </div>

          {/* Project */}
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1.5">Project</label>
            <select value={form.project} onChange={e => handleChange('project', e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-100 transition-all">
              {PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          {/* Task */}
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1.5">Task</label>
            <select value={form.task} onChange={e => handleChange('task', e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-100 transition-all">
              {TASKS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* In / Out */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1.5">Time In</label>
              <input type="time" value={form.in} onChange={e => handleChange('in', e.target.value)}
               className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-100 transition-all" />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1.5">Time Out</label>
              <input type="time" value={form.out} onChange={e => handleChange('out', e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-100 transition-all" />
            </div>
          </div>

          {/* Duration (read-only) */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Auto-Calculated Duration</span>
            <span className="text-xl font-black text-blue-600">{duration} <span className="text-xs font-bold">hrs</span></span>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 h-12 rounded-2xl border border-slate-200 text-slate-500 text-sm font-black uppercase tracking-widest hover:bg-slate-50 transition-all">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 h-12 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-black uppercase tracking-widest shadow-lg shadow-blue-100 transition-all active:scale-95">
              Save Log
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
// ──────────────────────────────────────────────────────────────────────────────

// Helper to calculate hours between two "HH:mm" time strings
const calculateDuration = (inTime, outTime) => {
  if (!inTime || !outTime) return "0.0";
  const [inH, inM] = inTime.split(':').map(Number);
  const [outH, outM] = outTime.split(':').map(Number);
  let diff = (outH * 60 + outM) - (inH * 60 + inM);
  if (diff < 0) diff += 24 * 60; // overnight
  return (diff / 60).toFixed(1);
};

// Formatting to 12-hour clock for display
const formatTime = (time24) => {
  if (!time24) return "";
  const [h, m] = time24.split(':');
  const hours = parseInt(h, 10);
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  return `${hours12.toString().padStart(2, '0')}:${m} ${ampm}`;
};

const LogRow = ({ log, onSave, onDelete, onToggleApproval }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...log });

  const handleSave = () => {
    onSave(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...log });
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditData(prev => {
      const next = { ...prev, [field]: value };
      if (field === 'in' || field === 'out') {
        next.duration = calculateDuration(next.in, next.out);
      }
      return next;
    });
  };

  const projects = ["Kitchen Renovation", "Mobile App Redesign", "Website Overhaul", "Internal Tools"];
  const tasks = ["Frontend Implementation", "Bug Fixing", "Wireframing", "Code Review", "Meeting"];

  if (isEditing) {
    return (
      <tr className="border-b border-slate-50 bg-blue-50/30 transition-colors">
        <td className="px-4 py-3 font-semibold text-slate-800">
          <div className="flex items-center gap-2">
            <span className={cn(
              "w-1.5 h-1.5 rounded-full inline-block",
              editData.type === "Regular" ? "bg-blue-500" : "bg-orange-500"
            )}></span>
            {editData.type}
          </div>
        </td>
        <td className="px-4 py-3">
          <input 
            type="time" 
            value={editData.in} 
            onChange={e => handleChange('in', e.target.value)}
            className="border border-slate-200 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
          />
        </td>
        <td className="px-4 py-3">
          <input 
            type="time" 
            value={editData.out} 
            onChange={e => handleChange('out', e.target.value)}
            className="border border-slate-200 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
          />
        </td>
        <td className="px-4 py-3 font-bold text-slate-700">{editData.duration}</td>
        <td className="px-4 py-3">${editData.rate}/hr</td>
        <td className="px-4 py-3">
          <select 
            value={editData.project}
            onChange={e => handleChange('project', e.target.value)}
            className="border border-slate-200 rounded px-2 py-1 text-sm w-full outline-none focus:border-blue-500"
          >
            {projects.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </td>
        <td className="px-4 py-3 text-xs">
          <select 
            value={editData.task}
            onChange={e => handleChange('task', e.target.value)}
            className="border border-slate-200 rounded px-2 py-1 text-[11px] w-full outline-none focus:border-blue-500"
          >
            {tasks.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </td>
        {/* Editing row — no approval toggle while editing */}
        <td className="px-4 py-3">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">—</span>
        </td>
        <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
          <button onClick={handleSave} className="text-emerald-500 hover:text-emerald-600 transition-colors p-1 bg-emerald-50 rounded shrink-0"><Check size={16} strokeWidth={3} /></button>
          <button onClick={handleCancel} className="text-red-500 hover:text-red-600 transition-colors p-1 bg-red-50 rounded shrink-0"><X size={16} strokeWidth={3} /></button>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors group/row">
      <td className="px-4 py-3 font-semibold text-white">
         <div className="flex items-center gap-2">
            <span className={cn(
              "w-1.5 h-1.5 rounded-full inline-block",
              log.type === "Regular" ? "bg-blue-500" : "bg-orange-500"
            )}></span>
            {log.type}
         </div>
      </td>
      <td className="px-4 py-3 font-medium">{formatTime(log.in)}</td>
      <td className="px-4 py-3 font-medium">{formatTime(log.out)}</td>
      <td className="px-4 py-3 font-bold text-white">{log.duration}</td>
      <td className="px-4 py-3">${log.rate}/hr</td>
      <td className="px-4 py-3">
        <span className="inline-block bg-slate-700 text-slate-300 px-2 py-1 rounded text-xs font-medium border border-slate-600/50">
          {log.project}
        </span>
      </td>
      <td className="px-4 py-3 text-xs">{log.task}</td>

      {/* Approval Toggle Column */}
      <td className="px-4 py-3">
        <button
          onClick={() => onToggleApproval(log.id)}
          title={log.status === 'Approved' ? 'Click to unapprove' : 'Click to approve'}
          className={cn(
            "relative inline-flex items-center h-6 w-11 rounded-full transition-colors duration-300 focus:outline-none",
            log.status === 'Approved' ? "bg-emerald-600" : "bg-slate-700"
          )}
        >
          <span className={cn(
            "inline-block w-4 h-4 bg-white rounded-full shadow transition-transform duration-300",
            log.status === 'Approved' ? "translate-x-6" : "translate-x-1"
          )} />
        </button>
      </td>

      <td className="px-4 py-3 text-right space-x-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
        <button onClick={() => setIsEditing(true)} className="text-slate-400 hover:text-blue-500 transition-colors p-1 shrink-0"><Edit2 size={16} /></button>
        <button onClick={() => onDelete(log.id)} className="text-slate-400 hover:text-red-500 transition-colors p-1 shrink-0"><Trash2 size={16} /></button>
      </td>
    </tr>
  );
};

const WorkerCard = ({ worker, isExpanded, onToggle, onUpdateLog, onDeleteLog, onAddTime, onApproveAll, onToggleLogApproval }) => {
  const handleSaveLog = (updatedLog) => onUpdateLog(updatedLog);
  const handleDeleteLog = (logId) => onDeleteLog(logId);

  return (
    <div className={cn(
      "bg-slate-800 border border-slate-700/50 rounded-xl mb-4 overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md",
      "border-l-4", worker.accentColor,
      isExpanded ? "ring-1 ring-slate-600 shadow-md" : ""
    )}>
      {/* Worker Header */}
      <div 
        className="p-5 flex flex-col md:flex-row md:items-center justify-between cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-center gap-4">
          <div>
            <h3 className="text-base font-semibold text-white tracking-tight">{worker.name}</h3>
            <p className="text-xs font-semibold text-slate-400">{worker.role}</p>
          </div>
        </div>

        <div className="flex items-center gap-5 mt-4 md:mt-0" onClick={e => e.stopPropagation()}>
          {worker.unapproved > 0 && (
            <div className="flex items-center gap-1.5 text-red-400 bg-red-900/30 px-3 py-1.5 rounded-full">
              <AlertCircle size={14} className="stroke-[2.5]" />
              <span className="text-xs font-bold">{worker.unapproved} Unapproved</span>
            </div>
          )}
          <label
            className="flex items-center gap-2 cursor-pointer group"
            onClick={(e) => { e.stopPropagation(); if (worker.unapproved > 0) onApproveAll(worker.id); }}
          >
            <input
              type="checkbox"
              readOnly
              checked={worker.unapproved === 0 && worker.days.flatMap(d => d.logs).length > 0}
              className="w-4 h-4 rounded border-slate-700 text-blue-500 bg-slate-900 focus:ring-blue-500 pointer-events-none"
            />
            <span className="text-xs font-bold text-slate-400 group-hover:text-emerald-500 transition-colors">
              {worker.unapproved === 0 ? 'All Approved ✓' : 'Approve All'}
            </span>
          </label>
          <button 
            onClick={(e) => { e.stopPropagation(); onAddTime(worker); }}
            className="bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-colors">
            <Plus size={14} className="stroke-[3]" /> Add Time
          </button>
          <button className="text-slate-500 hover:text-slate-300 p-1">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>

      {/* Summary Row */}
      <div className="px-5 pb-5 pt-0">
        <div className="bg-slate-900/50 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-700/50">
          <div className="flex items-center gap-6 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <Circle size={10} className={cn("fill-current", worker.unapproved > 0 ? "text-red-500" : "text-emerald-500")} />
              <span className="text-sm font-bold text-slate-300">Timesheet Logs</span>
            </div>
          </div>
          <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Regular</p>
              <p className="text-sm font-bold text-white">{worker.summary.regular.toFixed(1)}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Overtime</p>
              <p className="text-sm font-bold text-white">{worker.summary.overtime.toFixed(1)}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-blue-500">Total Hours</p>
              <p className="text-sm font-black text-blue-500">{worker.summary.total.toFixed(1)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-slate-700/50 bg-slate-900/50 px-5 py-6 animate-in slide-in-from-top-4 duration-300 rounded-b-xl">
          <div className="space-y-6">
            {worker.days.map((day, dIdx) => (
              <div key={dIdx}>
                <h4 className="text-sm font-bold text-white mb-4">{day.date}</h4>
                <div className="w-full overflow-x-auto rounded-xl border border-slate-700/50">
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                      <tr className="bg-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <th className="px-4 py-3 border-b border-slate-700/50">Time Type</th>
                        <th className="px-4 py-3 border-b border-slate-700/50">In</th>
                        <th className="px-4 py-3 border-b border-slate-700/50">Out</th>
                        <th className="px-4 py-3 border-b border-slate-700/50">Duration (Hrs)</th>
                        <th className="px-4 py-3 border-b border-slate-700/50">Pay Rates</th>
                        <th className="px-4 py-3 border-b border-slate-700/50 min-w-[150px]">Project</th>
                        <th className="px-4 py-3 border-b border-slate-700/50 min-w-[150px]">Task</th>
                        <th className="px-4 py-3 border-b border-slate-700/50 text-center w-[90px]">Approval</th>
                        <th className="px-4 py-3 border-b border-slate-700/50 text-right w-[100px]">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-slate-300">
                      {day.logs.map((log) => (
                        <LogRow 
                          key={log.id} 
                          log={log} 
                          onSave={handleSaveLog} 
                          onDelete={handleDeleteLog}
                          onToggleApproval={onToggleLogApproval}
                        />
                      ))}
                      {day.logs.length === 0 && (
                        <tr>
                          <td colSpan="9" className="px-4 py-6 text-center text-slate-400 font-medium text-sm">
                            No time logs for this day.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Timesheet = () => {
  const navigate = useNavigate();
  const { staffList, timesheetLogs, addTimesheetLog, updateTimesheetLog, deleteTimesheetLog } = useAppContext();
  const [expandedWorkerId, setExpandedWorkerId] = useState(null);
  const [addTimeWorker, setAddTimeWorker] = useState(null); // controls modal

  // Flexible Date Range Picker Logic
  const todayDate = new Date();
  const getStartOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
  const getEndOfMonth = (d) => new Date(d.getFullYear(), d.getMonth() + 1, 0);

  const [dateRange, setDateRange] = useState({
    start: getStartOfMonth(todayDate),
    end: getEndOfMonth(todayDate)
  });
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [rangeType, setRangeType] = useState('This Month');
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const formatDisplayDate = (dateOb) => dateOb.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const formatShortDate = (dateOb) => dateOb.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  // Duration in days
  const getRangeDuration = (start, end) => Math.round((end - start) / (1000 * 60 * 60 * 24));

  const shiftRange = (direction) => {
    const durationDays = getRangeDuration(dateRange.start, dateRange.end) + 1;
    setDateRange(prev => {
      const newStart = new Date(prev.start);
      newStart.setDate(newStart.getDate() + (direction * durationDays));
      const newEnd = new Date(prev.end);
      newEnd.setDate(newEnd.getDate() + (direction * durationDays));
      return { start: newStart, end: newEnd };
    });
    setRangeType('Custom Range');
  };

  const applyQuickRange = (type) => {
    const now = new Date();
    setRangeType(type);
    setIsDatePickerOpen(false);

    if (type === 'This Week') {
      const start = new Date(now);
      start.setDate(now.getDate() - now.getDay());
      const end = new Date(now);
      end.setDate(start.getDate() + 6);
      setDateRange({ start, end });
    } else if (type === 'Last Week') {
      const start = new Date(now);
      start.setDate(now.getDate() - now.getDay() - 7);
      const end = new Date(now);
      end.setDate(start.getDate() + 6);
      setDateRange({ start, end });
    } else if (type === 'This Month') {
      setDateRange({ start: getStartOfMonth(now), end: getEndOfMonth(now) });
    } else if (type === 'Last Month') {
      const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      setDateRange({ start: getStartOfMonth(prev), end: getEndOfMonth(prev) });
    }
  };

  const applyCustomRange = () => {
    if (customStart && customEnd) {
      const s = new Date(customStart + "T00:00:00");
      const e = new Date(customEnd + "T23:59:59");
      if (s <= e) {
        setDateRange({ start: s, end: e });
        setRangeType('Custom Range');
        setIsDatePickerOpen(false);
      }
    }
  };

  // Merge staffList + timesheetLogs → computedWorkers
  const computedWorkers = useMemo(() => {
    const accents = ['border-l-pink-500','border-l-cyan-500','border-l-purple-500','border-l-orange-500','border-l-emerald-500'];
    return staffList.map((staff, idx) => {
      const logs = timesheetLogs.filter(l => {
        if (l.workerId !== staff.id) return false;
        const logDate = new Date(l.date);
        logDate.setHours(0,0,0,0);
        const sDate = new Date(dateRange.start);
        sDate.setHours(0,0,0,0);
        const eDate = new Date(dateRange.end);
        eDate.setHours(23,59,59,999);
        return logDate >= sDate && logDate <= eDate;
      });
      let reg = 0, ot = 0, paid = 0, unapproved = 0;
      const daysMap = {};
      logs.forEach(l => {
        const dur = parseFloat(l.duration) || 0;
        if (l.type === 'Regular') reg += dur; else ot += dur;
        paid += dur * l.rate;
        if (l.status === 'Unapproved') unapproved++;
        if (!daysMap[l.date]) daysMap[l.date] = [];
        daysMap[l.date].push(l);
      });
      const days = Object.keys(daysMap).map(date => ({ date, logs: daysMap[date] }));
      return { ...staff, accentColor: accents[idx % accents.length], unapproved, days, summary: { regular: reg, overtime: ot, total: reg + ot, paid } };
    });
  }, [staffList, timesheetLogs]);

  // Global vs Local KPIS
  const kpis = useMemo(() => {
    if (expandedWorkerId) {
      const w = computedWorkers.find(cw => cw.id === expandedWorkerId);
      if (w) return w.summary;
    }
    // Global calculation
    let reg = 0, ot = 0, total = 0, paid = 0;
    computedWorkers.forEach(w => {
      reg += w.summary.regular;
      ot += w.summary.overtime;
      total += w.summary.total;
      paid += w.summary.paid;
    });
    return { regular: reg, overtime: ot, total, paid };
  }, [computedWorkers, expandedWorkerId]);

  const summaryCards = [
    { label: "Regular", value: `${kpis.regular.toFixed(1)} hrs`, colorClass: "bg-slate-800 shadow-sm", textClass: "text-blue-500", borderClass: "border-slate-700/50" },
    { label: "Overtime", value: `${kpis.overtime.toFixed(1)} hrs`, colorClass: "bg-slate-800 shadow-sm", textClass: "text-orange-500", borderClass: "border-slate-700/50" },
    { label: "Total Hours", value: `${kpis.total.toFixed(1)} hrs`, colorClass: "bg-slate-800 shadow-sm", textClass: "text-purple-500", borderClass: "border-slate-700/50" },
    { label: "Total Paid", value: `$${kpis.paid.toFixed(2)}`, colorClass: "bg-slate-800 shadow-sm", textClass: "text-emerald-500", borderClass: "border-slate-700/50" },
  ];

  const handleUpdateLog  = (updatedLog) => updateTimesheetLog(updatedLog);
  const handleDeleteLog   = (logId)      => deleteTimesheetLog(logId);
  const handleAddLog      = (logData)    => addTimesheetLog(logData);

  // Approve All handler
  const handleApproveAll = (workerId) => {
    timesheetLogs
      .filter(l => l.workerId === workerId && l.status === 'Unapproved')
      .forEach(l => updateTimesheetLog({ ...l, status: 'Approved' }));
  };

  // Part 2: Individual row toggle — flips Approved ↔ Unapproved
  const handleToggleLogApproval = (logId) => {
    const log = timesheetLogs.find(l => l.id === logId);
    if (log) {
      updateTimesheetLog({ ...log, status: log.status === 'Approved' ? 'Unapproved' : 'Approved' });
    }
  };

  return (
    <div className="min-h-screen p-4 lg:p-8 font-sans space-y-6 animate-in fade-in duration-500 pb-20">
      {/* 1. Top Header & Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-700/50 text-slate-200">
        
        {/* Left: Search input with Cyan Glow Focus */}
        <div className="relative w-full lg:w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 z-10" />
          <input 
            type="text" 
            placeholder="Search team member..." 
            className="w-full bg-slate-900 border border-slate-700 text-sm rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-4 focus:ring-cyan-500/30 focus:shadow-[0_0_15px_rgba(34,211,238,0.3)] focus:border-cyan-400 transition-all text-white placeholder:text-slate-500 font-medium relative"
          />
        </div>

        {/* Center: Pay Period date selector (Interactive Dropdown) */}
        <div className="flex items-center gap-4 relative z-40">
          <button onClick={() => shiftRange(-1)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-700 active:scale-95 text-slate-400 transition-all cursor-pointer">
            <ChevronLeft size={18} />
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-700 flex flex-col items-center min-w-[220px] transition-colors cursor-pointer"
            >
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Pay Period • {rangeType}</span>
              <span className="text-sm font-bold text-white">{formatDisplayDate(dateRange.start)} - {formatDisplayDate(dateRange.end)}</span>
            </button>

            {/* Dropdown Popover */}
            {isDatePickerOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsDatePickerOpen(false)} />
                <div className="absolute top-14 left-1/2 -translate-x-1/2 w-80 bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 rounded-2xl p-4 z-50 flex flex-col gap-4 animate-in slide-in-from-top-2">
                  
                  {/* Quick Selects */}
                  <div className="grid grid-cols-2 gap-2">
                    {['This Week', 'Last Week', 'This Month', 'Last Month'].map(type => (
                      <button 
                        key={type}
                        onClick={() => applyQuickRange(type)}
                        className={cn("px-3 py-2 rounded-xl text-xs font-bold transition-all", 
                          rangeType === type ? "bg-blue-600 text-white shadow-md shadow-blue-200" : "bg-slate-50 text-slate-600 hover:bg-slate-100")}
                      >
                        {type}
                      </button>
                    ))}
                  </div>

                  <div className="h-px bg-slate-100 w-full" />

                  {/* Custom Range */}
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Custom Range</span>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                         <input type="date" value={customStart} onChange={e => setCustomStart(e.target.value)}
                           className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-700 outline-none focus:border-blue-400" />
                         <span className="text-slate-300">-</span>
                         <input type="date" value={customEnd} onChange={e => setCustomEnd(e.target.value)}
                           className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-700 outline-none focus:border-blue-400" />
                      </div>
                      <button onClick={applyCustomRange} className="w-full bg-slate-800 hover:bg-slate-900 text-white rounded-lg py-2 text-xs font-bold transition-colors">
                        Apply Custom Range
                      </button>
                    </div>
                  </div>

                </div>
              </>
            )}
          </div>

          <button onClick={() => shiftRange(1)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 active:scale-95 text-slate-500 transition-all cursor-pointer">
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Right: Controls (Avatar Removed) */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200 hide-mobile md:flex">
            <span className="text-xs font-bold text-slate-500 px-2">Payroll Mode</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <button 
            onClick={() => navigate('/admin/settings')} 
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-cyan-100 hover:text-cyan-600 hover:border-cyan-200 transition-colors cursor-pointer"
            title="Settings"
          >
            <Settings size={18} />
          </button>
          <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors">
            <HelpCircle size={18} />
          </button>
        </div>
      </div>

      {/* 2. Sub-Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-2">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-black text-white tracking-tight">Logged Time <span className="text-slate-400 font-medium">{formatShortDate(dateRange.start)} - {formatShortDate(dateRange.end)}</span></h2>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white text-sm font-bold flex items-center gap-2 transition-all shadow-md">
            <Download size={16} /> Download CSV
          </button>
        </div>
      </div>

      {/* 3. Dynamic Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => (
          <div key={idx} className={cn(
            "p-6 rounded-3xl border shadow-sm transition-all duration-500 animate-in fade-in slide-in-from-bottom-2",
            card.colorClass, card.borderClass
          )}>
            <div className="space-y-2">
               <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 opacity-80">{card.label}</span>
               <h3 className={cn("text-3xl font-black tracking-tight drop-shadow-sm", card.textClass)}>
                 {card.value}
               </h3>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mt-2">
                 {expandedWorkerId 
                   ? `Viewing: ${computedWorkers.find(w => w.id === expandedWorkerId)?.name}` 
                   : 'Viewing: All Staff'}
               </span>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Worker Details Section */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-lg font-black text-white tracking-tight">Worker Details</h3>
          <span className="text-xs font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md">{computedWorkers.length} Members</span>
        </div>
        <div className="space-y-4">
          {computedWorkers.map((worker) => (
             <WorkerCard 
                key={worker.id} 
                worker={worker} 
                isExpanded={expandedWorkerId === worker.id}
                onToggle={() => setExpandedWorkerId(prev => prev === worker.id ? null : worker.id)}
                onUpdateLog={handleUpdateLog}
                onDeleteLog={handleDeleteLog}
                onAddTime={setAddTimeWorker}
                onApproveAll={handleApproveAll}
                onToggleLogApproval={handleToggleLogApproval}
             />
          ))}
        </div>
      </div>

      {/* Add Time Modal */}
      {addTimeWorker && (
        <AddTimeModal
          worker={addTimeWorker}
          onClose={() => setAddTimeWorker(null)}
          onSave={handleAddLog}
        />
      )}
    </div>
  );
};

export default Timesheet;
