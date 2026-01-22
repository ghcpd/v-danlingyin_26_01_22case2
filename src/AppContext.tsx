import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Project, Task, TaskStatus } from './types';
import { mockProjects, mockTasks } from './mockData';

interface AppContextType {
  projects: Project[];
  tasks: Task[];
  createTask: (projectId: string, title: string, assignee: string) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  getTasksByProject: (projectId: string) => Task[];
  getProjectById: (projectId: string) => Project | undefined;
  getTaskById: (taskId: string) => Task | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects] = useState<Project[]>(mockProjects);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const createTask = (projectId: string, title: string, assignee: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      assignee,
      status: 'Todo',
      projectId,
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const getTasksByProject = (projectId: string): Task[] => {
    return tasks.filter(task => task.projectId === projectId);
  };

  const getProjectById = (projectId: string): Project | undefined => {
    return projects.find(project => project.id === projectId);
  };

  const getTaskById = (taskId: string): Task | undefined => {
    return tasks.find(task => task.id === taskId);
  };

  return (
    <AppContext.Provider
      value={{
        projects,
        tasks,
        createTask,
        updateTask,
        getTasksByProject,
        getProjectById,
        getTaskById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
