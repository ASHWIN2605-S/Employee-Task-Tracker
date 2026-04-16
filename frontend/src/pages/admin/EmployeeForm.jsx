import React, { useState, useEffect, useRef } from 'react';
import { X, Save, User, Mail, Phone, Hash, Upload, Briefcase, Users, Layers, Clock, Camera, ChevronDown } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { cn } from '../../lib/utils';

const EmployeeForm = ({ employee, onSave, onCancel }) => {
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    employeeId: '',
    name: '',
    email: '',
    phone: '',
    profilePicture: null,
    department: '',
    role: '',
    reportingManager: '',
    employmentType: 'Full-time'
  });
  
  const [errors, setErrors] = useState({});
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (employee) {
      setFormData({
        ...employee,
        employeeId: employee.employeeId || `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
        phone: employee.phone || '',
        reportingManager: employee.reportingManager || '',
        employmentType: employee.employmentType || 'Full-time'
      });
    }
  }, [employee]);

  const validate = () => {
    let newErrors = {};
    if (!formData.employeeId.trim()) newErrors.employeeId = 'Employee ID is required';
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.role.trim()) newErrors.role = 'Designation/Role is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (formData.phone && !/^\+?[1-9]\d{1,14}$/.test(formData.phone.replace(/[\s-()]/g, ''))) {
        newErrors.phone = 'Enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profilePicture: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  const SectionHeader = ({ title, icon: Icon, step }) => (
    <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100/50">
            <Icon size={20} className="stroke-[2.5]" />
        </div>
        <div>
            <span className="text-blue-500 font-semibold tracking-wider text-xs block leading-none mb-1.5">Section {step}</span>
            <h3 className="text-xl font-bold text-white tracking-tight leading-none">{title}</h3>
        </div>
    </div>
  );

  return (
    <Card className="w-full max-w-4xl mx-auto border border-slate-700/50 shadow-xl p-0 overflow-hidden rounded-2xl bg-slate-800 animate-in zoom-in-95 fade-in duration-500">
      {/* Dynamic Header */}
      <div className="bg-blue-600 p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12">
            <Users size={160} strokeWidth={1} />
        </div>
        <button 
          onClick={onCancel}
          className="absolute top-8 right-8 p-3 hover:bg-white/20 rounded-2xl transition-all hover:rotate-90 backdrop-blur-md"
        >
          <X size={20} />
        </button>
        <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full mb-4 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-50">Enterprise Module • V2.0</span>
            </div>
            <h2 className="text-4xl font-black tracking-tighter leading-tight">Employee Form</h2>
            <p className="text-blue-100/80 font-bold text-sm mt-2 flex items-center gap-2 italic">
               {employee ? 'Modifying existing personnel records in global directory' : 'Registering new talent for organizational onboarding'}
            </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-10 lg:p-14 space-y-14 bg-slate-800">
        
        {/* Section 1: Basic Information */}
        <section className="relative">
          <SectionHeader title="Basic Information" icon={User} step="01" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            <div className="md:col-span-2 flex flex-col md:flex-row items-center gap-8 mb-4">
                <div className="relative group">
                    <div className={cn(
                        "w-28 h-28 rounded-3xl border-2 border-dashed flex items-center justify-center transition-all overflow-hidden relative",
                        previewUrl ? "border-blue-500 bg-slate-900/50" : "border-slate-600 bg-slate-900/50 hover:bg-slate-800 hover:border-blue-500 text-slate-400 cursor-pointer"
                    )}>
                        {previewUrl ? (
                            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-slate-400">
                                <Camera size={24} />
                                <span className="text-[8px] font-black uppercase tracking-widest">Profile PX</span>
                            </div>
                        )}
                        <button 
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute inset-0 bg-blue-600/60 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                        >
                            <Upload size={20} />
                        </button>
                    </div>
                </div>
                <div className="flex-1 space-y-2 text-center md:text-left">
                    <h4 className="text-sm font-bold text-white">Profile Portrait</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        Upload a professional high-resolution image. <br/>Supported: JPG, PNG, WEBP (Max 5MB)
                    </p>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={handleFileChange}
                    />
                </div>
            </div>

            <Input 
              label="Employee ID"
              placeholder="e.g. EMP-2024-001"
              icon={Hash}
              value={formData.employeeId}
              onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
              error={errors.employeeId}
              className="h-14 font-bold rounded-2xl transition-all shadow-sm"
              required
            />

            <Input 
              label="Full Name"
              placeholder="e.g. Sterling Malory Archer"
              icon={User}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              error={errors.name}
              className="h-14 font-bold rounded-2xl transition-all shadow-sm"
              required
            />
            
            <Input 
              label="Contact Email"
              type="email"
              placeholder="archer@isis.agency"
              icon={Mail}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              error={errors.email}
              className="h-14 font-bold rounded-2xl transition-all shadow-sm"
              required
            />

            <Input 
              label="Phone Number"
              placeholder="+1 (555) 000-0000"
              icon={Phone}
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              error={errors.phone}
              className="h-14 font-bold rounded-2xl transition-all shadow-sm"
            />
          </div>
        </section>

        {/* Section 2: Work Details */}
        <section className="relative">
          <SectionHeader title="Work Details" icon={Briefcase} step="02" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            <div className="flex flex-col gap-2">
                <label className="text-slate-300 text-sm font-medium mb-1 ml-1 flex items-center gap-2">
                    <Layers size={14} className="text-blue-500" /> Department
                </label>
                <div className="relative group">
                    <select 
                      className={cn(
                        "h-14 w-full rounded-2xl border bg-slate-900 border-slate-700 text-white px-5 text-sm font-bold transition-all appearance-none outline-none focus:ring-2 focus:ring-blue-500 shadow-sm",
                        errors.department ? 'border-red-500' : 'group-hover:border-blue-500'
                      )}
                      value={formData.department}
                      onChange={(e) => setFormData({...formData, department: e.target.value})}
                    >
                      <option value="">Select organizational unit</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Design">Design</option>
                      <option value="Operations">Operations</option>
                      <option value="Product">Product</option>
                      <option value="Quality">Quality</option>
                      <option value="Human Resources">Human Resources</option>
                    </select>
                    <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors" />
                </div>
                {errors.department && <p className="text-xs text-red-500 font-bold mt-1 px-1">{errors.department}</p>}
            </div>

            <Input 
              label="Designation / Role"
              placeholder="e.g. Senior Field Agent"
              icon={Briefcase}
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              error={errors.role}
              className="h-14 font-bold rounded-2xl transition-all shadow-sm"
              required
            />

            <Input 
              label="Reporting Manager"
              placeholder="e.g. Malory Archer"
              icon={Users}
              value={formData.reportingManager}
              onChange={(e) => setFormData({...formData, reportingManager: e.target.value})}
              className="h-14 font-bold rounded-2xl transition-all shadow-sm"
            />

            <div className="flex flex-col gap-2">
                <label className="text-slate-300 text-sm font-medium mb-1 ml-1 flex items-center gap-2">
                    <Clock size={14} className="text-blue-500" /> Employment Type
                </label>
                <div className="relative group">
                    <select 
                      className="h-14 w-full rounded-2xl border border-slate-700 bg-slate-900 px-5 text-white text-sm font-bold transition-all appearance-none outline-none focus:ring-2 focus:ring-blue-500 shadow-sm group-hover:border-blue-500"
                      value={formData.employmentType}
                      onChange={(e) => setFormData({...formData, employmentType: e.target.value})}
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                    <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors" />
                </div>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-10 border-t border-slate-100">
          <Button 
            variant="secondary" 
            className="w-full sm:flex-1 h-14 font-black uppercase tracking-widest text-xs rounded-2xl border-slate-200 hover:bg-white transition-all"
            onClick={onCancel}
            type="button"
          >
            Discard Changes
          </Button>
          <Button 
            className="w-full sm:flex-[2] h-14 bg-blue-600 text-white font-black uppercase tracking-widest text-xs shadow-2xl shadow-blue-200/50 rounded-2xl flex items-center justify-center gap-3 hover:bg-blue-700 hover:scale-[1.01] active:scale-[0.99] transition-all"
            type="submit"
          >
            <Save size={18} />
            {employee ? 'Store Personnel Records' : 'Initialize New Record'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default EmployeeForm;

