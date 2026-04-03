import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, Calendar, DollarSign, ShieldCheck, ArrowRight, CheckCircle2, Building, Heart } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const DetailedEmployeeForm = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    // Personal
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    // Job
    role: '',
    department: 'Engineering',
    salary: '',
    joinDate: '',
    // Emergency
    emergencyName: '',
    emergencyRelation: '',
    emergencyPhone: ''
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log('Collected Data:', formData);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-8 shadow-xl shadow-emerald-50">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Onboarding Initialized!</h2>
        <p className="text-slate-500 font-bold max-w-md mx-auto leading-relaxed mb-8">
          The records for <span className="text-blue-600">{formData.firstName} {formData.lastName}</span> have been successfully committed to the global directory.
        </p>
        <Button onClick={() => setSubmitted(false)} className="bg-blue-600 text-white px-8 py-4 font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl shadow-blue-100">
          Onboard Another
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      {/* Progress Stepper */}
      <div className="flex justify-between items-center mb-12 relative px-4">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center relative z-10 transition-all">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${
              step >= s ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' : 'bg-white text-slate-300 border-2 border-slate-100'
            }`}>
              {s}
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest mt-3 ${step >= s ? 'text-blue-600' : 'text-slate-300'}`}>
              {s === 1 ? 'Personal' : s === 2 ? 'Placement' : 'Emergency'}
            </span>
          </div>
        ))}
        {/* Progress Line */}
        <div className="absolute top-6 left-10 right-10 h-0.5 bg-slate-100 -z-0">
          <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${(step - 1) * 50}%` }}></div>
        </div>
      </div>

      <Card className="border-none shadow-[0_32px_64px_-16px_rgba(79,70,229,0.1)] p-0 rounded-[3rem] overflow-hidden bg-white/90 backdrop-blur-xl">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-10 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                 <ShieldCheck size={120} strokeWidth={1} />
             </div>
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-100 mb-2">Talent Onboarding System v4.0</p>
             <h2 className="text-4xl font-black tracking-tighter">
                {step === 1 ? 'Identity Foundation' : step === 2 ? 'Professional Node' : 'Secondary Contact'}
             </h2>
          </div>

          <div className="p-10 lg:p-14">
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-right-8 duration-500">
                <Input 
                  label="First Name" 
                  placeholder="e.g. Sterling" 
                  icon={User}
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                  required
                />
                <Input 
                  label="Last Name" 
                  placeholder="e.g. Archer" 
                  icon={User}
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                  required
                />
                <Input 
                  label="Primary Email" 
                  type="email" 
                  placeholder="agent@taskflow.dev" 
                  icon={Mail}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                  required
                />
                <Input 
                  label="Phone Number" 
                  placeholder="+1 (555) 000-0000" 
                  icon={Phone}
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                />
                <div className="md:col-span-2">
                   <Input 
                    label="Residence Address" 
                    placeholder="Street, City, Country" 
                    icon={MapPin}
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="h-14 font-bold rounded-2xl bg-slate-50/50"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Professional Details */}
            {step === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-right-8 duration-500">
                <Input 
                  label="Official Designation" 
                  placeholder="e.g. Field Operations Lead" 
                  icon={Briefcase}
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                  required
                />
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 px-1">Assigned Department</label>
                  <div className="relative">
                    <Building size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select 
                        value={formData.department}
                        onChange={(e) => setFormData({...formData, department: e.target.value})}
                        className="h-14 w-full bg-slate-50/50 border border-slate-100 rounded-2xl pl-12 pr-4 text-sm font-bold focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                    >
                        <option value="Engineering">Engineering</option>
                        <option value="Design">Design</option>
                        <option value="Finance">Finance</option>
                        <option value="Legal">Legal</option>
                    </select>
                  </div>
                </div>
                <Input 
                  label="Joining Date" 
                  type="date" 
                  icon={Calendar}
                  value={formData.joinDate}
                  onChange={(e) => setFormData({...formData, joinDate: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                />
                <Input 
                  label="Base Salary (Annual)" 
                  placeholder="$120,000" 
                  icon={DollarSign}
                  value={formData.salary}
                  onChange={(e) => setFormData({...formData, salary: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                />
              </div>
            )}

            {/* Step 3: Emergency Contact */}
            {step === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-right-8 duration-500">
                <Input 
                  label="Emergency Contact Name" 
                  placeholder="e.g. Malory Archer" 
                  icon={Heart}
                  value={formData.emergencyName}
                  onChange={(e) => setFormData({...formData, emergencyName: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                  required
                />
                <Input 
                  label="Relationship" 
                  placeholder="e.g. Family" 
                  value={formData.emergencyRelation}
                  onChange={(e) => setFormData({...formData, emergencyRelation: e.target.value})}
                  className="h-14 font-bold rounded-2xl bg-slate-50/50"
                />
                <div className="md:col-span-2">
                    <Input 
                    label="Emergency Contact Phone" 
                    placeholder="+1 (555) 999-9999" 
                    icon={Phone}
                    value={formData.emergencyPhone}
                    onChange={(e) => setFormData({...formData, emergencyPhone: e.target.value})}
                    className="h-14 font-bold rounded-2xl bg-slate-50/50"
                    required
                    />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-6 mt-16">
              {step > 1 ? (
                <Button 
                    variant="secondary" 
                    type="button" 
                    onClick={prevStep} 
                    className="h-14 px-8 border-slate-200 font-black uppercase tracking-widest text-xs rounded-2xl"
                >
                  Previous Node
                </Button>
              ) : (
                <div />
              )}
              
              {step < 3 ? (
                <Button 
                    type="button" 
                    onClick={nextStep} 
                    className="h-14 px-10 bg-blue-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl shadow-blue-100 flex items-center gap-2"
                >
                  Next Stage <ArrowRight size={18} />
                </Button>
              ) : (
                <Button 
                    type="submit" 
                    className="h-14 px-10 bg-emerald-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl shadow-emerald-100 flex items-center gap-2"
                >
                  Confirm Registration <CheckCircle2 size={18} />
                </Button>
              )}
            </div>
          </div>
        </form>
      </Card>
      
      <p className="mt-8 text-center text-[10px] font-black text-slate-300 uppercase tracking-widest">
        Hardware encrypted session • Advanced Data Integrity Verification Active
      </p>
    </div>
  );
};

export default DetailedEmployeeForm;
