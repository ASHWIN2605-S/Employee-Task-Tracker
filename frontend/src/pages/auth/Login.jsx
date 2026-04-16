import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Workflow, Eye, EyeOff, Mail, Lock, UserCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useGoogleLogin } from '@react-oauth/google';

// Simulated API handler for OAuth Tokens
const api = {
  verifyGoogleToken: async (token) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true }), 800);
    });
  }
};

const Login = () => {
  const [authMode, setAuthMode] = useState('signin');
  const [recoveryStep, setRecoveryStep] = useState(0); // 0 = standard, 1 = email, 2 = verify, 3 = new pass
  const [name, setName] = useState('');
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('123456');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('ADMIN');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // 1. Stop immediately if login failed (wrong password, etc.)
      if (!response.ok) {
        throw new Error(data.error || data.message || "Invalid credentials");
      }

      // 2. Safely extract user (handles both {user: {...}} and {...} payload structures)
      const user = data.user || data;
      const token = data.token;

      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
      }
      if (token) {
        localStorage.setItem('token', token);
      }

      // 3. Safely check the role using Optional Chaining (?.)
      const roleName = user?.role?.name || user?.role || '';
      const userEmail = user?.email || '';

      // 4. Route based on safe data
      if (roleName === 'Administrator' || roleName === 'Admin' || userEmail.toLowerCase().includes('admin')) {
        navigate('/admin/dashboard');
      } else {
        navigate('/staff/dashboard');
      }
    } catch (error) {
      console.error("🚨 LOGIN CONNECTION FAILED:", error);
      alert(`Connection Failed: ${error.message}`);
    }
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const response = await api.verifyGoogleToken(tokenResponse.access_token);
        if (response.success) {
          navigate('/admin/dashboard');
        }
      } catch (error) {
        console.error("Token verification failed:", error);
      }
    },
    onError: (error) => {
      console.warn("Google authentication closed or failed:", error);
      alert("Authentication aborted. Please try again.");
    },
    flow: 'implicit' // Popup flow
  });

  const getHeaderTitle = () => {
    if (recoveryStep === 1) return 'Reset Password';
    if (recoveryStep === 2) return 'Verify Your Account';
    if (recoveryStep === 3) return 'Secure Your Account';
    return "Task Tracker";
  };

  const getHeaderSubtitle = () => {
    if (recoveryStep === 1) return 'Account Recovery';
    if (recoveryStep === 2) return 'Two-Step Verification';
    if (recoveryStep === 3) return 'Update Credentials';
    return "ENTERPRISE V2.4 - ACCESS YOUR WORKSTATION";
  };

  return (
    <div className="w-full min-h-screen md:grid md:grid-cols-2 bg-slate-900 transition-colors duration-500">

      {/* Left Split: Hero Image */}
      <div className="hidden md:block sticky top-0 h-screen w-full relative border-r border-slate-800 bg-slate-900 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
          alt="Dark Server Room"
          className="absolute inset-0 w-full h-full object-cover brightness-50 opacity-80 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-900/80 to-transparent"></div>
        {/* Optional Branding Badge */}
        <div className="absolute bottom-10 left-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Workflow size={20} />
            </div>
            <div>
              <h3 className="text-white font-bold tracking-widest text-lg">TASKFLOW OS</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Internal Build</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Split: Auth Form */}
      <div className="flex items-center justify-center p-6 sm:p-12 relative overflow-y-auto">
        <div className="w-full max-w-md relative z-10 transition-all duration-300">

          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-white tracking-tight mb-2 transition-all duration-300">
              {getHeaderTitle()}
            </h2>
            <p className="text-slate-400 font-bold text-sm tracking-widest uppercase transition-all duration-300">
              {getHeaderSubtitle()}
            </p>
          </div>

          {/* --- MAIN AUTHENTICATION FLOW (recoveryStep === 0) --- */}
          <div className={`transition-all duration-300 ${recoveryStep === 0 ? 'opacity-100' : 'hidden opacity-0'}`}>

            {/* Auth Toggle */}
            <div className="flex items-center bg-slate-800 p-1.5 rounded-2xl mb-8">
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${authMode === 'signin' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${authMode === 'signup' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Sign Up
              </button>
            </div>

            {/* Google Social Login */}
            <button
              type="button"
              onClick={() => loginWithGoogle()}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl text-slate-200 font-bold border border-slate-700 bg-transparent hover:bg-slate-800 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                <path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z" fill="#EA4335" />
                <path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z" fill="#4285F4" />
                <path d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z" fill="#FBBC05" />
                <path d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26538 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z" fill="#34A853" />
              </svg>
              Continue with Google
            </button>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-slate-700"></div>
              <span className="px-3 text-slate-400 text-xs font-bold uppercase tracking-widest">or sign in with email</span>
              <div className="flex-1 border-t border-slate-700"></div>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {/* Transition wrapper for Name */}
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${authMode === 'signup' ? 'max-h-24 opacity-100 mb-4' : 'max-h-0 opacity-0 mb-0'}`}>
                <Input
                  label={<span className="text-slate-400">Full Name</span>}
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  icon={UserCircle}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
                />
              </div>

              <Input
                label={<span className="text-slate-400">Professional Email</span>}
                id="email"
                type="email"
                placeholder="name@taskflow.com"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
              />

              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-semibold text-slate-400">Password</label>
                  {authMode === 'signin' && (
                    <button type="button" onClick={() => setRecoveryStep(1)} className="text-[10px] font-black text-blue-500 uppercase tracking-widest hover:text-blue-400 transition-opacity duration-300">
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    icon={Lock}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-500 p-1 rounded-md transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Transition wrapper for Confirm Password */}
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${authMode === 'signup' ? 'max-h-24 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}>
                <label className="text-sm font-semibold text-slate-400 px-1">Confirm Password</label>
                <div className="relative mt-1.5">
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    icon={Lock}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-12 border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 pt-2">
                <label className="text-sm font-semibold text-slate-400 px-1">Role</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => { setSelectedRole('ADMIN'); setEmail('admin@example.com'); }}
                    className={`py-2.5 px-4 rounded-xl border font-bold text-xs uppercase tracking-widest transition-all ${selectedRole === 'ADMIN' ? 'bg-slate-900 text-blue-500 border-blue-500/50' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-300'}`}
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => { setSelectedRole('STAFF'); setEmail('staff@tasktracker.com'); }}
                    className={`py-2.5 px-4 rounded-xl border font-bold text-xs uppercase tracking-widest transition-all ${selectedRole === 'STAFF' ? 'bg-slate-900 text-blue-500 border-blue-500/50' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-300'}`}
                  >
                    Staff
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full h-14 border-none bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-[11px] shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.6)] transform transition-all active:scale-100 mt-6 rounded-2xl">
                {authMode === 'signin' ? 'Authenticate Session' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Enterprise Security Enabled & Mock Data Active</p>
            </div>
          </div>

          {/* --- RECOVERY FLOW (recoveryStep > 0) --- */}
          <div className={`transition-all duration-300 ${recoveryStep > 0 ? 'opacity-100' : 'hidden opacity-0'}`}>
            {/* Step 1: Request Verification */}
            {recoveryStep === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setRecoveryStep(2); }} className="space-y-6 flex flex-col items-center animate-in fade-in duration-300">
                <p className="text-sm font-semibold text-slate-400 text-center px-2 mb-2">
                  Enter your email address and we will send you a secure verification code.
                </p>
                <div className="w-full">
                  <Input
                    label={<span className="text-slate-400">Professional Email</span>}
                    id="recoveryEmail"
                    type="email"
                    placeholder="name@taskflow.com"
                    icon={Mail}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
                  />
                </div>
                <Button type="submit" className="w-full h-14 border-none bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-[11px] shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all active:scale-100 rounded-2xl">
                  Send Verification Code
                </Button>
              </form>
            )}

            {/* Step 2: Verify OTP */}
            {recoveryStep === 2 && (
              <form onSubmit={(e) => { e.preventDefault(); setRecoveryStep(3); }} className="space-y-6 flex flex-col items-center animate-in fade-in duration-300">
                <p className="text-sm font-semibold text-slate-400 text-center px-2 mb-2">
                  We sent a 6-digit code to <span className="text-blue-400 font-bold">{email || 'your email'}</span>.
                </p>
                <div className="flex justify-between w-full px-2 gap-2 sm:gap-3 py-2">
                  {[...Array(6)].map((_, i) => (
                    <input key={i} type="text" maxLength={1} className="w-10 h-10 sm:w-12 sm:h-12 text-center text-xl font-bold rounded-xl border border-slate-700 bg-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 text-white transition-all outline-none" required />
                  ))}
                </div>
                <Button type="submit" className="w-full h-14 border-none bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-[11px] shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all active:scale-100 rounded-2xl">
                  Verify Account
                </Button>
                <button type="button" className="text-xs font-bold text-slate-500 hover:text-blue-400 hover:underline transition-colors mt-2">
                  Resend Code
                </button>
              </form>
            )}

            {/* Step 3: Set New Password */}
            {recoveryStep === 3 && (
              <form onSubmit={(e) => { e.preventDefault(); alert('Password updated successfully!'); setRecoveryStep(0); }} className="space-y-5 flex flex-col w-full animate-in fade-in duration-300">
                <div className="relative w-full">
                  <Input
                    label={<span className="text-slate-400">New Password</span>}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    icon={Lock}
                    required
                    className="h-12 border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-10 text-slate-500 hover:text-blue-400 p-1 rounded-md transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <div className="w-full mt-4">
                  <Input
                    label={<span className="text-slate-400">Confirm New Password</span>}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    icon={Lock}
                    required
                    className="h-12 border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
                  />
                </div>
                <Button type="submit" className="w-full h-14 border-none bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-[11px] shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all active:scale-100 mt-6 rounded-2xl">
                  Update Password
                </Button>
              </form>
            )}

            {/* Abort / Back Nav */}
            <div className="mt-8 text-center pt-2 border-t border-slate-800">
              <button
                onClick={() => setRecoveryStep(0)}
                className="text-slate-500 text-xs font-bold hover:text-slate-300 transition-colors"
              >
                &larr; Back to Login
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
