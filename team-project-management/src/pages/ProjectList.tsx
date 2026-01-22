import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './ProjectList.css';

export function ProjectList() {
  const { projects, getTasksByProject } = useApp();

  const getTaskStats = (projectId: string) => {
    const tasks = getTasksByProject(projectId);
    const total = tasks.length;
    const done = tasks.filter(t => t.status === 'Done').length;
    return { total, done };
  };

  return (
    <div className="project-list-page">
      <header className="page-header">
        <h1>Team Project Management</h1>
        <p className="subtitle">Select a project to view its board</p>
      </header>

      <div className="projects-grid">
        {projects.map(project => {
          const stats = getTaskStats(project.id);
          const progress = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

          return (
            <Link 
              key={project.id} 
              to={`/project/${project.id}`}
              className="project-card"
            >
              <div className="project-card-content">
                <h2 className="project-name">{project.name}</h2>
                <p className="project-description">{project.description}</p>
                
                <div className="project-stats">
                  <div className="stat">
                    <span className="stat-value">{stats.total}</span>
                    <span className="stat-label">Tasks</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{stats.done}</span>
                    <span className="stat-label">Completed</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{progress}%</span>
                    <span className="stat-label">Progress</span>
                  </div>
                </div>

                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="project-card-arrow">→</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
