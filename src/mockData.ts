import { Project, Task } from './types';

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website with modern design and improved UX',
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'Build a native mobile application for iOS and Android platforms',
  },
  {
    id: '3',
    name: 'API Integration',
    description: 'Integrate third-party APIs for payment processing and analytics',
  },
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Create wireframes for homepage',
    assignee: 'Alice Johnson',
    status: 'Done',
    projectId: '1',
  },
  {
    id: '2',
    title: 'Design color scheme and branding',
    assignee: 'Bob Smith',
    status: 'In Progress',
    projectId: '1',
  },
  {
    id: '3',
    title: 'Implement responsive navigation',
    assignee: 'Carol White',
    status: 'Review',
    projectId: '1',
  },
  {
    id: '4',
    title: 'Write content for about page',
    assignee: 'David Brown',
    status: 'Todo',
    projectId: '1',
  },
  {
    id: '5',
    title: 'Set up React Native project',
    assignee: 'Eve Davis',
    status: 'Done',
    projectId: '2',
  },
  {
    id: '6',
    title: 'Design authentication flow',
    assignee: 'Frank Miller',
    status: 'In Progress',
    projectId: '2',
  },
  {
    id: '7',
    title: 'Implement user profile screen',
    assignee: 'Grace Lee',
    status: 'Todo',
    projectId: '2',
  },
  {
    id: '8',
    title: 'Research payment APIs',
    assignee: 'Henry Wilson',
    status: 'Done',
    projectId: '3',
  },
  {
    id: '9',
    title: 'Implement Stripe integration',
    assignee: 'Iris Taylor',
    status: 'In Progress',
    projectId: '3',
  },
  {
    id: '10',
    title: 'Set up analytics dashboard',
    assignee: 'Jack Anderson',
    status: 'Todo',
    projectId: '3',
  },
];
