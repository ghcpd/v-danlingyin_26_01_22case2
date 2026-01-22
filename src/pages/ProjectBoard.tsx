import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import { TaskStatus } from '../types';
import './ProjectBoard.css';

const ProjectBoard: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { getProjectById, getTasksByProject, createTask, updateTask } = useApp();
  
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');

  const project = getProjectById(projectId || '');
  const tasks = getTasksByProject(projectId || '');

  const statuses: TaskStatus[] = ['Todo', 'In Progress', 'Review', 'Done'];

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim() && newTaskAssignee.trim() && projectId) {
      createTask(projectId, newTaskTitle, newTaskAssignee);
      setNewTaskTitle('');
      setNewTaskAssignee('');
      setShowNewTaskForm(false);
    }
  };

  const handleMoveTask = (taskId: string, newStatus: TaskStatus) => {
    updateTask(taskId, { status: newStatus });
  };

  const handleTaskClick = (taskId: string) => {
    navigate(`/task/${taskId}`);
  };

  if (!project) {
    return (
      <div className="project-board-page">
        <div className="container">
          <h1>Project not found</h1>
          <button onClick={() => navigate('/')}>Back to Projects</button>
        </div>
      </div>
    );
  }

  return (
    <div className="project-board-page">
      <div className="container">
        <div className="board-header">
          <div>
            <button className="back-button" onClick={() => navigate('/')}>
              ← Back to Projects
            </button>
            <h1>{project.name}</h1>
            <p className="project-description">{project.description}</p>
          </div>
          <button className="new-task-button" onClick={() => setShowNewTaskForm(true)}>
            + New Task
          </button>
        </div>

        {showNewTaskForm && (
          <div className="modal-overlay" onClick={() => setShowNewTaskForm(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>Create New Task</h2>
              <form onSubmit={handleCreateTask}>
                <div className="form-group">
                  <label htmlFor="title">Title</label>
                  <input
                    id="title"
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Enter task title"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="assignee">Assignee</label>
                  <input
                    id="assignee"
                    type="text"
                    value={newTaskAssignee}
                    onChange={(e) => setNewTaskAssignee(e.target.value)}
                    placeholder="Enter assignee name"
                    required
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowNewTaskForm(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="primary">
                    Create Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="board">
          {statuses.map((status) => (
            <div key={status} className="board-column">
              <div className="column-header">
                <h2>{status}</h2>
                <span className="task-count">{getTasksByStatus(status).length}</span>
              </div>
              <div className="tasks-container">
                {getTasksByStatus(status).map((task) => (
                  <div key={task.id} className="task-card">
                    <div className="task-content" onClick={() => handleTaskClick(task.id)}>
                      <h3>{task.title}</h3>
                      <p className="task-assignee">👤 {task.assignee}</p>
                    </div>
                    <div className="task-actions">
                      {status !== 'Todo' && (
                        <button
                          className="move-button"
                          onClick={() => {
                            const currentIndex = statuses.indexOf(status);
                            handleMoveTask(task.id, statuses[currentIndex - 1]);
                          }}
                        >
                          ← Move Left
                        </button>
                      )}
                      {status !== 'Done' && (
                        <button
                          className="move-button"
                          onClick={() => {
                            const currentIndex = statuses.indexOf(status);
                            handleMoveTask(task.id, statuses[currentIndex + 1]);
                          }}
                        >
                          Move Right →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectBoard;
