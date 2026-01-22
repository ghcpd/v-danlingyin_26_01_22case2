import { Project, Task } from '../types';

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website with modern design and improved UX',
  },
  {
    id: 'proj-2',
    name: 'Mobile App Development',
    description: 'Native mobile application for iOS and Android platforms',
  },
  {
    id: 'proj-3',
    name: 'API Integration',
    description: 'Integration with third-party APIs for payment processing and analytics',
  },
  {
    id: 'proj-4',
    name: 'Documentation Portal',
    description: 'Internal documentation and knowledge base system',
  },
];

export const mockTasks: Task[] = [
  // Website Redesign Tasks
  {
    id: 'task-1',
    projectId: 'proj-1',
    title: 'Design homepage mockups',
    assignee: 'Alice Johnson',
    status: 'Done',
  },
  {
    id: 'task-2',
    projectId: 'proj-1',
    title: 'Implement responsive navigation',
    assignee: 'Bob Smith',
    status: 'In Progress',
  },
  {
    id: 'task-3',
    projectId: 'proj-1',
    title: 'Create contact form',
    assignee: 'Carol White',
    status: 'Todo',
  },
  {
    id: 'task-4',
    projectId: 'proj-1',
    title: 'Review accessibility compliance',
    assignee: 'David Brown',
    status: 'Review',
  },
  {
    id: 'task-5',
    projectId: 'proj-1',
    title: 'Optimize images for web',
    assignee: 'Alice Johnson',
    status: 'Todo',
  },

  // Mobile App Tasks
  {
    id: 'task-6',
    projectId: 'proj-2',
    title: 'Setup React Native project',
    assignee: 'Bob Smith',
    status: 'Done',
  },
  {
    id: 'task-7',
    projectId: 'proj-2',
    title: 'Design app navigation flow',
    assignee: 'Eve Davis',
    status: 'In Progress',
  },
  {
    id: 'task-8',
    projectId: 'proj-2',
    title: 'Implement user authentication',
    assignee: 'Frank Miller',
    status: 'Todo',
  },
  {
    id: 'task-9',
    projectId: 'proj-2',
    title: 'Build notification system',
    assignee: 'Carol White',
    status: 'Review',
  },

  // API Integration Tasks
  {
    id: 'task-10',
    projectId: 'proj-3',
    title: 'Research payment gateway options',
    assignee: 'David Brown',
    status: 'Done',
  },
  {
    id: 'task-11',
    projectId: 'proj-3',
    title: 'Implement Stripe integration',
    assignee: 'Frank Miller',
    status: 'In Progress',
  },
  {
    id: 'task-12',
    projectId: 'proj-3',
    title: 'Add analytics tracking',
    assignee: 'Eve Davis',
    status: 'Todo',
  },

  // Documentation Portal Tasks
  {
    id: 'task-13',
    projectId: 'proj-4',
    title: 'Create documentation structure',
    assignee: 'Alice Johnson',
    status: 'In Progress',
  },
  {
    id: 'task-14',
    projectId: 'proj-4',
    title: 'Write API documentation',
    assignee: 'Bob Smith',
    status: 'Todo',
  },
  {
    id: 'task-15',
    projectId: 'proj-4',
    title: 'Setup search functionality',
    assignee: 'Carol White',
    status: 'Todo',
  },
];

// Available team members for assignment
export const teamMembers: string[] = [
  'Alice Johnson',
  'Bob Smith',
  'Carol White',
  'David Brown',
  'Eve Davis',
  'Frank Miller',
];
