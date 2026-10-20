# Project Management Tool

A responsive project and task dashboard built with React, Express, and MongoDB. It supports project and task CRUD, progress tracking, search, status filters, and a persisted dark-mode preference.

## Requirements

- Node.js 18 or newer and npm
- MongoDB running locally or a MongoDB connection string

## Setup

1. Copy `backend/.env.example` to `backend/.env` and configure `MONGO_URI` and a private `JWT_SECRET`. Do not commit `.env`.
2. Install backend packages and start the API:

   ```powershell
   cd backend
   npm install
   npm start
   ```

   The API listens on port `5000` by default. Set `PORT` in `backend/.env` to change it.
3. In a separate terminal, install and start the React frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

   Open the local Vite URL shown in the terminal. The frontend uses `http://localhost:5000` by default. To use another API URL, set `VITE_API_URL` in `frontend/.env` (for example `VITE_API_URL=http://localhost:5000`).

## Frontend pages

- `/` — dashboard statistics and recent projects
- `/projects` — create, search, filter, and manage projects and tasks
- `/projects/:projectId` — edit a project and manage its tasks
- `/tasks` — search and filter tasks across projects

## API endpoints

All request/response bodies use JSON. Errors use `{ "message": "..." }`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API health message |
| POST | `/api/auth/register` | Register a user (`name`, `email`, `password`; password must be at least 8 characters) |
| POST | `/api/auth/login` | Log in (`email`, `password`); returns a JWT |
| GET | `/api/projects` | List projects |
| POST | `/api/projects/create` | Create a project (`title`, `description`) |
| PUT | `/api/projects/update/:id` | Update a project (`title`, `description`) |
| DELETE | `/api/projects/delete/:id` | Delete a project and its tasks |
| POST | `/api/tasks/create` | Create a task (`title`, optional `description`, `projectId`) |
| GET | `/api/tasks/project/:projectId` | List tasks for a project |
| PUT | `/api/tasks/update/:id` | Change task status (`To Do`, `In Progress`, or `Completed`) |
| PUT | `/api/tasks/edit/:id` | Edit task title and description |
| DELETE | `/api/tasks/delete/:id` | Delete a task |

Invalid input returns `400`, missing resources/routes return `404`, duplicate users return `409`, and unauthenticated login failures return `401`.

## Project structure

```text
backend/
  middleware/     Shared input validation and error handling
  models/         Mongoose User, Project, and Task models
  routes/         Auth, project, and task API routes
frontend/
  src/
    components/   Reusable React UI components
    pages/        Dashboard, projects, project detail, and tasks
  style.css       Existing responsive dashboard styles
screenshots/
```

## Existing screenshots

The `screenshots/` folder contains example dashboard, project, search, and filter views.
