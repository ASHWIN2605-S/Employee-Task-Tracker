import React, { createContext, useContext, useState } from 'react';
import { employees as initialEmployees } from '../data/mockData';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};

// Seed the initial staff list from mock employees
const seedStaff = initialEmployees.map(emp => ({
  id: `staff-${emp.id}`,
  name: emp.name,
  role: emp.role,
  email: emp.email,
  department: emp.department,
  status: emp.status,
}));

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
  const [staffList, setStaffList] = useState(seedStaff);
  const [timesheetLogs, setTimesheetLogs] = useState(seedLogs);
  const [projectsList, setProjectsList] = useState(seedProjects);
  const [leaveRequests, setLeaveRequests] = useState(seedLeaveRequests);

  const addStaff = (employee) => {
    const newStaff = {
      ...employee,
      id: `staff-${Date.now()}`,
    };
    setStaffList(prev => [newStaff, ...prev]);
    return newStaff;
  };

  const updateStaff = (updated) => {
    setStaffList(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const deleteStaff = (id) => {
    setStaffList(prev => prev.filter(s => s.id !== id));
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
