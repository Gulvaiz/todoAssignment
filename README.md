# Full-Stack Todo Application (React + Express + MongoDB)

A production-ready monorepo containing a React (Vite + Tailwind) frontend and an Express.js + MongoDB (Mongoose) backend with JWT authentication and role-based access control (RBAC).

## Monorepo Structure

```
root/
 ├── client/   # React + Tailwind frontend
 ├── server/   # Express + MongoDB backend
 ├── README.md
 └── package.json (workspaces)
```

## Features

- User registration and login with JWT
- RBAC with roles: `user` (default) and `admin`
- Auth middleware attaches `req.user` from JWT
- Role middleware protects admin routes
- Todo CRUD with ownership rules; admin can manage all
- Admin endpoints to list users and manage roles

## Prerequisites

- Node.js 18+
- npm 9+
- A MongoDB database (Atlas or local)

## Environment Variables

Create `server/.env` from `server/.env.example` and set the following:

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
JWT_EXPIRES_IN=7d
```

MongoDB connection string (Compass/Atlas) you can use during setup:

```
mongodb+srv://gulvaizalam12_db_user:Llyt4TXjyqCQg33h@todoassignment.v3myk4p.mongodb.net/
```

Create `client/.env` from `client/.env.example` and set:

```
VITE_API_URL=http://localhost:5000/api
```

## Install and Run

1) Install dependencies (root workspaces):

```bash
npm install
```

2) Start backend (dev):

```bash
npm run dev:server
```

3) Start frontend (dev):

```bash
npm run dev:client
```

Or run both concurrently:

```bash
npm run dev
```

## Scripts

- `npm run dev` – run client and server concurrently
- `npm run dev:client` – Vite dev server
- `npm run dev:server` – Express with nodemon
- `npm run build:client` – production build for client
- `npm run start:server` – start server in production

## API Overview

Base URL: `/api`

- Auth
  - `POST /api/auth/register` – email, username, password (min 8), role defaults to `user`
  - `POST /api/auth/login` – email or username + password → returns JWT `{ userId, role }`
- Todos (authenticated)
  - `GET /api/todos` – user sees own; admin sees all
  - `POST /api/todos` – create todo bound to logged-in user
  - `PUT /api/todos/:id` – user edits own; admin edits any
  - `DELETE /api/todos/:id` – user deletes own; admin deletes any
  - `PATCH /api/todos/:id/complete` – toggle completion
- Admin (role `admin`)
  - `GET /api/admin/users` – list users (no passwords)
  - `PATCH /api/admin/users/:id/role` – promote/demote roles
  - `GET /api/admin/todos` – view all todos

## Frontend

- React (Vite), Tailwind CSS, React Router, Axios
- Pages: Login, Register, Todo Dashboard, Admin Dashboard
- Components: NavBar, Input, Button, TodoCard, ProtectedRoute
- Axios instance with JWT interceptor (reads from `localStorage`)

## Backend

- Express, Mongoose, JWT, bcrypt, express-validator, cors, helmet, dotenv, morgan
- Folder structure under `server/src/`:
  - `models/`, `controllers/`, `routes/`, `middleware/`, `config/`, `utils/`

## Testing (Bonus)

- Jest test placeholder for one backend endpoint (to be added)

## License

MIT


