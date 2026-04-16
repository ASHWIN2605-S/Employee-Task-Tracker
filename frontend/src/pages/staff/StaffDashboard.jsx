import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const API_URL = 'http://localhost:5000/api';

const StaffDashboard = () => {
  const getSafeUser = () => {
    try {
      const stored = localStorage.getItem('currentUser');
      if (!stored || stored === "undefined") return null;
      return JSON.parse(stored);
    } catch { return null; }
  };
  const currentUser = getSafeUser();

  const [isLoading, setIsLoading] = useState(true);
  const [columns, setColumns] = useState({
    "To Do": [],
    "In Progress": [],
    "Completed": []
  });

  useEffect(() => {
    const fetchTasks = async () => {
      if (!currentUser) {
        setIsLoading(false);
        return;
      }
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_URL}/tasks?userId=${currentUser.id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        
        const newColumns = {
          "To Do": [],
          "In Progress": [],
          "Completed": []
        };

        // Data Transformation
        data.forEach(task => {
          // Map DB "Todo" to our "To Do" column natively
          const colKey = task.status === 'Todo' ? 'To Do' : task.status;
          if (newColumns[colKey]) {
            newColumns[colKey].push(task);
          } else {
            // Failsafe: put unrecognized statuses in "To Do"
            newColumns['To Do'].push(task);
          }
        });

        setColumns(newColumns);
        setIsLoading(false);
      } catch (error) {
        console.error("🚨 CONNECTION FAILED! Details:", error.message);
        console.error("🚨 Is your backend running on port 5000?");
        setIsLoading(false); // Make sure to stop loading even on error
      }
    };
    
    fetchTasks();
  }, []);

  const onDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    const sourceCol = source.droppableId;
    const destCol = destination.droppableId;

    if (sourceCol === destCol && source.index === destination.index) {
      return;
    }

    // Optimistic UI Update: splice from source, push to destination
    const sourceTasks = Array.from(columns[sourceCol]);
    const destTasks = sourceCol === destCol ? sourceTasks : Array.from(columns[destCol]);
    
    const [movedTask] = sourceTasks.splice(source.index, 1);
    movedTask.status = destCol;

    destTasks.splice(destination.index, 0, movedTask);

    setColumns({
      ...columns,
      [sourceCol]: sourceTasks,
      [destCol]: destTasks,
    });

    // The Network Call
    try {
      const taskId = draggableId; // The ID of the card dragged
      const newStatus = destination.droppableId; // The column it landed in

      const tokenId = localStorage.getItem('token');
      await fetch(`${API_URL}/tasks/${taskId}/status`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenId}`
        },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (error) {
      console.error("Failed to save move to database", error);
      // Optional: If the request fails, show an error toast to the user
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex justify-center items-center">
        <h1 className="text-2xl font-bold text-red-500 tracking-widest uppercase">401 - Not Authorized</h1>
      </div>
    );
  }

  if (isLoading) {
    return (
        <main className="flex-1 overflow-y-auto p-8 flex justify-center items-center">
          <div className="text-xl animate-pulse text-blue-400">Loading your workspace...</div>
        </main>
    );
  }

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <main className="w-full">
        <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, {currentUser.fullName || currentUser.name || currentUser.email}</h1>
        <p className="text-slate-400">Manage your tasks and track your progress.</p>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(columns).map(([columnId, columnTasks]) => (
            <div key={columnId} className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 px-2">
                {columnId}
              </h2>
              <Droppable droppableId={columnId}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`min-h-[500px] transition-colors rounded-lg overflow-hidden ${
                      snapshot.isDraggingOver ? 'bg-slate-800/50' : ''
                    }`}
                  >
                    {columnTasks.map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`p-4 mb-3 bg-slate-800 border border-slate-700 rounded-lg shadow-sm hover:border-blue-500/50 transition-all ${
                              snapshot.isDragging ? 'shadow-xl ring-2 ring-blue-500/50' : ''
                            }`}
                          >
                            <h3 className="font-medium text-slate-200">{task.title}</h3>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
      </main>
    </div>
  );
};

export default StaffDashboard;
