import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, MoreHorizontal, Calendar, 
  Flag, CheckCircle2, Clock, PlusCircle, 
  Filter, MessageSquare, ArrowRight, X, FileText, Upload, Save
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { cn } from '../../lib/utils';
import { useAppContext } from '../../contexts/AppContext';

const ProjectsPage = () => {
  const { staffList } = useAppContext();
  
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const fileInputRef = React.useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/projects', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      // Map properties to match what the component expects
      const formattedData = data.map(p => ({
        id: p.id,
        taskName: p.name,
        assignedTo: p.client?.name || 'Unassigned',
        initial: p.client?.name ? p.client.name.charAt(0) : 'U',
        priority: 'Medium', // Or real priority if implemented
        status: p.status,
        dueDate: 'TBD'
      }));
      setProjects(formattedData);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 10 * 1024 * 1024) {
      setSelectedFile(file);
    } else if (file) {
      alert("File is larger than 10MB limit.");
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.taskName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'To Do': return <Clock size={14} className="text-slate-500" />;
      case 'Doing': return <PlusCircle size={14} className="text-blue-500" />;
      case 'Completed': return <CheckCircle2 size={14} className="text-emerald-500" />;
      case 'Overdue': return <X size={14} className="text-red-500" />;
      default: return null;
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'To Do': return 'neutral';
      case 'Doing': return 'primary';
      case 'Completed': return 'success';
      case 'Overdue': return 'danger';
      default: return 'neutral';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-red-600 bg-red-50 ring-red-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 ring-amber-100';
      case 'Low': return 'text-emerald-600 bg-emerald-50 ring-emerald-100';
      default: return 'text-slate-600 bg-slate-50 ring-slate-100';
    }
  };

  const getPriorityIconColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-red-500';
      case 'Medium': return 'text-amber-500';
      case 'Low': return 'text-emerald-500';
      default: return 'text-slate-500';
    }
  };

  const toggleSelect = (id) => {
    setSelectedProjects(prev => prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedProjects.length === filteredProjects.length) {
      setSelectedProjects([]);
    } else {
      setSelectedProjects(filteredProjects.map(p => p.id));
    }
  };

  const TableHeader = () => (
    <tr>
      <th className="px-5 py-4 bg-slate-900/50 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider rounded-tl-xl border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <input 
            type="checkbox" 
            checked={selectedProjects.length === filteredProjects.length && filteredProjects.length > 0}
            onChange={toggleSelectAll}
            className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-purple-600 focus:ring-purple-600 cursor-pointer" 
          />
          Task
        </div>
      </th>
      <th className="px-5 py-4 bg-slate-900/50 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-700/50">Assigned to</th>
      <th className="px-5 py-4 bg-slate-900/50 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-700/50">Priority</th>
      <th className="px-5 py-4 bg-slate-900/50 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-700/50">Status</th>
      <th className="px-5 py-4 bg-slate-900/50 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-700/50">Due Date</th>
      <th className="px-5 py-4 bg-slate-900/50 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-700/50">View Project</th>
      <th className="px-5 py-4 bg-slate-900/50 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider rounded-tr-xl border-b border-slate-700/50"></th>
    </tr>
  );

  const TableRow = ({ data }) => {
    const toggleSelect = (id) => {
      setSelectedProjects(prev => prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]);
    };
    return (
    <tr className="group border-b border-slate-700/50 last:border-none hover:bg-slate-700/50 transition-colors">
      <td className="px-5 py-4 border-b border-slate-700/50 group-hover:bg-slate-700/50 transition-colors text-slate-200">
        <div className="flex items-center gap-3">
          <input 
            type="checkbox" 
            checked={selectedProjects.includes(data.id)}
            onChange={() => toggleSelect(data.id)}
            className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-purple-600 focus:ring-purple-600 cursor-pointer" 
          />
          <button className="text-left bg-slate-800 hover:bg-slate-700 border border-slate-700/50 hover:border-slate-600 transition-all px-3 py-1.5 rounded-lg active:scale-95 group/btn">
            <span className="font-semibold text-slate-200 group-hover/btn:text-purple-400">{data.taskName}</span>
          </button>
        </div>
      </td>
      <td className="px-5 py-4 border-b border-slate-700/50 group-hover:bg-slate-700/50 transition-colors text-slate-200">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-300">
           <div className="w-7 h-7 bg-purple-900/30 text-purple-400 rounded-full flex items-center justify-center font-bold text-xs ring-2 ring-slate-800">
              {data.initial}
           </div>
           {data.assignedTo}
        </div>
      </td>
      <td className="px-5 py-4 border-b border-slate-700/50 group-hover:bg-slate-700/50 transition-colors text-slate-200">
        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold ring-1", getPriorityColor(data.priority))}>
          <Flag size={12} className={getPriorityIconColor(data.priority)} />
          {data.priority}
        </span>
      </td>
      <td className="px-5 py-4 border-b border-slate-700/50 group-hover:bg-slate-700/50 transition-colors text-slate-200">
        <Badge variant={getStatusVariant(data.status)} className="font-bold text-[11px] py-1 px-3 flex items-center gap-1.5 shadow-sm ring-1 ring-slate-700/50 inline-flex w-fit">
          {getStatusIcon(data.status)}
          {data.status}
        </Badge>
      </td>
      <td className="px-5 py-4 border-b border-slate-700/50 group-hover:bg-slate-700/50 transition-colors text-slate-200">
        <span className="text-sm font-bold text-slate-300">{data.dueDate}</span>
      </td>
      <td className="px-5 py-4 border-b border-slate-700/50 group-hover:bg-slate-700/50 transition-colors text-slate-200">
        <div className="flex items-center gap-2">
          <button className="text-xs font-bold text-purple-400 hover:text-white bg-purple-900/30 hover:bg-purple-600 border border-purple-500/30 px-3 py-1.5 rounded-lg transition-all flex items-center gap-2 active:scale-95 group/btn2 shrink-0">
             Open Project <ArrowRight size={14} className="group-hover/btn2:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => setDocModalOpen(true)}
            className="text-xs font-bold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/50 px-2 py-1.5 rounded-lg transition-all flex items-center gap-1.5 active:scale-95 shrink-0"
            title="Project Documents"
          >
             <FileText size={14} /> Doc
          </button>
        </div>
      </td>
      <td className="px-5 py-4 border-b border-slate-700/50 group-hover:bg-slate-700/50 transition-colors text-right">
        <button className="text-slate-500 hover:text-slate-300 p-1 rounded-md hover:bg-slate-700 transition-colors">
           <MoreHorizontal size={18} />
        </button>
      </td>
    </tr>
  )};

  return (
    <div className="w-full max-w-full overflow-hidden px-4 lg:px-8 space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 relative pb-20">
      
      {/* Header section */}
      <div className="w-full flex items-center justify-between gap-4">
        
        {/* Search Bar - Shrink 0 */}
        <div className="relative w-full md:w-64 shrink-0">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all shadow-sm"
          />
        </div>
        
        {/* Middle Filters (Scrollable Wrapper) */}
        <div className="flex-1 overflow-x-auto whitespace-nowrap hide-scrollbar flex items-center gap-2">
          
          <div className="flex items-center gap-2 shrink-0">
            {[
              { label: 'To Do', count: 12 }, 
              { label: 'In Progress', count: 24 }, 
              { label: 'Completed', count: 20 }, 
              { label: 'Overdue', count: 4 }, 
              { label: 'All', count: 60 }
            ].map((tab) => (
              <button
                key={tab.label}
                onClick={() => setStatusFilter(tab.label === 'In Progress' ? 'Doing' : tab.label)}
                className={cn(
                  "px-4 py-1.5 text-sm font-bold flex items-center gap-2 rounded-lg transition-all whitespace-nowrap shrink-0",
                  (statusFilter === tab.label || (statusFilter === 'Doing' && tab.label === 'In Progress'))
                    ? "bg-slate-700 text-white shadow-sm ring-1 ring-slate-600" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                )}
              >
                {tab.label} <span className="text-xs bg-slate-800 px-1.5 py-0.5 rounded-md text-slate-400 font-bold">{tab.count}</span>
              </button>
            ))}
          </div>

          <button className="flex shrink-0 items-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-700 transition-colors">
            Assignee <Filter size={16} className="text-slate-400" />
          </button>
          <button className="flex shrink-0 items-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-700 transition-colors">
            Priority <Filter size={16} className="text-slate-400" />
          </button>

        </div>

        {/* Right Action - Shrink 0 */}
        <button onClick={() => setCreateModalOpen(true)} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-[0_0_15px_rgba(147,51,234,0.3)] transition-all active:scale-95 shrink-0">
          <Plus size={18} strokeWidth={3} /> Create Project
        </button>
      </div>

      {/* Summary Cards */}
      <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex flex-col justify-start">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Low Priority</span>
          <span className="text-3xl font-bold text-white tracking-tight">42</span>
        </div>
        <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex flex-col justify-start">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Medium Priority</span>
          <span className="text-3xl font-bold text-white tracking-tight">64</span>
        </div>
        <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex flex-col justify-start">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">High Priority</span>
          <span className="text-3xl font-bold text-white tracking-tight">12</span>
        </div>
        
        <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex flex-col justify-start">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Projects</span>
          <span className="text-3xl font-bold text-white tracking-tight">120</span>
        </div>
        <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex flex-col justify-start">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Done</span>
          <span className="text-3xl font-bold text-white tracking-tight">220</span>
        </div>
        <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex flex-col justify-start">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Overdue</span>
          <span className="text-3xl font-bold text-white tracking-tight">28</span>
        </div>
      </div>

      {/* Main Table */}
      <div className="p-0 border border-slate-700 shadow-sm rounded-xl overflow-hidden bg-slate-800">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-max border-collapse">
            <thead>
              <TableHeader />
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="px-5 py-8 text-center text-slate-400 font-medium">
                    <div className="flex justify-center mb-2">
                       <div className="w-8 h-8 rounded-full border-4 border-blue-200 border-t-purple-600 animate-spin"></div>
                    </div>
                    Loading projects...
                  </td>
                </tr>
              ) : filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-5 py-8 text-center text-slate-400 font-medium">
                    No projects found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredProjects.map(project => <TableRow key={project.id} data={project} />)
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Chat Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center shadow-xl shadow-purple-600/30 hover:bg-purple-700 transition-all active:scale-95 z-50">
         <MessageSquare size={24} fill="currentColor" className="text-purple-600 bg-white rounded-sm p-0.5" />
      </button>

      {/* Documents Modal */}
      {docModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-in slide-in-from-bottom-4">
            <div className="p-5 border-b border-slate-700 flex justify-between items-center bg-slate-800">
              <h3 className="font-semibold text-white flex items-center gap-2"><FileText size={18} className="text-purple-500" /> Project Documents</h3>
              <button onClick={() => { setDocModalOpen(false); setSelectedFile(null); }} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <input type="file" accept=".pdf,.docx" className="hidden" ref={fileInputRef} onChange={handleFileSelect} />
              <div 
                className="border-2 border-dashed border-slate-600 bg-slate-900/50 hover:bg-slate-800 hover:border-purple-500 cursor-pointer transition-colors rounded-xl p-8 text-center flex flex-col items-center justify-center group"
                onClick={() => !selectedFile && fileInputRef.current.click()}
              >
                {!selectedFile ? (
                  <>
                    <Upload size={32} className="text-slate-400 mb-3 group-hover:text-purple-500 transition-colors" />
                    <span className="text-sm font-medium text-slate-300">Click to upload doc</span>
                    <span className="text-xs text-slate-500 mt-1">PDF, DOCX up to 10MB</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={32} className="text-emerald-500 mb-3" />
                    <span className="text-sm font-medium text-slate-300 truncate w-full px-2" title={selectedFile.name}>{selectedFile.name}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedFile(null); fileInputRef.current.value = null; }}
                      className="mt-3 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors"
                    >
                      Remove
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Project Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200 py-10">
          <div className="bg-slate-800 border border-slate-700 shadow-2xl rounded-xl w-full max-w-4xl flex flex-col max-h-[100%] animate-in zoom-in-95">
            {/* Header */}
            <div className="p-5 border-b border-slate-700 flex justify-between items-center bg-slate-800 rounded-t-xl z-10 shrink-0">
              <h2 className="text-xl font-bold text-white">Create New Project</h2>
              <button onClick={() => setCreateModalOpen(false)} className="p-1 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-slate-800 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent">
              
              {/* Project Details */}
              <fieldset className="bg-slate-800/50 p-6 rounded-xl border border-slate-600 shadow-sm">
                <legend className="bg-slate-800 border border-slate-600 text-purple-400 font-bold uppercase tracking-wider text-xs px-3 py-0.5 rounded-full mb-1 ml-2">Project Details</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                  <div className="md:col-span-2">
                    <label className="block text-slate-300 text-sm font-medium mb-1">Project Name</label>
                    <input type="text" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="Enter project name..." />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-slate-300 text-sm font-medium mb-1">Project Description</label>
                    <textarea rows="3" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none [color-scheme:dark]" placeholder="Describe the project..." />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Project Category</label>
                    <select className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]">
                      <option value="">Select Category...</option>
                      <option>Web Development</option>
                      <option>AI / Machine Learning</option>
                      <option>Mobile App</option>
                      <option>Design</option>
                      <option>Marketing</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-1">Start Date</label>
                      <input type="date" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" />
                    </div>
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-1">End Date</label>
                      <input type="date" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" />
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Team Details */}
              <fieldset className="bg-slate-800/50 p-6 rounded-xl border border-slate-600 shadow-sm">
                <legend className="bg-slate-800 border border-slate-600 text-purple-400 font-bold uppercase tracking-wider text-xs px-3 py-0.5 rounded-full mb-1 ml-2">Team Details</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Team Name</label>
                    <input type="text" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="E.g., Alpha Team" />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Number of Members</label>
                    <input type="number" min="1" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="1" />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Member Names / Roles</label>
                    <select multiple className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark] h-24">
                      {staffList?.map(staff => (
                        <option key={staff.id} value={staff.id}>{staff.name} - {staff.role}</option>
                      ))}
                    </select>
                    <span className="text-[10px] text-slate-500 mt-1 block">Hold Ctrl/Cmd to select multiple</span>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Team Leader</label>
                    <select className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]">
                      <option value="">Select Leader...</option>
                      {staffList?.map(staff => (
                        <option key={staff.id} value={staff.id}>{staff.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* Technical Details */}
              <fieldset className="bg-slate-800/50 p-6 rounded-xl border border-slate-600 shadow-sm">
                <legend className="bg-slate-800 border border-slate-600 text-purple-400 font-bold uppercase tracking-wider text-xs px-3 py-0.5 rounded-full mb-1 ml-2">Technical Details</legend>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-2">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Technologies Used</label>
                    <select multiple className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark] h-24">
                      {['React', 'Angular', 'Vue', 'Java', 'Python', 'Node.js', 'Go', 'PHP'].map(tech => (
                        <option key={tech} value={tech}>{tech}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Tools / Software Used</label>
                    <textarea rows="3" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none [color-scheme:dark]" placeholder="Figma, Docker, AWS..." />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Complexity Level</label>
                    <select className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]">
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* Resources */}
              <fieldset className="bg-slate-800/50 p-6 rounded-xl border border-slate-600 shadow-sm">
                <legend className="bg-slate-800 border border-slate-600 text-purple-400 font-bold uppercase tracking-wider text-xs px-3 py-0.5 rounded-full mb-1 ml-2">Resources</legend>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-2">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">GitHub Repository</label>
                    <input type="url" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="https://github.com/..." />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Demo Video Link</label>
                    <input type="url" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="https://youtube.com/..." />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Documentation Upload</label>
                    <input type="file" accept=".pdf,.doc,.docx" className="w-full bg-slate-900 border border-slate-700 text-slate-400 rounded-lg px-3 py-1.5 text-sm file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-slate-700 file:text-slate-300 hover:file:bg-slate-600 file:cursor-pointer cursor-pointer transition-all" />
                  </div>
                </div>
              </fieldset>

              {/* Status & Progress */}
              <fieldset className="bg-slate-800/50 p-6 rounded-xl border border-slate-600 shadow-sm">
                <legend className="bg-slate-800 border border-slate-600 text-purple-400 font-bold uppercase tracking-wider text-xs px-3 py-0.5 rounded-full mb-1 ml-2">Status & Progress</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-1">Current Status</label>
                      <select className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]">
                        <option>Not Started</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-1">Progress (%)</label>
                      <input type="number" min="0" max="100" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="0" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Challenges Faced</label>
                    <textarea rows="2" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none [color-scheme:dark]" placeholder="List any bottlenecks..." />
                  </div>
                </div>
              </fieldset>

              {/* Contact Info */}
              <fieldset className="bg-slate-800/50 p-6 rounded-xl border border-slate-600 shadow-sm">
                <legend className="bg-slate-800 border border-slate-600 text-purple-400 font-bold uppercase tracking-wider text-xs px-3 py-0.5 rounded-full mb-1 ml-2">Contact Info</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Primary Email</label>
                    <input type="email" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="admin@company.com" />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1">Phone Number</label>
                    <input type="tel" className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all [color-scheme:dark]" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
              </fieldset>
              
            </div>

            {/* Footer Buttons */}
            <div className="p-5 border-t border-slate-700 bg-slate-800/50 flex justify-end gap-3 rounded-b-xl shrink-0">
              <button 
                onClick={() => setCreateModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-bold text-sm bg-transparent text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setCreateModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-purple-600 hover:bg-purple-500 border-none shadow-[0_0_15px_rgba(147,51,234,0.3)] active:scale-95 transition-all flex items-center gap-2"
              >
                <Save size={16} /> Save Project
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProjectsPage;
