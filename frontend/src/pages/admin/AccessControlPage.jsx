import React, { useState, useEffect } from 'react';
import { Lock, Users, Shield, X as CloseIcon } from 'lucide-react';
import CreateRoleModal from './CreateRoleModal';

const modules = ['projects', 'staff', 'billing', 'settings'];
const crudActions = ['create', 'read', 'update', 'delete'];

const AccessControlPage = () => {
  const [roles, setRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingRole, setEditingRole] = useState(null);
  const [tempPermissions, setTempPermissions] = useState({});
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);

  const fetchRoles = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/roles', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setRoles(data);
    } catch (error) {
      console.error('Error fetching roles:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleEditClick = (role) => {
    if (role.isLocked) return;
    setEditingRole(role);
    setTempPermissions(JSON.parse(JSON.stringify(role.permissions || {})));
  };

  const handleTogglePermission = (moduleName, action) => {
    setTempPermissions(prev => {
      const modulePerms = prev[moduleName] || [];
      const hasPerm = modulePerms.includes(action);
      
      let newModulePerms;
      if (hasPerm) {
        newModulePerms = modulePerms.filter(p => p !== action);
      } else {
        newModulePerms = [...modulePerms, action];
      }
      return {
        ...prev,
        [moduleName]: newModulePerms
      };
    });
  };

  const handleSaveChanges = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/roles/${editingRole.id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ permissions: tempPermissions })
      });
      if (res.ok) {
        setRoles(prevRoles => prevRoles.map(r => 
          r.id === editingRole.id ? { ...r, permissions: tempPermissions } : r
        ));
      }
    } catch (error) {
      console.error('Error saving role permissions:', error);
    }
    setEditingRole(null);
  };

  const handleCreateSuccess = () => {
    fetchRoles();
  };

  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-500 w-full max-w-7xl mx-auto space-y-8">
      {/* Part 1: Top Control Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-white text-2xl font-bold flex items-center gap-3">
            Access Control &amp; Roles
          </h1>
          <p className="text-slate-400 text-sm mt-1">Manage permissions and system access levels.</p>
        </div>
        <button 
          onClick={() => setCreateModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg px-4 py-2 transition-colors shadow-sm whitespace-nowrap"
        >
          + Create New Role
        </button>
      </div>

      {/* Part 2: The Roles Grid Layout */}
      {isLoading ? (
        <div className="flex justify-center p-8 text-slate-400">Loading roles...</div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {roles.map(role => (
          <div key={role.id} className="bg-slate-800 border border-slate-700/50 rounded-xl shadow-lg flex flex-col p-6 hover:border-slate-500 transition-colors group">
            
            {/* Part 3: Role Card UI & The "Admin Lock" */}
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-white font-bold text-xl flex items-center gap-2">
                {role.name}
                {role.isLocked && <Lock size={16} className="text-slate-500" title="System Role (Locked)" />}
              </h2>
            </div>
            
            <p className="text-slate-400 text-sm mt-2 flex-grow">
              {role.description}
            </p>
            
            <div className="bg-slate-900 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-xs mt-4 w-fit inline-flex items-center gap-2 font-medium shadow-sm">
              <Users size={14} className="text-blue-400" />
              <span>{role.users?.length || 0} Users</span>
            </div>

            {/* Part 4: Permissions Preview & Edit Action */}
            <div className="border-t border-slate-700 mt-6 pt-4">
              <div className="flex flex-wrap gap-2 mb-4">
                {role.permissions && Object.entries(role.permissions).map(([moduleName, actions]) => {
                  if (typeof actions === 'boolean') {
                    // Because create role modal saves permissions flat as boolean, let's render appropriately
                    if (!actions) return null;
                    return (
                        <div key={moduleName} className="text-slate-300 text-xs bg-slate-700/40 px-2 py-1 rounded capitalize border border-slate-600/30">
                          {moduleName.replace('_', ' ')}
                        </div>
                      );
                  }
                  if (!Array.isArray(actions) || actions.length === 0) return null;
                  return (
                    <div key={moduleName} className="text-slate-300 text-xs bg-slate-700/40 px-2 py-1 rounded capitalize border border-slate-600/30">
                      {moduleName}
                    </div>
                  );
                })}
              </div>

              {role.isLocked ? (
                <button 
                  disabled
                  className="w-full mt-6 bg-slate-700/50 text-slate-400 py-2 rounded-lg opacity-50 cursor-not-allowed transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Lock size={16} /> System Default
                </button>
              ) : (
                <button 
                  onClick={() => handleEditClick(role)}
                  className="w-full mt-6 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg transition-colors font-medium shadow-sm flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:hover:bg-blue-500"
                >
                  Edit Permissions
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Part 5: Edit Permissions Modal */}
      {editingRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-3xl p-6 shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center mb-6 shrink-0">
              <div>
                <h2 className="text-white text-xl font-bold">Edit {editingRole.name} Permissions</h2>
                <p className="text-slate-400 text-sm mt-1">Configure module access levels for this role</p>
              </div>
              <button 
                onClick={() => setEditingRole(null)}
                className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-700/50 rounded-lg"
              >
                <CloseIcon size={24} />
              </button>
            </div>

            <div className="overflow-x-auto overflow-y-auto custom-scrollbar bg-slate-900 rounded-xl border border-slate-700/50 shadow-inner">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#1a2333] sticky top-0 z-10 text-slate-300 text-sm font-semibold border-b border-slate-700">
                  <tr>
                    <th className="p-4 uppercase tracking-wider">Module</th>
                    {crudActions.map(action => (
                      <th key={action} className="p-4 uppercase tracking-wider text-center">{action}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {modules.map(moduleName => {
                    const activePerms = tempPermissions[moduleName] || [];
                    
                    return (
                      <tr key={moduleName} className="hover:bg-slate-800/50 transition-colors">
                        <td className="p-4 text-slate-200 font-medium capitalize flex items-center gap-2">
                           {moduleName}
                        </td>
                        {crudActions.map(action => {
                          const isActive = activePerms.includes(action);
                          return (
                            <td key={action} className="p-4 text-center align-middle">
                               <button
                                 type="button"
                                 onClick={() => handleTogglePermission(moduleName, action)}
                                 className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
                                   isActive ? 'bg-blue-600' : 'bg-slate-700'
                                 }`}
                               >
                                 <span className="sr-only">Toggle {action} for {moduleName}</span>
                                 <span
                                   className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out shadow-sm ${
                                     isActive ? 'translate-x-6' : 'translate-x-1'
                                   }`}
                                 />
                               </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-700 flex justify-end gap-3 shrink-0">
              <button 
                onClick={() => setEditingRole(null)}
                className="text-slate-300 hover:bg-slate-700 hover:text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveChanges}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-2 rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-all"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Part 6: Create Role Modal */}
      <CreateRoleModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setCreateModalOpen(false)} 
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
};

export default AccessControlPage;
