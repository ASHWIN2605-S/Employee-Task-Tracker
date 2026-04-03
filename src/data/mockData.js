export const users = [
  { id: 1, email: "admin@example.com", password: "password123", role: "admin", name: "Admin User", avatar: "https://i.pravatar.cc/150?u=admin" },
  { id: 2, email: "jane@taskflow.com", password: "password123", role: "employee", name: "Jane Doe", avatar: "https://i.pravatar.cc/150?u=jane" },
  { id: 3, email: "john@taskflow.com", password: "password123", role: "employee", name: "John Smith", avatar: "https://i.pravatar.cc/150?u=john", status: 'Active' },
  { id: 4, email: "sarah@taskflow.com", password: "password123", role: "manager", name: "Sarah Williams", avatar: "https://i.pravatar.cc/150?u=sarah", status: 'Active' },
  { id: 5, email: "mike@taskflow.com", password: "password123", role: "employee", name: "Mike Johnson", avatar: "https://i.pravatar.cc/150?u=mike", status: 'Inactive' },
];

export const employees = [
  { id: 1, name: "Jane Doe", email: "jane@taskflow.com", role: "Sr. Designer", department: "Design", status: "Active" },
  { id: 2, name: "John Smith", email: "john@taskflow.com", role: "Fullstack Developer", department: "Engineering", status: "Active" },
  { id: 3, name: "Sarah Williams", email: "sarah@taskflow.com", role: "Operations Manager", department: "Operations", status: "Active" },
  { id: 4, name: "Mike Johnson", email: "mike@taskflow.com", role: "Frontend Developer", department: "Engineering", status: "Inactive" },
  { id: 5, name: "Emily Brown", email: "emily@taskflow.com", role: "QA Lead", department: "Quality", status: "Active" },
  { id: 6, name: "Robert Wilson", email: "robert@taskflow.com", role: "Product Manager", department: "Product", status: "Active" },
  { id: 7, name: "Alex Turner", email: "alex@taskflow.com", role: "Backend Developer", department: "Engineering", status: "Active" },
  { id: 8, name: "David Chen", email: "david@taskflow.com", role: "UI Architect", department: "Design", status: "Active" },
  { id: 9, name: "Monica Geller", email: "monica@taskflow.com", role: "Project Coordinator", department: "Operations", status: "Active" },
  { id: 10, name: "Chris Evans", email: "chris@taskflow.com", role: "Security Expert", department: "Engineering", status: "Active" },
];

export const tasks = [
  { id: 101, title: "Design Landing Page", status: "In Progress", assignee: "Jane Doe", dueDate: "2026-03-25", priority: "High" },
  { id: 102, title: "Update User Profiles", status: "Completed", assignee: "John Smith", dueDate: "2026-03-15", priority: "Medium" },
  { id: 103, title: "Fix Navigation Bug", status: "Pending", assignee: "Jane Doe", dueDate: "2026-03-28", priority: "Critical" },
  { id: 104, title: "Prepare Monthly Report", status: "Completed", assignee: "Sarah Williams", dueDate: "2026-03-30", priority: "Low" },
  { id: 105, title: "API Integration", status: "In Progress", assignee: "John Smith", dueDate: "2026-04-02", priority: "High" },
  { id: 106, title: "User Research", status: "Pending", assignee: "Emily Brown", dueDate: "2026-04-05", priority: "Medium" },
  { id: 107, title: "Bug Fixing Session", status: "Pending", assignee: "Alex Turner", dueDate: "2026-04-10", priority: "Medium" },
];

export const summaryStats = {
  totalEmployees: 42,
  totalTasks: 128,
  pendingTasks: 34,
  completedTasks: 94
};

export const recentTasks = tasks.slice(0, 4);

export const clients = [
  {
    id: "1",
    companyName: "Arc Company",
    industry: "Enterprise SaaS",
    activeProjectCount: 2,
    projects: ["Build Dashboard", "Develop API Endpoints"]
  },
  {
    id: "2",
    companyName: "Lumina E-Commerce",
    industry: "Retail Tech",
    activeProjectCount: 3,
    projects: ["Optimize Page Load", "Cross-Browser Testing", "Checkout Overhaul"]
  },
  {
    id: "3",
    companyName: "FinTrust Mobile",
    industry: "FinTech",
    activeProjectCount: 1,
    projects: ["Onboarding Flow"]
  }
];
