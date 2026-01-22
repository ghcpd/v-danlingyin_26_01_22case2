export type TaskStatus = 'Todo' | 'In Progress' | 'Review' | 'Done';

export interface Project {
  id: string;
  name: string;
  description: string;
}

export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: TaskStatus;
  projectId: string;
}
