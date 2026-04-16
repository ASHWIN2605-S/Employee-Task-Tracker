import React, { useState, useRef } from 'react';
import { 
  User, Shield, Palette, Bell, CreditCard, Share2, HelpCircle, 
  LogOut, Trash2, Globe, Moon, Sun, Mail, Smartphone,
  ExternalLink, CheckCircle2, AlertTriangle, ShieldCheck, Zap,
  Eye, EyeOff
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { cn } from '../../lib/utils';

// --- Shared Internal Components ---

const Toggle = ({ enabled, onChange, label }) => (
  <div className="flex items-center justify-between py-4">
    <span className="text-slate-300 font-medium mb-2">{label}</span>
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={cn(
        "relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-900/50",
        enabled ? "bg-blue-600" : "bg-slate-700"
      )}
    >
      <span className={cn(
        "inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300 shadow-sm",
        enabled ? "translate-x-6" : "translate-x-1"
      )} />
    </button>
  </div>
);

const SettingSection = ({ title, subtitle, children }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 bg-slate-800 border border-slate-700/50 rounded-xl shadow-lg p-6">
    <div className="pb-4 border-b border-slate-700/50">
      <h2 className="text-white text-xl font-bold">{title}</h2>
      <p className="text-slate-400 text-sm mt-1">{subtitle}</p>
    </div>
    {children}
    <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-700/50">
      <button className="text-slate-300 hover:text-white hover:bg-slate-700 px-4 py-2 rounded-lg transition-colors">Cancel</button>
      <button className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-2 rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.3)] border-none">Save Changes</button>
    </div>
  </div>
);

// --- Settings Categories ---

const AccountProfile = () => {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (strict 2MB limit)
    const MAX_SIZE = 2 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      alert('File size exceeds 2MB. Please choose a smaller image.');
      e.target.value = ''; // Reset the input
      return;
    }

    // Revoke previous preview URL if one exists
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setSelectedFile(file);
  };

  const handleRemove = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setSelectedFile(null);
    // Reset the file input so the same file can be re-selected
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
  <SettingSection title="Identity & Profile" subtitle="Manage your public-facing persona and core credentials.">
    {/* Hidden file input */}
    <input
      ref={fileInputRef}
      type="file"
      accept="image/png, image/jpeg, image/gif"
      onChange={handleImageChange}
      className="hidden"
    />

    <div className="flex items-center gap-8 py-6">
        <div className="relative group">
            <div className="w-24 h-24 bg-slate-900 rounded-[2rem] border-4 border-slate-700 shadow-xl flex items-center justify-center text-blue-500 overflow-hidden">
                {previewUrl ? (
                  <img src={previewUrl} alt="Avatar Preview" className="h-full w-full object-cover" />
                ) : (
                  <User size={40} />
                )}
            </div>
            <button className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-xl shadow-lg hover:bg-blue-500 transition-colors">
                <Zap size={14} fill="white" />
            </button>
        </div>
        <div className="space-y-1">
            <p className="text-sm font-bold text-white">Change Avatar</p>
            <p className="text-xs font-semibold text-slate-400 mt-1">JPG, GIF or PNG. Max size 2MB</p>
            <div className="flex gap-2 mt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-slate-700 border border-slate-600 text-white hover:bg-slate-600 text-[10px] uppercase font-bold tracking-widest px-4"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Upload New
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[10px] uppercase font-bold tracking-widest text-red-400 hover:text-red-500 hover:bg-red-500/10"
                  onClick={handleRemove}
                >
                  Remove
                </Button>
            </div>
        </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Input label="First Name" placeholder="Sterling" />
      <Input label="Last Name" placeholder="Archer" />
      <Input label="Username" placeholder="duchess_01" />
      <Input label="Public Bio" placeholder="Master tactician and field agent." />
    </div>
    <div className="pt-8 space-y-4">
        <p className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] mb-4">Danger Zone</p>
        <Card className="p-6 border border-red-500/20 bg-red-500/10 flex items-center justify-between rounded-xl">
            <div>
                <p className="text-sm font-bold text-red-500 uppercase">Delete Account</p>
                <p className="text-xs font-medium text-red-400/80 leading-tight mt-1">Permanent action. All telemetry data will be purged.</p>
            </div>
            <Button variant="danger" className="font-bold text-[10px] uppercase tracking-widest px-6 h-10 rounded-lg bg-red-600 hover:bg-red-500 text-white border-none shadow-[0_0_15px_rgba(220,38,38,0.3)]">Initialize Purge</Button>
        </Card>
    </div>
  </SettingSection>
  );
};

