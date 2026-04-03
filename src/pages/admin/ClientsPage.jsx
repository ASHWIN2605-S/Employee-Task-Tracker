import React from 'react';
import { clients } from '../../data/mockData';
import { projectList } from '../../data/mockProjects';
import { Folder } from 'lucide-react';

const ClientsPage = () => {
  // Enhance clients with dynamic data from projectList
  const dynamicClients = clients.map(client => {
    const clientProjects = projectList.filter(p => p.client === client.companyName);
    return {
      ...client,
      activeProjectCount: clientProjects.filter(p => p.status !== 'Completed').length,
      projects: clientProjects.map(p => p.taskName)
    };
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white tracking-tight">Clients</h1>
        <p className="text-slate-400 mt-2">Manage agency clients and view active project volumes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dynamicClients.map((client) => (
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
    </div>
  );
};

export default ClientsPage;
