import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import './ProjectList.css';

const ProjectList: React.FC = () => {
  const { projects } = useApp();
  const navigate = useNavigate();

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="project-list-page">
      <div className="container">
        <h1>Team Project Management</h1>
        <p className="subtitle">Select a project to view its board</p>
        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => handleProjectClick(project.id)}
            >
              <h2>{project.name}</h2>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectList;