const SecurityPrivacy = ({ twoFactor, setTwoFactor }) => {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
  <SettingSection title="System Security" subtitle="Enhance your encrypted environment and session protocols.">
    <div className="grid grid-cols-1 gap-8">
      <div className="space-y-6">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Update Access Credentials</p>
        
        <div>
          <label className="block text-slate-300 font-medium mb-2 text-sm">Current Password</label>
          <div className="relative w-full">
            <input 
              type={showCurrent ? "text" : "password"} 
              className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none rounded-lg px-4 py-2 pr-10 transition-all"
            />
            <button 
              type="button" 
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
            >
              {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-slate-300 font-medium mb-2 text-sm">New Password</label>
            <div className="relative w-full">
              <input 
                type={showNew ? "text" : "password"} 
                className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none rounded-lg px-4 py-2 pr-10 transition-all"
              />
              <button 
                type="button" 
                onClick={() => setShowNew(!showNew)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
              >
                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-slate-300 font-medium mb-2 text-sm">Confirm New Password</label>
            <div className="relative w-full">
              <input 
                type={showConfirm ? "text" : "password"} 
                className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none rounded-lg px-4 py-2 pr-10 transition-all"
              />
              <button 
                type="button" 
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-4 border border-slate-700/50 bg-slate-900/50 rounded-xl">
        <Toggle label="Dual-Factor Authentication (2FA)" enabled={twoFactor} onChange={setTwoFactor} />
      </div>

      <div className="space-y-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Active Session Log</p>
        {[
            { id: 1, device: 'Macbook Pro 16"', ip: '192.168.1.1', status: 'Current System', time: 'Active' },
            { id: 2, device: 'iPhone 15 Pro Max', ip: '104.22.4.1', status: 'Mobile Terminal', time: '2 hours ago' }
        ].map(session => (
            <div key={session.id} className="flex items-center justify-between p-5 bg-slate-900 border border-slate-700/50 rounded-xl group hover:border-slate-600 transition-all">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-blue-500"><Smartphone size={20} /></div>
                    <div>
                        <p className="text-sm font-bold text-slate-200 tracking-tight">{session.device}</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">{session.ip} • {session.status}</p>
                    </div>
                </div>
                <button className="text-xs font-semibold text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg px-3 py-1.5 transition-colors">Terminate</button>
            </div>
        ))}
      </div>
    </div>
  </SettingSection>
  );
};

const Appearance = ({ theme, setTheme }) => (
  <SettingSection title="Visual Interface" subtitle="Calibration parameters for your workspace aesthetics.">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
            <label className="block text-slate-300 font-medium mb-2 text-sm">Linguistic Matrix</label>
            <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
                <option>English (Universal)</option>
                <option>Interlingua (Beta)</option>
                <option>Cypher</option>
            </select>
        </div>
        <div className="space-y-4">
            <label className="block text-slate-300 font-medium mb-2 text-sm">Temporal Zero</label>
            <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
                <option>UTC +05:30 (Current)</option>
                <option>UTC -08:00 (Pacific)</option>
                <option>StarDate Format</option>
            </select>
        </div>
    </div>
    
    <div className="pt-8">
        <label className="block text-slate-300 font-medium mb-4 text-sm">Interface Mode</label>
        <div className="grid grid-cols-2 gap-6">
            <button 
                onClick={() => setTheme('light')}
                className={cn(
                    "p-8 rounded-xl border-2 transition-all flex flex-col items-center gap-4 group",
                    theme === 'light' ? "border-blue-500 bg-blue-900/20 shadow-lg shadow-blue-500/10" : "border-slate-700 bg-slate-900 hover:border-slate-600"
                )}
            >
                <div className={cn("p-4 rounded-xl transition-all", theme === 'light' ? "bg-blue-500 text-white" : "bg-slate-800 text-slate-400")}><Sun size={32} /></div>
                <span className={cn("text-xs font-bold uppercase tracking-widest", theme === 'light' ? "text-blue-400" : "text-slate-500")}>Daylight Protocol</span>
            </button>
            <button 
                onClick={() => setTheme('dark')}
                className={cn(
                    "p-8 rounded-xl border-2 transition-all flex flex-col items-center gap-4 group",
                    theme === 'dark' ? "border-blue-500 bg-blue-900/20 shadow-lg shadow-blue-500/10" : "border-slate-700 bg-slate-900 hover:border-slate-600"
                )}
            >
                <div className={cn("p-4 rounded-xl transition-all", theme === 'dark' ? "bg-blue-500 text-white" : "bg-slate-800 text-slate-400")}><Moon size={32} /></div>
                <span className={cn("text-xs font-bold uppercase tracking-widest", theme === 'dark' ? "text-blue-400" : "text-slate-500")}>Shadow Protocol</span>
            </button>
        </div>
    </div>
  </SettingSection>
);

const Billing = () => (
    <SettingSection title="Transactional Core" subtitle="Management of subscription nodes and payment circuits.">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-12 lg:col-span-7 p-8 bg-slate-900 text-white border border-slate-700 rounded-xl relative overflow-hidden group">
                <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Plan</p>
                            <h3 className="text-3xl font-bold tracking-tighter mt-1 uppercase text-slate-100 italic">Enterprise Elite</h3>
                        </div>
                        <div className="bg-slate-800 border border-slate-600 p-3 rounded-xl shadow-lg"><Zap size={24} className="text-blue-500" /></div>
                    </div>
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Renewal Date</p>
                            <p className="font-semibold text-sm text-slate-300">Oct 24, 2026</p>
                        </div>
                        <p className="text-4xl font-bold text-white tracking-tighter leading-none">$1,200<span className="text-sm opacity-50 font-medium ml-1">/yr</span></p>
                    </div>
                </div>
            </div>

            <div className="md:col-span-12 lg:col-span-5 p-8 bg-slate-900 border border-slate-700 rounded-xl flex flex-col justify-between">
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Active Ledger Hub</p>
                   <div className="mt-6 flex items-center gap-4">
                       <div className="w-16 h-10 bg-slate-800 border border-slate-600 rounded-lg flex items-center justify-center font-black italic text-blue-500 shadow-sm text-xs">VISA</div>
                       <div>
                           <p className="text-sm font-bold text-slate-200 tracking-tight leading-none">•••• 4412</p>
                           <p className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-tight">Exp 12/28</p>
                       </div>
                   </div>
                </div>
                <button className="w-full mt-10 h-10 uppercase font-bold text-xs tracking-widest bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white rounded-lg transition-colors">Modify Ledger</button>
            </div>
        </div>

        <div className="pt-8 space-y-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Recent Cycle History</p>
            {[
                { date: 'Sep 24, 2025', amount: '$1,200.00', status: 'Settled', id: '#INV-40192' },
                { date: 'Sep 24, 2024', amount: '$1,200.00', status: 'Settled', id: '#INV-38821' }
            ].map(inv => (
                <div key={inv.id} className="flex items-center justify-between p-5 bg-slate-900 border border-slate-700/50 rounded-xl hover:border-slate-600 transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400"><CreditCard size={18} /></div>
                        <div>
                            <p className="text-sm font-bold text-slate-200 tracking-tight leading-none">{inv.id}</p>
                            <p className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-tight">{inv.date}</p>
                        </div>
                    </div>
                    <p className="text-sm font-bold text-slate-300 font-mono">{inv.amount}</p>
                </div>
            ))}
        </div>
    </SettingSection>
);

// --- Main Settings Layout ---

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('account');
  const [twoFactor, setTwoFactor] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [notifs, setNotifs] = useState({ email: true, push: true, sms: false });

  const categories = [
    { id: 'account', name: 'Profile Hub', icon: User, desc: 'Identity & Persona' },
    { id: 'security', name: 'Warwall Security', icon: Shield, desc: 'Cryptography' },
    { id: 'appearance', name: 'Visual Matrix', icon: Palette, desc: 'Aesthetics' },
    { id: 'notifications', name: 'Comm Overload', icon: Bell, desc: 'Signal Alerts' },
    { id: 'billing', name: 'Ledger Core', icon: CreditCard, desc: 'Subscriptions' },
    { id: 'integrations', name: 'Neural Links', icon: Share2, desc: 'Connect Hosts' },
    { id: 'support', name: 'Oracle Support', icon: HelpCircle, desc: 'Documentation' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'account': return <AccountProfile />;
      case 'security': return <SecurityPrivacy twoFactor={twoFactor} setTwoFactor={setTwoFactor} />;
      case 'appearance': return <Appearance theme={theme} setTheme={setTheme} />;
      case 'billing': return <Billing />;
      case 'notifications': return (
        <SettingSection title="Alert Protocols" subtitle="Define the threshold and frequency for all system notifications.">
            <Toggle label="Direct Email Signals" enabled={notifs.email} onChange={(v) => setNotifs({...notifs, email: v})} />
            <Toggle label="Push Telemetry" enabled={notifs.push} onChange={(v) => setNotifs({...notifs, push: v})} />
            <Toggle label="SMS Relay" enabled={notifs.sms} onChange={(v) => setNotifs({...notifs, sms: v})} />
        </SettingSection>
      );
      case 'integrations': return (
        <SettingSection title="Host Integrations" subtitle="Synchronize your workspace with external data providers.">
          <div className="grid grid-cols-1 gap-4">
             {['Google Services', 'GitHub Network', 'Apple ID'].map(app => (
                <div key={app} className="flex items-center justify-between p-6 border border-slate-700/50 bg-slate-900/30 rounded-xl hover:border-slate-600 transition-all group">
                   <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-900/20 group-hover:text-blue-500 transition-all"><ExternalLink size={20} /></div>
                       <p className="text-sm font-bold text-white tracking-tight">{app}</p>
                   </div>
                   <button className="text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-lg transition-colors">Connect Node</button>
                </div>
             ))}
          </div>
        </SettingSection>
      );
      case 'support': return (
        <SettingSection title="Oracle Documentation" subtitle="Access legal protocols, support channels, and version logs.">
            <div className="grid grid-cols-2 gap-6">
                <button className="h-20 flex flex-col items-center justify-center gap-2 border border-slate-700 bg-slate-900/50 rounded-xl hover:bg-blue-900/20 hover:border-blue-500/50 group transition-all">
                    <span className="text-xs font-bold text-slate-400 group-hover:text-blue-400">Protocol Support</span>
                </button>
                <button className="h-20 flex flex-col items-center justify-center gap-2 border border-slate-700 bg-slate-900/50 rounded-xl hover:bg-blue-900/20 hover:border-blue-500/50 group transition-all">
                    <span className="text-xs font-bold text-slate-400 group-hover:text-blue-400">Help Repository</span>
                </button>
            </div>
            <div className="bg-slate-900/50 border border-slate-700/50 p-8 rounded-xl mt-8 text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 font-mono">Build v2.4.92-STABLE</p>
                <div className="flex justify-center gap-4">
                    <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Terms</a>
                    <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Legal</a>
                </div>
            </div>
        </SettingSection>
      )
      default: return null;
    }
  };

  return (
    <div className="w-full mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 max-w-[1400px]">
      <div className="mb-10 px-4">
        <h1 className="text-3xl font-black text-white tracking-tight uppercase leading-none">System Core</h1>
        <p className="text-slate-400 font-medium text-sm mt-2">Workspace calibration and authentication protocols.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 space-y-1.5 px-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group text-left",
                activeTab === cat.id 
                  ? "bg-slate-800 ring-1 ring-slate-700 shadow-xl" 
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <div className={cn(
                "p-2.5 rounded-lg transition-all duration-300",
                activeTab === cat.id ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "bg-slate-900 text-slate-500 group-hover:bg-slate-800 group-hover:text-slate-300"
              )}>
                <cat.icon size={18} strokeWidth={activeTab === cat.id ? 2.5 : 2} />
              </div>
              <div>
                <p className={cn("text-sm font-bold tracking-tight", activeTab === cat.id ? "text-white" : "text-slate-400 group-hover:text-slate-200")}>{cat.name}</p>
              </div>
            </button>
          ))}
          
          <div className="pt-8 px-4">
             <Button variant="ghost" className="w-full flex items-center gap-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 py-3 justify-start px-4 transition-all group rounded-xl">
                <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-xs font-bold uppercase tracking-widest">Logout Cycle</span>
             </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 relative">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
