import React, { useState, useEffect } from 'react';
import { Folder, Loader2 } from 'lucide-react';

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchClients = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/clients', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      // Transform backend data to match UI needs
      const transformed = data.map(client => ({
        id: client.id,
        companyName: client.name,
        industry: client.industry,
        activeProjectCount: client.projects ? client.projects.filter(p => p.status !== 'Completed').length : 0,
        projects: client.projects ? client.projects.map(p => p.name) : []
      }));
      
      setClients(transformed);
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white tracking-tight">Clients</h1>
        <p className="text-slate-400 mt-2">Manage agency clients and view active project volumes.</p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          <p className="text-slate-400 mt-4 font-medium uppercase tracking-widest text-xs">Accessing Client Database...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client) => (
          <div
            key={client.id}
            className="bg-slate-800 border border-slate-700/50 rounded-xl shadow-lg p-6 hover:border-slate-500 transition-all cursor-pointer flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-white font-bold text-xl">{client.companyName}</h3>
                <p className="text-slate-400 text-sm">{client.industry}</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                  <span className="text-blue-400 font-bold text-2xl">
                    {client.activeProjectCount}
                  </span>
                </div>
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider text-center mt-1">
                  Active Projects
                </span>
              </div>
            </div>

            <div className="border-t border-slate-700 my-4"></div>

            <div className="flex-1">
              {client.projects && client.projects.map((project, index) => (
                <div key={index} className="text-slate-300 text-sm flex items-center gap-2 mb-2">
                  <Folder className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <span className="truncate">{project}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        </div>
      )}
    </div>
  );
};

export default ClientsPage;
