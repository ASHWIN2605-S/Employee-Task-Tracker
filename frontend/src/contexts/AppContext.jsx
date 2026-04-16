import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};

// Placeholder for future in-memory state tracking if needed
const seedLogs = [
  { id: 'log-1', workerId: 'staff-1', date: 'Mon, 24 Mar 2025', type: 'Regular', in: '09:00', out: '17:00', duration: '8.0', rate: 45, project: 'Mobile App Redesign', task: 'Wireframing', status: 'Unapproved' },
  { id: 'log-2', workerId: 'staff-1', date: 'Mon, 24 Mar 2025', type: 'Overtime', in: '17:30', out: '19:00', duration: '1.5', rate: 67.5, project: 'Mobile App Redesign', task: 'Bug Fixing', status: 'Approved' },
  { id: 'log-3', workerId: 'staff-2', date: 'Tue, 25 Mar 2025', type: 'Regular', in: '10:00', out: '18:00', duration: '8.0', rate: 50, project: 'Website Overhaul', task: 'Frontend Implementation', status: 'Approved' },
];

const seedLeaveRequests = [
  { id: 101, employeeId: 'staff-1', type: "Paid Leave", startIdx: 1, duration: 3, note: "Family vacation to Hawaii" },
  { id: 102, employeeId: 'staff-2', type: "Sick Leave", startIdx: 0, duration: 2, note: "Flu symptoms, resting at home" },
  { id: 103, employeeId: 'staff-2', type: "Casual Leave", startIdx: 5, duration: 2, note: "Personal errands and appointments" },
  { id: 104, employeeId: 'staff-3', type: "Emergency Leave", startIdx: 3, duration: 1, note: "House repair emergency" },
  { id: 105, employeeId: 'staff-4', type: "Paid Leave", startIdx: 4, duration: 3, note: "Pre-planned annual leave" }
];

const seedProjects = [
  { id: 1, name: "Develop API Endpoints", projectName: "Develop API Endpoints", status: "Completed", assigneeName: "Sophia Bennett", dueDate: "Nov 28, 2024", startDate: "Nov 15, 2024", endDate: "Nov 28, 2024", parsedDate: new Date('2024-11-28') },
  { id: 2, name: "Onboarding Flow", projectName: "Onboarding Flow", status: "In Progress", assigneeName: "Sophia Bennett", dueDate: "Nov 28, 2024", startDate: "Nov 20, 2024", endDate: "Nov 28, 2024", parsedDate: new Date('2024-11-28') },
  { id: 3, name: "Build Dashboard", projectName: "Build Dashboard", status: "In Progress", assigneeName: "David Oshodi", dueDate: "Nov 30, 2024", startDate: "Nov 22, 2024", endDate: "Nov 30, 2024", parsedDate: new Date('2024-11-30') },
  { id: 4, name: "Optimize Page Load", projectName: "Optimize Page Load", status: "To Do", assigneeName: "Edwin Adenike", dueDate: "Dec 5, 2024", startDate: "Dec 01, 2024", endDate: "Dec 05, 2024", parsedDate: new Date('2024-12-05') },
  { id: 5, name: "Cross-Browser Testing", projectName: "Cross-Browser Testing", status: "Completed", assigneeName: "Isaac Oluwatemilorun", dueDate: "Dec 6, 2024", startDate: "Dec 02, 2024", endDate: "Dec 06, 2024", parsedDate: new Date('2024-12-06') },
];

export const AppProvider = ({ children }) => {
  const [staffList, setStaffList] = useState([]);
  const [timesheetLogs, setTimesheetLogs] = useState(seedLogs);
  const [projectsList, setProjectsList] = useState(seedProjects);
  const [leaveRequests, setLeaveRequests] = useState(seedLeaveRequests);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const usersData = await res.json();
        // map backend user model to frontend standard format
        const formattedStaff = usersData.map(u => ({
          ...u,
          id: u.id,
          name: u.fullName,
          role: u.jobTitle || 'No Title',
          department: u.team ? u.team.name : 'Unassigned',
        }));
        setStaffList(formattedStaff);
      }
    } catch (e) {
      console.error('Failed to init users:', e);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const addStaff = async (employee) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          email: employee.email,
          fullName: employee.name,
          jobTitle: employee.role,
          status: employee.status
        })
      });
      if (res.ok) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error adding staff', error);
    }
  };

  const updateStaff = async (updated) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/users/${updated.id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          email: updated.email,
          fullName: updated.name,
          jobTitle: updated.role,
          status: updated.status
        })
      });
      if (res.ok) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating staff', error);
    }
  };

  const deleteStaff = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error deleting staff', error);
    }
  };

  const addTimesheetLog = (log) => {
    const newLog = { ...log, id: `log-${Date.now()}` };
    setTimesheetLogs(prev => [...prev, newLog]);
  };

  const updateTimesheetLog = (updatedLog) => {
    setTimesheetLogs(prev => prev.map(l => l.id === updatedLog.id ? updatedLog : l));
  };

  const deleteTimesheetLog = (logId) => {
    setTimesheetLogs(prev => prev.filter(l => l.id !== logId));
  };

  return (
    <AppContext.Provider value={{
      staffList, addStaff, updateStaff, deleteStaff,
      timesheetLogs, addTimesheetLog, updateTimesheetLog, deleteTimesheetLog,
      projectsList, setProjectsList,
      leaveRequests, setLeaveRequests
    }}>
      {children}
    </AppContext.Provider>
  );
};
