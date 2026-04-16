const express = require('express');
const prisma = require('../prismaClient');

const router = express.Router();

// GET /api/projects/trends
router.get('/trends', async (req, res) => {
  try {
    const { team } = req.query;

    // Filter by team if provided
    // This requires joining through User to Team
    const where = {};
    if (team && team !== 'All Team') {
      where.assignedTo = {
        team: {
          name: team
        }
      };
    }

    // Fetch tasks including their creation date and status
    const tasks = await prisma.task.findMany({
      where,
      select: {
        createdAt: true,
        status: true
      }
    });

    // Process tasks into monthly buckets
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();

    // Initialize the trend data array
    const trendData = months.map(month => ({
      month,
      assigned: 0,
      completed: 0
    }));

    tasks.forEach(task => {
      const date = new Date(task.createdAt);
      if (date.getFullYear() === currentYear) {
        const monthIndex = date.getMonth();
        trendData[monthIndex].assigned += 1;
        if (task.status === 'Completed') {
          trendData[monthIndex].completed += 1;
        }
      }
    });

    res.status(200).json(trendData);
  } catch (error) {
    console.error("Error fetching project trends:", error);
    res.status(500).json({ error: "Failed to fetch project trends" });
  }
});

// GET /api/projects
router.get('/', async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: { client: true, tasks: true }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// POST /api/projects
router.post('/', async (req, res) => {
  try {
    const { name, status, clientId } = req.body;
    const newProject = await prisma.project.create({
      data: { name, status, clientId }
    });
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ error: "Failed to create project" });
  }
});

// PATCH /api/projects/:id
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body;
    const updatedProject = await prisma.project.update({
      where: { id },
      data: body
    });
    res.json(updatedProject);
  } catch (error) {
    res.status(500).json({ error: "Failed to update project" });
  }
});

// DELETE /api/projects/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.project.delete({ where: { id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete project" });
  }
});

module.exports = router;
