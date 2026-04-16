import React, { useState, useEffect } from 'react';
import { Search, Plus, MoreHorizontal, Calendar, User, Flag, CheckCircle2, Clock, PlayCircle, PlusCircle, Edit2, Trash2, ArrowLeft, ArrowUpRight } from 'lucide-react';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { cn } from '../../lib/utils';
import TaskForm from './TaskForm';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/tasks', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.map(task => ({
    ...task,
    assigneeName: task.assignedTo ? task.assignedTo.fullName : 'Unassigned',
    dueDateFormatted: new Date(task.updatedAt).toLocaleDateString() // Using updatedAt as a proxy for deadline if there's no deadline field
  })).filter(task => {
    const searchTarget = task.title + ' ' + task.assigneeName;
    const matchesSearch = searchTarget.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAdd = () => {
    setCurrentTask(null);
    setIsFormOpen(true);
  };

  const handleEdit = (task) => {
    setCurrentTask(task);
    setIsFormOpen(true);
  };

  const handleSave = async (formData) => {
    try {
      const token = localStorage.getItem('token');
      if (currentTask) {
        const res = await fetch(`http://localhost:5000/api/tasks/${currentTask.id}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
        if (res.ok) fetchTasks();
      } else {
        const res = await fetch('http://localhost:5000/api/tasks', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
        if (res.ok) fetchTasks();
      }
      setIsFormOpen(false);
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Terminate this task assignment?')) {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchTasks();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return <Clock size={14} className="text-amber-500" />;
      case 'In Progress': return <PlusCircle size={14} className="text-blue-500" />;
      case 'Completed': return <CheckCircle2 size={14} className="text-emerald-500" />;
      default: return null;
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'In Progress': return 'primary';
      case 'Completed': return 'success';
      default: return 'neutral';
    }
  };

  const getPriorityVariant = (priority) => {
    switch (priority) {
      case 'High':
      case 'Critical': return 'danger';
      case 'Medium': return 'warning';
      case 'Low': return 'neutral';
      default: return 'neutral';
    }
  };

  const headers = ['Task Descriptor', 'Node Assignment', 'Deadline', 'Status', 'Priority', 'Actions'];

  const renderRow = (task) => (
    <>
      <td className="px-5 py-5">
        <div className="flex flex-col gap-1">
          <span className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors uppercase tracking-tight">{task.title}</span>
          <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-widest leading-none">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-200"></span>
            Task #{task.id}
          </span>
        </div>
      </td>
      <td className="px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 border border-blue-100 bg-blue-50/50 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-sm shadow-sm">
            {task.assigneeName !== 'Unassigned' ? task.assigneeName.split(' ').map(n => n[0]).join('') : '?'}
          </div>
          <span className="text-slate-700 font-bold text-sm">{task.assigneeName}</span>
        </div>
      </td>
      <td className="px-5 py-5">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-tight">
          <Calendar size={14} className="text-blue-400" />
          {task.dueDateFormatted}
        </div>
      </td>
      <td className="px-5 py-5">
        <Badge variant={getStatusVariant(task.status)} className="font-black text-[10px] uppercase tracking-[0.1em] py-1.5 pl-3 pr-4 flex items-center gap-2 shadow-sm ring-1 ring-white">
          {getStatusIcon(task.status)}
          {task.status}
        </Badge>
      </td>
      <td className="px-5 py-5">
        <Badge variant={getPriorityVariant(task.priority)} className="font-black border-none uppercase tracking-[0.2em] text-[9px] bg-white ring-1 ring-slate-100 shadow-sm px-3 py-1.5">
          {task.priority || 'Medium'}
        </Badge>
      </td>
      <td className="px-5 py-5">
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
          <Button variant="ghost" size="icon" className="w-9 h-9 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl" onClick={() => handleEdit(task)}>
            <Edit2 size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="w-9 h-9 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl" onClick={() => handleDelete(task.id)}>
            <Trash2 size={16} />
          </Button>
        </div>
      </td>
    </>
  );

  if (isFormOpen) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center pt-8 animate-in fade-in slide-in-from-top-4">
        <div className="w-full max-w-xl mb-8">
           <Button 
            variant="ghost" 
            className="group flex items-center gap-2 text-slate-500 font-black uppercase tracking-widest text-xs px-0 hover:bg-transparent"
            onClick={() => setIsFormOpen(false)}
           >
             <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
             Back to listing
           </Button>
        </div>
        <TaskForm 
          task={currentTask} 
          onSave={handleSave} 
          onCancel={() => setIsFormOpen(false)} 
        />
      </div>
    );
  }

  const statusCounts = {
    Pending: tasks.filter(t => t.status === 'Pending').length,
    'In Progress': tasks.filter(t => t.status === 'In Progress').length,
    Completed: tasks.filter(t => t.status === 'Completed').length,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none uppercase">Workflow Logic</h1>
          <p className="text-slate-500 font-semibold mt-3 flex items-center gap-2 italic">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(79,70,229,0.8)] animate-pulse"></span>
            Interface Module 3.1 - Operational Task Control
          </p>
        </div>
        <Button 
            onClick={handleAdd}
            className="flex items-center gap-2 px-8 py-4 font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-blue-100 bg-blue-600 text-white transform hover:scale-[1.02] transition-all rounded-2xl"
        >
          <PlusCircle size={18} />
          New Task Packet
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {['Pending', 'In Progress', 'Completed', 'All'].map((status) => (
           <Card 
            key={status} 
            className={cn(
                "p-6 border-none shadow-xl shadow-slate-100/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between h-32 relative overflow-hidden",
                statusFilter === status ? "ring-2 ring-blue-500 bg-white" : "bg-white/80 backdrop-blur-sm",
                status === 'All' ? "bg-blue-600 text-white shadow-blue-100" : ""
            )}
            onClick={() => setStatusFilter(status)}
           >
               <div className="flex justify-between items-start relative z-10">
                   <h3 className={cn("text-[10px] font-black uppercase tracking-[0.2em]", status === 'All' ? "text-blue-100" : "text-slate-400")}>{status}</h3>
                   {status !== 'All' && <span className="p-1 px-2 rounded-md bg-slate-50 text-blue-600 text-[10px] font-black">{statusCounts[status]} Nodes</span>}
               </div>
               <div className="relative z-10">
                   <p className={cn("text-3xl font-black tracking-tighter", status === 'All' ? "text-white" : "text-slate-900")}>
                    {status === 'All' ? tasks.length : statusCounts[status]}
                    <span className="text-xs font-bold ml-1 opacity-50">{status === 'All' ? 'Total' : 'Item(s)'}</span>
                   </p>
               </div>
               {status === 'All' && <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4"><ArrowUpRight size={80} /></div>}
           </Card>
        ))}
      </div>

      <Card className="p-0 border-none shadow-2xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-md">
        <div className="p-8 border-b border-slate-50 flex flex-col lg:flex-row gap-6">
          <div className="flex-1 max-w-xl">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 px-1">Task Intelligence Query</p>
            <Input 
              placeholder="Search by task identity or assignee..." 
              icon={Search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-50/50 border-none h-14 font-bold shadow-inner placeholder:text-slate-300 rounded-2xl"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex flex-col gap-2 w-full sm:w-auto">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Current Sync Status</p>
                <div className="flex items-center bg-slate-100/50 rounded-2xl p-1.5 h-14 border border-slate-50">
                {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={cn(
                            "px-6 h-full text-[10px] font-black rounded-xl transition-all uppercase tracking-widest flex items-center justify-center",
                            statusFilter === status 
                            ? "bg-white text-blue-700 shadow-xl shadow-blue-100/50" 
                            : "text-slate-400 hover:text-blue-400"
                        )}
                    >
                        {status === 'In Progress' ? 'Syncing' : status}
                    </button>
                ))}
                </div>
            </div>
          </div>
        </div>

        <div className="p-4 relative min-h-[200px]">
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white/50 z-20">
              <div className="w-8 h-8 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin"></div>
            </div>
          ) : (
            <Table 
              headers={headers}
              data={filteredTasks}
              renderRow={renderRow}
              className="border-none shadow-none rounded-none"
            />
          )}
        </div>
        
        <div className="p-8 border-t border-slate-100 flex items-center justify-between bg-white">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em]">
            Sync Engine active • <span className="text-blue-600">{filteredTasks.length}</span> packets in current view
          </p>
          <div className="flex gap-4">
             <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real-time</span>
             </div>
             <Button variant="secondary" className="font-bold text-[10px] uppercase tracking-widest py-2 px-6 rounded-xl shadow-none border-slate-100 transition-colors hover:bg-slate-50">Export Schema</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TasksPage;
