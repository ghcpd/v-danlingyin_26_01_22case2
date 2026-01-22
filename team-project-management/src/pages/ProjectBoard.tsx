import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TaskStatus } from '../types';
import './ProjectBoard.css';

const STATUS_COLUMNS: TaskStatus[] = ['Todo', 'In Progress', 'Review', 'Done'];

const STATUS_COLORS: Record<TaskStatus, string> = {
  'Todo': '#6c757d',
  'In Progress': '#0d6efd',
  'Review': '#fd7e14',
  'Done': '#198754',
};

export function ProjectBoard() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { getProject, getTasksByProject, createTask, moveTask, teamMembers } = useApp();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');

  const project = projectId ? getProject(projectId) : undefined;
  const tasks = projectId ? getTasksByProject(projectId) : [];

  if (!project) {
    return (
      <div className="not-found">
        <h2>Project not found</h2>
        <Link to="/">← Back to Projects</Link>
      </div>
    );
  }

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim() && newTaskAssignee) {
      createTask(projectId!, newTaskTitle.trim(), newTaskAssignee);
      setNewTaskTitle('');
      setNewTaskAssignee('');
      setShowCreateModal(false);
    }
  };

  const handleMoveTask = (taskId: string, direction: 'left' | 'right') => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const currentIndex = STATUS_COLUMNS.indexOf(task.status);
    const newIndex = direction === 'left' ? currentIndex - 1 : currentIndex + 1;
    
    if (newIndex >= 0 && newIndex < STATUS_COLUMNS.length) {
      moveTask(taskId, STATUS_COLUMNS[newIndex]);
    }
  };

  return (
    <div className="project-board-page">
      <header className="board-header">
        <div className="header-left">
          <Link to="/" className="back-link">← Projects</Link>
          <div className="project-info">
            <h1>{project.name}</h1>
            <p>{project.description}</p>
          </div>
        </div>
        <button 
          className="create-task-btn"
          onClick={() => setShowCreateModal(true)}
        >
          + New Task
        </button>
      </header>

      <div className="board-container">
        <div className="board-columns">
          {STATUS_COLUMNS.map(status => (
            <div key={status} className="board-column">
              <div 
                className="column-header"
                style={{ borderTopColor: STATUS_COLORS[status] }}
              >
                <h3>{status}</h3>
                <span className="task-count">{getTasksByStatus(status).length}</span>
              </div>
              
              <div className="column-tasks">
                {getTasksByStatus(status).map(task => (
                  <div 
                    key={task.id} 
                    className="task-card"
                    onClick={() => navigate(`/project/${projectId}/task/${task.id}`)}
                  >
                    <h4 className="task-title">{task.title}</h4>
                    <div className="task-assignee">
                      <span className="avatar">
                        {task.assignee.split(' ').map(n => n[0]).join('')}
                      </span>
                      <span className="assignee-name">{task.assignee}</span>
                    </div>
                    
                    <div className="task-actions" onClick={e => e.stopPropagation()}>
                      <button
                        className="move-btn"
                        disabled={status === 'Todo'}
                        onClick={() => handleMoveTask(task.id, 'left')}
                        title="Move to previous status"
                      >
                        ←
                      </button>
                      <button
                        className="move-btn"
                        disabled={status === 'Done'}
                        onClick={() => handleMoveTask(task.id, 'right')}
                        title="Move to next status"
                      >
                        →
                      </button>
                    </div>
                  </div>
                ))}
                
                {getTasksByStatus(status).length === 0 && (
                  <div className="empty-column">
                    No tasks
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Task Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Create New Task</h2>
            <form onSubmit={handleCreateTask}>
              <div className="form-group">
                <label htmlFor="taskTitle">Task Title</label>
                <input
                  id="taskTitle"
                  type="text"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  placeholder="Enter task title..."
                  autoFocus
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="taskAssignee">Assignee</label>
                <select
                  id="taskAssignee"
                  value={newTaskAssignee}
                  onChange={e => setNewTaskAssignee(e.target.value)}
                  required
                >
                  <option value="">Select assignee...</option>
                  {teamMembers.map(member => (
                    <option key={member} value={member}>{member}</option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn-primary"
                  disabled={!newTaskTitle.trim() || !newTaskAssignee}
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
