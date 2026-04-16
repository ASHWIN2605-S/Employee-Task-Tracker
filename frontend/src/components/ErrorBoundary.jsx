import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B1121] flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full bg-[#151D2F] border border-[#2A344A] rounded-2xl p-10 shadow-2xl animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
            </div>
            <h1 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">System Fault Detected</h1>
            <p className="text-[#8BA3CB] font-bold text-sm mb-8 leading-relaxed">
              Interface Module 0.0 - A critical render error has occurred. The system has safely halted to prevent data corruption.
            </p>
            <div className="bg-[#0B1121] border border-[#2A344A] rounded-xl p-4 mb-8 text-left overflow-auto max-h-32 custom-scrollbar">
               <code className="text-xs text-red-400 font-mono break-all italic">
                 {this.state.error?.toString()}
               </code>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-black py-4 px-6 rounded-xl transition-all shadow-lg shadow-blue-900/40 uppercase tracking-[0.2em] text-[11px] active:scale-95"
            >
              Initialize Hot Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
