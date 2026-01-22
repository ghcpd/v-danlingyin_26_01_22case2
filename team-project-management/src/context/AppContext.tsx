import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Project, Task, TaskStatus } from '../types';
import { mockProjects, mockTasks, teamMembers } from '../data/mockData';

interface AppContextType {
  // Projects
  projects: Project[];
  getProject: (id: string) => Project | undefined;
  
  // Tasks
  tasks: Task[];
  getTasksByProject: (projectId: string) => Task[];
  getTask: (id: string) => Task | undefined;
  createTask: (projectId: string, title: string, assignee: string) => Task;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'projectId'>>) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
  deleteTask: (id: string) => void;
  
  // Team members
  teamMembers: string[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [projects] = useState<Project[]>(mockProjects);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const getProject = useCallback((id: string) => {
    return projects.find(p => p.id === id);
  }, [projects]);

  const getTasksByProject = useCallback((projectId: string) => {
    return tasks.filter(t => t.projectId === projectId);
  }, [tasks]);

  const getTask = useCallback((id: string) => {
    return tasks.find(t => t.id === id);
  }, [tasks]);

  const createTask = useCallback((projectId: string, title: string, assignee: string): Task => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      projectId,
      title,
      assignee,
      status: 'Todo',
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'projectId'>>) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  }, []);

  const moveTask = useCallback((id: string, newStatus: TaskStatus) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, status: newStatus } : task
    ));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const value: AppContextType = {
    projects,
    getProject,
    tasks,
    getTasksByProject,
    getTask,
    createTask,
    updateTask,
    moveTask,
    deleteTask,
    teamMembers,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
