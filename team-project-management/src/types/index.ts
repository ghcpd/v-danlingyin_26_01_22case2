// Entity types for the application

export type TaskStatus = 'Todo' | 'In Progress' | 'Review' | 'Done';

export interface Project {
  id: string;
  name: string;
  description: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  assignee: string;
  status: TaskStatus;
}
