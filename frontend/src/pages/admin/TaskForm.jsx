import React, { useState, useEffect } from 'react';
import { X, Save, Calendar, User, Flag, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

const TaskForm = ({ task, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    assignee: '',
    dueDate: '',
    status: 'Pending',
    priority: 'Medium'
  });

  useEffect(() => {
    if (task) {
      setFormData(task);
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim() && formData.assignee.trim()) {
      onSave(formData);
    }
  };

  return (
    <Card className="max-w-xl mx-auto border-none shadow-2xl p-0 overflow-hidden rounded-3xl animate-in zoom-in duration-300">
      <div className="bg-blue-600 p-8 text-white relative">
        <button 
          onClick={onCancel}
          className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <X size={24} />
        </button>
        <h2 className="text-3xl font-black tracking-tight">{task ? 'Edit Task Node' : 'Initialize New Task'}</h2>
        <p className="text-blue-100 font-bold text-sm mt-2 uppercase tracking-widest leading-none flex items-center gap-2">
            <CheckCircle2 size={14} /> Workflow Management System
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-white">
        <Input 
          label="Task Description"
          placeholder="e.g. Implement OAuth2 flow"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          className="h-12 font-semibold bg-slate-50/50"
          required
        />
        
        <div className="grid grid-cols-2 gap-6">
          <Input 
            label="Designated Assignee"
            placeholder="e.g. Sterling Archer"
            icon={User}
            value={formData.assignee}
            onChange={(e) => setFormData({...formData, assignee: e.target.value})}
            className="h-12 font-semibold bg-slate-50/50"
            required
          />
          <Input 
            label="Deadline Date"
            type="date"
            icon={Calendar}
            value={formData.dueDate}
            onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
            className="h-12 font-semibold bg-slate-50/50"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Current Status</label>
            <select 
              className="h-12 w-full rounded-xl border border-slate-100 bg-slate-50/50 px-3 text-sm font-semibold transition-all focus:outline-none focus:ring-4 focus:ring-blue-100"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Priority Level</label>
            <select 
              className="h-12 w-full rounded-xl border border-slate-100 bg-slate-50/50 px-3 text-sm font-semibold transition-all focus:outline-none focus:ring-4 focus:ring-blue-100"
              value={formData.priority}
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-6">
          <Button 
            variant="secondary" 
            className="flex-1 h-14 font-black uppercase tracking-widest text-xs rounded-2xl border-slate-200"
            onClick={onCancel}
            type="button"
          >
            Discard
          </Button>
          <Button 
            className="flex-1 h-14 bg-blue-600 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-blue-100 rounded-2xl flex items-center justify-center gap-2"
            type="submit"
          >
            <Save size={18} />
            {task ? 'Commit Update' : 'Initialize Task'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default TaskForm;
