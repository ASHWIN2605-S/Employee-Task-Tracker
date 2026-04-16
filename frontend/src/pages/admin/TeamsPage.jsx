import React, { useState } from 'react';
import { Search, Plus, Code, PenTool, Briefcase, X, MessageSquare, Megaphone, Headphones, Trash2, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const mockTeams = [
  {
    id: "DEPT-01",
    name: "Engineering",
    icon: "Code", 
    leadName: "Alex Rivera",
    leadRole: "VP of Engineering",
    headcount: 14,
    activeProjects: 8
  },
  {
    id: "DEPT-02",
    name: "Design",
    icon: "PenTool",
    leadName: "Jane Doe",
    leadRole: "Design Director",
    headcount: 5,
    activeProjects: 4
  },
  {
    id: "DEPT-03",
    name: "Operations",
    icon: "Briefcase",
    leadName: "Sarah Williams",
    leadRole: "Operations Manager",
    headcount: 3,
    activeProjects: 12
  }
];

const iconMap = {
  Code: Code,
  PenTool: PenTool,
  Briefcase: Briefcase,
  Megaphone: Megaphone,
  Headphones: Headphones
};

const TeamsPage = () => {
  const { staffList } = useAppContext();
  const [teams, setTeams] = useState(mockTeams);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [isAddTeamModalOpen, setIsAddTeamModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [teamToDelete, setTeamToDelete] = useState(null);
  const [newTeam, setNewTeam] = useState({
    name: '',
    leadId: '',
    icon: 'Megaphone',
    description: ''
  });

  const handleAddTeamSubmit = (e) => {
    e.preventDefault();
    const lead = staffList.find(s => s.id === newTeam.leadId);
    
    const teamObj = {
      id: `DEPT-${teams.length + 1}`,
      name: newTeam.name,
      icon: newTeam.icon,
      leadName: lead ? lead.name : 'Unassigned',
      leadRole: lead ? lead.role : 'N/A',
      headcount: 1,
      activeProjects: 0
    };
    
    setTeams([...teams, teamObj]);
    setIsAddTeamModalOpen(false);
    setNewTeam({ name: '', leadId: '', icon: 'Megaphone', description: '' });
  };

  const handleConfirmDelete = () => {
    setTeams(teams.filter(t => t.id !== teamToDelete.id));
    setIsDeleteModalOpen(false);
    setTeamToDelete(null);
    alert('Team deleted successfully.');
  };

  const teamMembers = selectedTeam 
    ? staffList.filter(staff => staff.department === selectedTeam.name)
    : [];

  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-500 w-full max-w-7xl mx-auto space-y-8">
      {/* Top Control Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-white text-2xl font-bold">Department Teams</h1>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64 shrink-0">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search teams..." 
              className="w-full bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          
          <button 
            onClick={() => setIsAddTeamModalOpen(true)}
            className="flex shrink-0 items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm"
          >
            <Plus size={18} /> <span className="hidden sm:inline">Add Team</span>
          </button>
        </div>
      </div>

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {teams.map((team) => {
          const IconComponent = iconMap[team.icon];

          return (
            <div key={team.id} className="bg-slate-800 border border-slate-700/50 rounded-xl shadow-lg p-6 hover:border-slate-500 transition-all flex flex-col group">
              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-bold text-xl">{team.name}</h3>
                <div className="flex items-center gap-2">
                  <div className="bg-blue-500/10 text-blue-400 p-2 rounded-lg group-hover:bg-blue-500/20 group-hover:text-blue-300 transition-colors">
                    {IconComponent && <IconComponent size={20} />}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setTeamToDelete(team);
                      setIsDeleteModalOpen(true);
                    }}
                    className="text-red-500/50 hover:text-red-500 hover:bg-red-500/10 p-2 rounded-lg cursor-pointer transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              {/* Metrics Row */}
              <div className="border-t border-slate-700 my-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-slate-100 text-2xl font-bold">{team.headcount}</div>
                    <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mt-1">MEMBERS</div>
                  </div>
                  <div>
                    <div className="text-blue-400 text-2xl font-bold">{team.activeProjects}</div>
                    <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mt-1">ACTIVE PROJECTS</div>
                  </div>
                </div>
              </div>

              {/* Team Lead Section */}
              <div className="mt-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-slate-600 flex items-center justify-center text-slate-300 font-bold shrink-0 shadow-sm">
                  {team.leadName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-slate-200 text-sm font-medium truncate">{team.leadName}</div>
                  <div className="text-slate-400 text-xs truncate">{team.leadRole}</div>
                </div>
              </div>

              {/* Overlapping Avatar Stack & Footer */}
              <div className="border-t border-slate-700 mt-5 pt-5 flex justify-between items-center mt-auto">
                <div className="flex -space-x-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-600 shadow-sm"></div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-700 text-xs text-white flex items-center justify-center font-semibold shadow-sm z-10">
                    +{Math.max(0, team.headcount - 3)}
                  </div>
                </div>
                
                <button 
                  onClick={() => setSelectedTeam(team)}
                  className="text-blue-500 hover:text-blue-400 text-sm font-semibold transition-colors flex items-center gap-1"
                 >
                  View Roster &rarr;
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Roster Modal Overlay */}
      {selectedTeam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50 shrink-0">
              <h2 className="text-white text-xl font-bold">{selectedTeam.name} Roster</h2>
              <button 
                onClick={() => setSelectedTeam(null)}
                className="text-slate-400 hover:text-white transition-colors rounded-full p-1 hover:bg-slate-700"
              >
                <X size={24} />
              </button>
            </div>

            {/* Scrollable Team Member List */}
            <div className="p-6 overflow-y-auto custom-scrollbar flex flex-col gap-4">
              {teamMembers.length === 0 ? (
                <div className="text-slate-400 text-center py-8 italic border border-dashed border-slate-700 rounded-xl bg-slate-900/30">
                  No members assigned to this team yet.
                </div>
              ) : (
                teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:bg-slate-700/30 transition-colors group">
                    
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold shadow-sm shrink-0">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-slate-100 font-semibold">{member.name}</div>
                        <div className="text-blue-400 text-xs font-medium mt-0.5">{member.role}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="text-slate-400 text-sm hidden md:block">
                        {member.email}
                      </span>
                      <button className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-slate-700 rounded-lg group-hover:text-blue-400">
                        <MessageSquare size={18} />
                      </button>
                    </div>

                  </div>
                ))
              )}
            </div>

          </div>
        </div>
      )}

      {/* Add Team Modal Overlay */}
      {isAddTeamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
              <h2 className="text-white text-xl font-bold">Create New Team</h2>
              <button 
                onClick={() => setIsAddTeamModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors rounded-full p-1 hover:bg-slate-700"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAddTeamSubmit} className="p-6 flex flex-col gap-5">
              {/* Team Name */}
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 text-sm font-medium">Team Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g., Marketing"
                  value={newTeam.name}
                  onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>

              {/* Team Lead */}
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 text-sm font-medium">Team Lead</label>
                <select 
                  required
                  value={newTeam.leadId}
                  onChange={(e) => setNewTeam({ ...newTeam, leadId: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  <option value="" disabled className="text-slate-500">Select a lead...</option>
                  {staffList.map(staff => (
                    <option key={staff.id} value={staff.id}>
                      {staff.name} - {staff.role}
                    </option>
                  ))}
                </select>
              </div>

              {/* Team Icon */}
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 text-sm font-medium">Team Icon Identifier</label>
                <select 
                  required
                  value={newTeam.icon}
                  onChange={(e) => setNewTeam({ ...newTeam, icon: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  {Object.keys(iconMap).map(iconName => (
                    <option key={iconName} value={iconName}>{iconName}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 text-sm font-medium mb-1">Description</label>
                <textarea 
                  required
                  placeholder="Brief description of the team's mandate..."
                  value={newTeam.description}
                  onChange={(e) => setNewTeam({ ...newTeam, description: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all min-h-[80px] resize-none"
                />
              </div>

              {/* Footer Buttons */}
              <div className="pt-4 border-t border-slate-700 flex justify-end gap-3 mt-2">
                <button 
                  type="button" 
                  onClick={() => setIsAddTeamModalOpen(false)}
                  className="text-slate-300 hover:bg-slate-700 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-2 rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-all"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-slate-800 border border-red-500/30 shadow-2xl rounded-2xl w-full max-w-md p-6 relative animate-in zoom-in-95 duration-200">
            <div className="text-red-500 mb-4 mx-auto w-12 h-12 flex items-center justify-center bg-red-500/10 rounded-full">
              <AlertTriangle size={28} />
            </div>
            
            <h2 className="text-white text-xl font-bold text-center mb-2">Delete Department?</h2>
            
            <p className="text-slate-400 text-sm text-center mb-6">
              Are you absolutely sure you want to delete the <span className="text-white font-semibold">{teamToDelete?.name}</span> team? This action cannot be undone and will unassign all current members.
            </p>
            
            <div className="flex gap-3 w-full">
              <button 
                onClick={() => { setIsDeleteModalOpen(false); setTeamToDelete(null); }}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmDelete}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white py-2 rounded-lg font-bold shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamsPage;
