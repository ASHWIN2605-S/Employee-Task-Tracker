import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployeesPage from './pages/admin/EmployeesPage';
import TasksPage from './pages/admin/TasksPage';
import SettingsPage from './pages/admin/SettingsPage';
import ProjectsPage from './pages/admin/ProjectsPage';
import ClientsPage from './pages/admin/ClientsPage';
import Timesheet from './pages/admin/Timesheet';
import LeaveSchedule from './pages/admin/LeaveSchedule';
import ProjectAnalysis from './pages/admin/ProjectAnalysis';
import TeamsPage from './pages/admin/TeamsPage';
import AccessControlPage from './pages/admin/AccessControlPage';
import StaffDashboard from './pages/staff/StaffDashboard';
import Support from './pages/help/Support';
import MainLayout from './components/layout/MainLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Protected routes wrapper conceptually */}
        <Route element={<MainLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/employees" element={<EmployeesPage />} />
          <Route path="/admin/tasks" element={<TasksPage />} />
          <Route path="/admin/settings" element={<SettingsPage />} />
          <Route path="/admin/timesheet" element={<Timesheet />} />
          <Route path="/admin/leave" element={<LeaveSchedule />} />
          <Route path="/admin/projects" element={<ProjectsPage />} />
          <Route path="/admin/teams" element={<TeamsPage />} />
          <Route path="/admin/clients" element={<ClientsPage />} />
          <Route path="/admin/project-analysis" element={<ProjectAnalysis />} />
          <Route path="/admin/roles" element={<AccessControlPage />} />
          <Route path="/staff/dashboard" element={<StaffDashboard />} />
          <Route path="/admin/support" element={<Support />} />
          
          {/* Default redirect for demo */}
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
