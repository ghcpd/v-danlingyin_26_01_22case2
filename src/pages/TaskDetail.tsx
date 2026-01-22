import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import { TaskStatus } from '../types';
import './TaskDetail.css';

const TaskDetail: React.FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const { getTaskById, getProjectById, updateTask } = useApp();
  
  const task = getTaskById(taskId || '');
  const project = task ? getProjectById(task.projectId) : undefined;

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editAssignee, setEditAssignee] = useState('');
  const [editStatus, setEditStatus] = useState<TaskStatus>('Todo');

  useEffect(() => {
    if (task) {
      setEditTitle(task.title);
      setEditAssignee(task.assignee);
      setEditStatus(task.status);
    }
  }, [task]);

  const handleSave = () => {
    if (taskId && editTitle.trim() && editAssignee.trim()) {
      updateTask(taskId, {
        title: editTitle,
        assignee: editAssignee,
        status: editStatus,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    if (task) {
      setEditTitle(task.title);
      setEditAssignee(task.assignee);
      setEditStatus(task.status);
      setIsEditing(false);
    }
  };

  const handleStatusChange = (newStatus: TaskStatus) => {
    setEditStatus(newStatus);
    if (!isEditing && taskId) {
      updateTask(taskId, { status: newStatus });
    }
  };

  if (!task || !project) {
    return (
      <div className="task-detail-page">
        <div className="container">
          <h1>Task not found</h1>
          <button onClick={() => navigate('/')}>Back to Projects</button>
        </div>
      </div>
    );
  }

  const statuses: TaskStatus[] = ['Todo', 'In Progress', 'Review', 'Done'];

  return (
    <div className="task-detail-page">
      <div className="container">
        <button className="back-button" onClick={() => navigate(`/project/${project.id}`)}>
          ← Back to Board
        </button>

        <div className="task-detail-card">
          <div className="task-detail-header">
            <div>
              <p className="project-name">{project.name}</p>
              <h1>Task Details</h1>
            </div>
            {!isEditing && (
              <button className="edit-button" onClick={() => setIsEditing(true)}>
                Edit Task
              </button>
            )}
          </div>

          <div className="task-detail-content">
            <div className="form-group">
              <label>Title</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Enter task title"
                />
              ) : (
                <p className="field-value">{task.title}</p>
              )}
            </div>

            <div className="form-group">
              <label>Assignee</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editAssignee}
                  onChange={(e) => setEditAssignee(e.target.value)}
                  placeholder="Enter assignee name"
                />
              ) : (
                <p className="field-value">👤 {task.assignee}</p>
              )}
            </div>

            <div className="form-group">
              <label>Status</label>
              <div className="status-selector">
                {statuses.map((status) => (
                  <button
                    key={status}
                    className={`status-button ${editStatus === status ? 'active' : ''}`}
                    onClick={() => handleStatusChange(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {isEditing && (
              <div className="action-buttons">
                <button className="cancel-button" onClick={handleCancel}>
                  Cancel
                </button>
                <button className="save-button" onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
