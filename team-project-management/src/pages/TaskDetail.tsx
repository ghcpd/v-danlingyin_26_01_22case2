import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TaskStatus } from '../types';
import './TaskDetail.css';

const STATUS_OPTIONS: TaskStatus[] = ['Todo', 'In Progress', 'Review', 'Done'];

const STATUS_COLORS: Record<TaskStatus, string> = {
  'Todo': '#6c757d',
  'In Progress': '#0d6efd',
  'Review': '#fd7e14',
  'Done': '#198754',
};

export function TaskDetail() {
  const { projectId, taskId } = useParams<{ projectId: string; taskId: string }>();
  const navigate = useNavigate();
  const { getProject, getTask, updateTask, deleteTask, teamMembers } = useApp();

  const project = projectId ? getProject(projectId) : undefined;
  const task = taskId ? getTask(taskId) : undefined;

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editAssignee, setEditAssignee] = useState('');

  useEffect(() => {
    if (task) {
      setEditTitle(task.title);
      setEditAssignee(task.assignee);
    }
  }, [task]);

  if (!project || !task) {
    return (
      <div className="not-found">
        <h2>Task not found</h2>
        <Link to="/">← Back to Projects</Link>
      </div>
    );
  }

  const handleSave = () => {
    if (editTitle.trim() && editAssignee) {
      updateTask(task.id, {
        title: editTitle.trim(),
        assignee: editAssignee,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditAssignee(task.assignee);
    setIsEditing(false);
  };

  const handleStatusChange = (newStatus: TaskStatus) => {
    updateTask(task.id, { status: newStatus });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      navigate(`/project/${projectId}`);
    }
  };

  return (
    <div className="task-detail-page">
      <div className="task-detail-container">
        <header className="detail-header">
          <Link to={`/project/${projectId}`} className="back-link">
            ← Back to {project.name}
          </Link>
        </header>

        <div className="task-detail-card">
          <div className="task-header">
            <div className="task-id">Task #{task.id.split('-')[1]}</div>
            <div className="task-header-actions">
              {!isEditing && (
                <button 
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  ✏️ Edit
                </button>
              )}
              <button 
                className="delete-btn"
                onClick={handleDelete}
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          {isEditing ? (
            <div className="edit-form">
              <div className="form-group">
                <label htmlFor="editTitle">Title</label>
                <input
                  id="editTitle"
                  type="text"
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label htmlFor="editAssignee">Assignee</label>
                <select
                  id="editAssignee"
                  value={editAssignee}
                  onChange={e => setEditAssignee(e.target.value)}
                >
                  {teamMembers.map(member => (
                    <option key={member} value={member}>{member}</option>
                  ))}
                </select>
              </div>

              <div className="edit-actions">
                <button className="btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
                <button 
                  className="btn-primary" 
                  onClick={handleSave}
                  disabled={!editTitle.trim() || !editAssignee}
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="task-content">
              <h1 className="task-title">{task.title}</h1>
              
              <div className="task-meta">
                <div className="meta-item">
                  <label>Assignee</label>
                  <div className="assignee-display">
                    <span className="avatar">
                      {task.assignee.split(' ').map(n => n[0]).join('')}
                    </span>
                    <span className="assignee-name">{task.assignee}</span>
                  </div>
                </div>

                <div className="meta-item">
                  <label>Project</label>
                  <span className="project-name">{project.name}</span>
                </div>
              </div>
            </div>
          )}

          <div className="status-section">
            <label>Status</label>
            <div className="status-buttons">
              {STATUS_OPTIONS.map(status => (
                <button
                  key={status}
                  className={`status-btn ${task.status === status ? 'active' : ''}`}
                  style={{
                    '--status-color': STATUS_COLORS[status],
                  } as React.CSSProperties}
                  onClick={() => handleStatusChange(status)}
                >
                  {task.status === status && <span className="check">✓</span>}
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="workflow-section">
            <label>Workflow Actions</label>
            <div className="workflow-buttons">
              {task.status !== 'Todo' && (
                <button 
                  className="workflow-btn prev"
                  onClick={() => {
                    const currentIndex = STATUS_OPTIONS.indexOf(task.status);
                    if (currentIndex > 0) {
                      handleStatusChange(STATUS_OPTIONS[currentIndex - 1]);
                    }
                  }}
                >
                  ← Move to {STATUS_OPTIONS[STATUS_OPTIONS.indexOf(task.status) - 1]}
                </button>
              )}
              {task.status !== 'Done' && (
                <button 
                  className="workflow-btn next"
                  onClick={() => {
                    const currentIndex = STATUS_OPTIONS.indexOf(task.status);
                    if (currentIndex < STATUS_OPTIONS.length - 1) {
                      handleStatusChange(STATUS_OPTIONS[currentIndex + 1]);
                    }
                  }}
                >
                  Move to {STATUS_OPTIONS[STATUS_OPTIONS.indexOf(task.status) + 1]} →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
