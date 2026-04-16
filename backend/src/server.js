require('dotenv').config();
const express = require('express');
const cors = require('cors');
const prisma = require('./prismaClient');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const projectRoutes = require('./routes/projectRoutes');
const userRoutes = require('./routes/userRoutes');
const roleRoutes = require('./routes/roleRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const clientRoutes = require('./routes/clientRoutes');
const authMiddleware = require('./middlewares/authMiddleware');

const app = express();

// 1. EXPLICIT CORS FIRST - Do not place anything above this!
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176'], // Allow multiple dev ports
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE']
}));

// Health Check Route - visit http://localhost:5000 to verify the server is alive
app.get('/', (req, res) => res.send('Backend is Alive on Port 5000!'));

// 2. JSON Parser
app.use(express.json());

app.use('/api/auth', authRoutes);

// Protect all following routes
app.use(authMiddleware);

app.use('/api/tasks', taskRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/clients', clientRoutes);

// Keep staff route mapping to users for backward compatibility or replace
app.use('/api/staff', userRoutes);

// API Route for staff performance metrics
app.get('/api/staff/performance-metrics', async (req, res) => {
  try {
    // Active staff count (status Active)
    const activeStaffCount = await prisma.user.count({
      where: { status: 'Active' }
    });

    // We consider "this week" simply as the last 7 days for now
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    // Total tasks assigned to staff this week (or overall)
    // Assuming just all active tasks vs completed for now for simplicity
    const totalAssignedTasks = await prisma.task.count({
      where: {
        createdAt: { gte: oneWeekAgo }
      }
    });

    const completedTasks = await prisma.task.count({
      where: {
        status: 'Completed',
        updatedAt: { gte: oneWeekAgo }
      }
    });

    const completionRate = totalAssignedTasks > 0 ? (completedTasks / totalAssignedTasks) * 100 : 0;

    // Workforce capacity calculation
    const maxCapacityHours = activeStaffCount * 40; // 40 hrs per active staff
    const assignedHours = totalAssignedTasks * 4; // Mock 4 hours per task

    const avgHoursLogged = activeStaffCount > 0 ? (assignedHours / activeStaffCount) : 0;

    res.json({
      activeStaffCount,
      completedTasks,
      totalAssignedTasks,
      completionRate,
      avgHoursLogged,
      maxCapacityHours,
      assignedHours
    });
  } catch (error) {
    console.error("Error fetching performance metrics:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// 4. Hardcode the Port Listener
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));