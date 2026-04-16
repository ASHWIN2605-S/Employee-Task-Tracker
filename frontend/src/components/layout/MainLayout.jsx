import { Outlet } from 'react-router-dom';
import Topbar from './Topbar';
import Sidebar from './Sidebar';
import StaffSidebar from './StaffSidebar';

const MainLayout = () => {
  const getSafeUser = () => {
    try {
      const stored = localStorage.getItem('currentUser');
      if (!stored || stored === "undefined") return {};
      return JSON.parse(stored);
    } catch { return {}; }
  };
  const currentUser = getSafeUser();
  const roleName = (typeof currentUser.role === 'string' ? currentUser.role : currentUser.role?.name || '').toUpperCase();
  const isAdmin = roleName === 'ADMINISTRATOR' || roleName === 'ADMIN';

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 overflow-hidden font-sans antialiased text-slate-200 w-full max-w-[100vw]">
      {/* Sidebar - Fixed Left: show correct sidebar based on role */}
      {isAdmin ? <Sidebar /> : <StaffSidebar />}

      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden relative w-full md:w-[calc(100%-260px)] md:ml-[260px]">
        {/* Topbar - Fixed Top within Content Area */}
        <Topbar />
        
        {/* Main Content Area - Scrollable */}
        <main className="flex-1 overflow-y-auto mt-16 w-full max-w-full p-6 lg:p-8">
          <div className="w-full max-w-full mx-auto">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Outlet />
            </div>
            
            <footer className="w-full border-t border-slate-100 py-8 mt-20 opacity-60">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    <p>© 2026 TaskFlow Systems Inc.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
                        <a href="#" className="hover:text-blue-600 transition-colors">Documentation</a>
                        <span className="text-blue-500/50">v2.4.0-stable</span>
                    </div>
                </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
