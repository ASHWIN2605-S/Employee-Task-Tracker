const express = require('express');
const prisma = require('../prismaClient');

const router = express.Router();

// Route 0: Task Statistics (GET /stats)
router.get('/stats', async (req, res) => {
  try {
    const stats = await prisma.task.groupBy({
      by: ['status'],
      _count: {
        id: true,
      },
    });

    // Transform into a more usable object
    const result = {
      'Completed': 0,
      'In Progress': 0,
      'Overdue': 0,
      'Critical': 0,
      'Not Started': 0,
      'Todo': 0, // Catch-all for default
    };

    stats.forEach(item => {
      result[item.status] = item._count.id;
    });

    // Combine 'Todo' and 'Not Started' if necessary, or just return as is
    // The user wants 'Not Started', and Prisma default is 'Todo'
    result['Not Started'] = (result['Not Started'] || 0) + (result['Todo'] || 0);
    delete result['Todo'];

    res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching task stats:", error);
    res.status(500).json({ error: "Failed to fetch task statistics" });
  }
});

// Route 1: Fetch All Tasks (GET /)
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    
    // Build dynamic query options based on who is asking
    const queryOptions = userId 
      ? { 
          where: { assignedToId: userId },
          include: { project: true }
        }
      : {
          include: { project: true }
        };
      
    const tasks = await prisma.task.findMany(queryOptions);
    
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Failed to fetch tasks from the database" });
  }
});

// Route 2: Create a New Task (POST /)
router.post('/', async (req, res) => {
  try {
    // Extracting fields that match our Prisma schema
    const { title, description, status, projectId } = req.body;

    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        status: status || 'Todo',
        projectId
      }
    });

    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Route 3: Update Task Status for Drag-and-Drop (PATCH /:id/status)
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedTask = await prisma.task.update({
      where: { id: String(id) },
      data: { status }
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).json({ error: 'Failed to update task status' });
  }
});

// Route 4: Update full Task (PUT /:id)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, projectId, assignedToId } = req.body;

    const updatedTask = await prisma.task.update({
      where: { id: String(id) },
      data: { title, description, status, projectId, assignedToId }
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// Route 5: Delete Task (DELETE /:id)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.task.delete({
      where: { id: String(id) }
    });
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

module.exports = router;
