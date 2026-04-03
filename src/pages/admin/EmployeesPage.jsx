import React, { useState } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, Eye, MoreHorizontal, UserPlus, ArrowLeft, Building2, LayoutGrid, List, Mail, Briefcase, ChevronRight } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { cn } from '../../lib/utils';
import EmployeeForm from './EmployeeForm';

const EmployeesPage = () => {
  const { staffList, addStaff, updateStaff, deleteStaff } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [viewType, setViewType] = useState('table');

  // Map from global staffList format to local display format
  const employees = staffList;

  const departments = ['All', 'Engineering', 'Design', 'Operations', 'Product', 'Quality'];

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;
    const matchesDept = deptFilter === 'All' || emp.department === deptFilter;
    return matchesSearch && matchesStatus && matchesDept;
  });

  const handleAdd = () => {
    setCurrentEmployee(null);
    setIsFormOpen(true);
  };

  const handleEdit = (employee) => {
    setCurrentEmployee(employee);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    if (currentEmployee) {
      updateStaff({ ...currentEmployee, ...formData });
    } else {
      addStaff(formData);
    }
    setIsFormOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      deleteStaff(id);
    }
  };

  const headers = ['Identity', 'Internal Email', 'Organization', 'Status', 'Actions'];

  const renderRow = (employee) => (
    <>
      <td className="px-5 py-5">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-base border border-blue-100 uppercase shadow-sm">
            {employee.name.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 leading-tight">{employee.name}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{employee.role}</span>
          </div>
        </div>
      </td>
      <td className="px-5 py-5 text-slate-500 font-bold text-sm tracking-tight">{employee.email}</td>
      <td className="px-5 py-5">
        <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
                <Building2 size={14} />
            </div>
            <span className="text-slate-600 font-bold text-[11px] uppercase tracking-wider">
            {employee.department}
            </span>
        </div>
      </td>
      <td className="px-5 py-5">
        <Badge variant={employee.status === 'Active' ? 'success' : 'neutral'} className="font-black text-[10px] uppercase tracking-widest px-3 py-1 ring-1 ring-white">
          {employee.status}
        </Badge>
      </td>
      <td className="px-5 py-5">
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
          <Button variant="ghost" size="icon" className="w-9 h-9 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl" onClick={() => handleEdit(employee)}>
            <Edit2 size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="w-9 h-9 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl" onClick={() => handleDelete(employee.id)}>
            <Trash2 size={16} />
          </Button>
        </div>
      </td>
    </>
  );

  const renderGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-8">
      {filteredEmployees.map(employee => (
        <Card key={employee.id} className="p-6 border border-slate-700/50 shadow-lg rounded-xl bg-slate-800 group hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-900/50 uppercase transform group-hover:rotate-3 transition-transform">
              {employee.name.charAt(0)}
            </div>
            <div className="flex flex-col items-end gap-2">
                <Badge variant={employee.status === 'Active' ? 'success' : 'neutral'} className="font-black text-[9px] uppercase tracking-widest py-1 px-3">
                    {employee.status}
                </Badge>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(employee)} className="p-1.5 text-slate-400 hover:text-blue-400 bg-slate-700 rounded-lg"><Edit2 size={14}/></button>
                    <button onClick={() => handleDelete(employee.id)} className="p-1.5 text-slate-400 hover:text-red-400 bg-slate-700 rounded-lg"><Trash2 size={14}/></button>
                </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white leading-tight">{employee.name}</h3>
            <p className="text-[10px] font-semibold text-blue-400 uppercase tracking-widest mt-1">{employee.role}</p>
          </div>

          <div className="space-y-3 pt-6 border-t border-slate-700/50">
            <div className="flex items-center gap-3 text-slate-400">
                <Mail size={14} className="text-slate-500"/>
                <span className="text-xs font-bold truncate text-slate-400">{employee.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
                <Building2 size={14} className="text-slate-500"/>
                <span className="text-xs font-black uppercase tracking-tight text-slate-400">{employee.department}</span>
            </div>
          </div>

          <Button variant="ghost" className="w-full mt-6 bg-slate-700 hover:bg-slate-600 border border-transparent hover:border-slate-500 text-white rounded-xl py-3 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors">
            Access Full Dossier <ChevronRight size={14} />
          </Button>
        </Card>
      ))}
    </div>
  );

  if (isFormOpen) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center pt-8 animate-in fade-in slide-in-from-top-4">
        <div className="w-full max-w-2xl mb-8">
           <Button 
            variant="ghost" 
            className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-semibold text-sm tracking-wider px-0"
            onClick={() => setIsFormOpen(false)}
           >
             <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
             Back to listing
           </Button>
        </div>
        <EmployeeForm 
          employee={currentEmployee} 
          onSave={handleSave} 
          onCancel={() => setIsFormOpen(false)} 
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight leading-none">Global Directory</h1>
          <p className="text-slate-400 font-semibold mt-3 flex items-center gap-2 italic">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Interface Module 2.4 - Organization Management
          </p>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex bg-slate-800 p-1.5 rounded-2xl shadow-sm border border-slate-700 mr-4">
                <button 
                    onClick={() => setViewType('table')}
                    className={cn(
                        "p-2.5 rounded-xl transition-all",
                        viewType === 'table' ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                    )}
                >
                    <List size={20} />
                </button>
                <button 
                    onClick={() => setViewType('grid')}
                    className={cn(
                        "p-2.5 rounded-xl transition-all ml-1",
                        viewType === 'grid' ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                    )}
                >
                    <LayoutGrid size={20} />
                </button>
            </div>
            <Button 
                onClick={handleAdd}
                className="flex items-center gap-2 px-8 py-4 font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-blue-100 bg-blue-600 text-white transform hover:scale-[1.02] transition-all rounded-2xl"
            >
            <UserPlus size={18} />
            Onboard Talent
            </Button>
        </div>
      </div>

      <Card className="p-0 border border-slate-700 shadow-2xl shadow-slate-900/40 rounded-[2.5rem] overflow-hidden bg-slate-800/50 backdrop-blur-md">
        <div className="p-8 border-b border-slate-700/50 flex flex-col lg:flex-row gap-6">
          <div className="flex-1 max-w-xl">
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">Identity & Comm Channel Search</p>
            <Input 
              placeholder="Search by name, email, or role..." 
              icon={Search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 h-14 font-bold placeholder:text-slate-500 rounded-2xl"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex flex-col gap-2 w-full sm:w-auto">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Dept. Filter</p>
                <select 
                    value={deptFilter}
                    onChange={(e) => setDeptFilter(e.target.value)}
                    className="h-14 bg-slate-800 border border-slate-700 rounded-2xl px-5 text-xs font-bold uppercase tracking-widest text-slate-200 focus:ring-4 focus:ring-blue-500/30 transition-all outline-none min-w-[180px]"
                >
                    {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                </select>
            </div>

            <div className="flex flex-col gap-2 w-full sm:w-auto">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Status Switch</p>
                <div className="flex items-center bg-slate-800 border border-slate-700 shadow-sm rounded-2xl p-1.5 h-14">
                {['All', 'Active', 'Inactive'].map((status) => (
                    <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={cn(
                        "px-6 h-full text-[10px] font-black rounded-xl transition-all uppercase tracking-widest flex items-center justify-center",
                        statusFilter === status 
                        ? "bg-blue-600 text-white shadow-lg" 
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                    )}
                    >
                    {status}
                    </button>
                ))}
                </div>
            </div>
          </div>
        </div>

        {viewType === 'table' ? (
            <Table 
                headers={headers}
                data={filteredEmployees}
                renderRow={renderRow}
                className="border-none shadow-none rounded-none"
            />
        ) : (
            renderGrid()
        )}
        
        <div className="p-8 border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-between bg-transparent gap-4">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em]">
            Cataloguer contains <span className="text-blue-500 inline-flex items-center justify-center bg-slate-800 border border-slate-700 w-6 h-6 rounded-lg ml-2">{filteredEmployees.length}</span> entries
          </p>
          <div className="flex gap-3">
            <Button variant="secondary" className="font-black text-[10px] uppercase tracking-widest bg-slate-800 border-slate-700 text-slate-300 px-6 h-11 rounded-xl shadow-none hover:bg-slate-700 hover:text-white transition-colors">Previous</Button>
            <Button variant="secondary" className="font-black text-[10px] uppercase tracking-widest bg-slate-800 border-slate-700 text-slate-300 px-6 h-11 rounded-xl shadow-none hover:bg-slate-700 hover:text-white transition-colors">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EmployeesPage;
