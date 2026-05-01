# Team Task Manager

A full-stack, production-ready project management application built with the MERN stack (MongoDB, Express, React, Node.js). 

This application allows teams to organize projects, assign tasks, track progress, and manage role-based access.

## Features

- **Authentication & Authorization**: Secure login and registration using JWT (JSON Web Tokens) and bcrypt password hashing. Role-based access control (Admin vs. Member).
- **Project Management**: Create, update, and delete projects. View projects you own or are a member of.
- **Task Management**: Create tasks within projects, assign them to team members, set due dates, and track statuses (To Do, In Progress, Completed).
- **Dashboard Overview**: Get a bird's-eye view of your productivity with real-time statistics and an overdue task highlighting system.
- **Modern UI/UX**: Fully responsive and beautiful interface built with React and Tailwind CSS.

## Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS
- React Router DOM
- Axios
- Date-fns
- Heroicons

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JSON Web Tokens (JWT)
- Bcrypt.js

## Project Structure

This repository is split into two main directories:
- `/backend`: The RESTful Node.js API.
- `/frontend`: The React application.

## Local Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- MongoDB installed locally or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory (if not present) and add your environment variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:3000`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current logged-in user

### Projects
- `GET /api/projects` - Get all projects for user
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - Get all tasks for user
- `GET /api/projects/:projectId/tasks` - Get tasks for a specific project
- `POST /api/projects/:projectId/tasks` - Create a task in a project
- `PUT /api/tasks/:id` - Update task (status, etc.)
- `DELETE /api/tasks/:id` - Delete task

---
*Built as a Full Stack Software Engineer portfolio project.*
