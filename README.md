# Team Project Management

A complete project management web application built with React, TypeScript, and Vite.

## Features

### Project List
- Display all projects with descriptions
- Click any project to view its board

### Project Board
- View tasks organized by status (Todo, In Progress, Review, Done)
- Create new tasks with title and assignee
- Move tasks between statuses using control buttons
- Click any task to view details
- Task counts displayed for each status column

### Task Detail
- View complete task information
- Edit task title and assignee
- Change task status with visual selector
- Changes reflect immediately on the board

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Page navigation
- **Context API** - State management

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Application Structure

```
src/
├── pages/
│   ├── ProjectList.tsx       # Project list page
│   ├── ProjectList.css
│   ├── ProjectBoard.tsx      # Project board with kanban view
│   ├── ProjectBoard.css
│   ├── TaskDetail.tsx        # Task detail and edit page
│   └── TaskDetail.css
├── AppContext.tsx            # Global state management
├── types.ts                  # TypeScript interfaces
├── mockData.ts               # Mock data for projects and tasks
├── App.tsx                   # Main app with routing
├── App.css                   # Global styles
└── main.tsx                  # Application entry point
```

## Mock Data

The application uses mock data with:
- 3 sample projects (Website Redesign, Mobile App Development, API Integration)
- 10 tasks distributed across projects and statuses
- Various team members as assignees

All changes are maintained in memory during the session (no persistence).

## Usage

1. **Start at Project List** - View all available projects
2. **Select a Project** - Click any project card to open its board
3. **View Tasks** - See tasks organized by status columns
4. **Create Tasks** - Click "New Task" button to add tasks
5. **Move Tasks** - Use "Move Left" and "Move Right" buttons to change status
6. **Edit Tasks** - Click any task to view details and edit
7. **Update Status** - Click status buttons to change task workflow state

## Notes

- No authentication required
- No data persistence (changes reset on page refresh)
- Fully responsive design
- All interactions update immediately across the application
