import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './AppContext';
import ProjectList from './pages/ProjectList';
import ProjectBoard from './pages/ProjectBoard';
import TaskDetail from './pages/TaskDetail';
import './App.css';

const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProjectList />} />
          <Route path="/project/:projectId" element={<ProjectBoard />} />
          <Route path="/task/:taskId" element={<TaskDetail />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
