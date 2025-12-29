# Copilot Instructions for React CRUD Project

## Project Overview

Full-stack CRUD application for managing student records. **Frontend:** React 19 + TypeScript + Vite with React Router v7. **Backend:** Express.js with MySQL2 connection pooling. **Architecture:** Two separate npm workspaces in `front-end/` and `server/`.

## Architecture & Data Flow

- **Frontend (port 5173):** React Router handles `/` (Home - list students) and `/create` (Create student form)
- **Backend (port 8800):** Express API with MySQL. Uses `.env` for DB config (DB_HOST, DB_USER, DB_PASS, DB_NAME)
- **Communication:** Axios on Home.tsx, native fetch on Create.tsx (use fetch consistently). CORS configured to accept `http://localhost:5173`
- **Data Model:** Student = {id, name, course, email, phone}

## Key Patterns & Conventions

### React Components

- Use TypeScript `interface` for props/data (see Student interface in Home.tsx, Create.tsx)
- `useState` for form state; `useEffect` only on Home for data fetching (runs once on mount)
- Form handling: spread operator pattern `{...student, [name]: value}` for state updates
- Navigation: `useNavigate()` from react-router-dom for programmatic redirects (Create.tsx post-submit)

### API Integration

- **Home.tsx:** axios GET with `useEffect` dependency array `[]`
- **Create.tsx:** fetch POST with Content-Type header. Always error-handle with try/catch
- **Hardcoded URLs:** `http://localhost:8800` - future: move to `.env` in frontend

### Backend

- MySQL Pool for connection management (waitForConnections: true, connectionLimit: 10)
- Parameterized queries for SQL injection prevention (use `?` placeholders)
- Error handlers must return JSON with `error` or `message` field
- Routes use async/await for GET, callback-based for POST (inconsistent - standardize to async)

## Development Workflow

### Frontend

```bash
cd front-end
npm install
npm run dev          # Starts Vite on port 5173 with HMR
npm run build        # TypeScript compile + Vite bundle
npm run lint         # ESLint check
```

### Backend

```bash
cd server
npm install
npm run dev          # nodemon watched server.js
npm start            # production run
```

### Running Full Stack

- Start backend first: `npm run dev` in `server/`
- Start frontend: `npm run dev` in `front-end/` (loads http://localhost:8800 endpoints)
- Create `.env` in `server/` with DB credentials (see server.js defaults)

## Critical Dependencies

- **Frontend:** axios ^1.13.2, react-router-dom ^7.11.0, bootstrap ^5.3.8 (imported but unused)
- **Backend:** mysql2/promise, cors, dotenv, express ^4.21.2
- **DevTools:** Vite, TypeScript ~5.9.3, ESLint 9.39.1

## Common Tasks

### Add New CRUD Route

1. Backend: Add endpoint in `server.js` with parameterized query (async/await preferred)
2. Frontend: Create component with form state + fetch/axios call
3. Ensure error responses include JSON error field
4. Use react-router useNavigate() to redirect on success

### Modify Student Schema

Update `interface Student` in **both** Home.tsx and Create.tsx, backend POST validation, and SQL table schema.

### Debug Tips

- Frontend: Browser DevTools network tab checks request payload to `http://localhost:8800`
- Backend: `console.error()` in error handlers; check `.env` DB settings if connection fails
- Common issue: port 5173 or 8800 already in use; kill process or change in vite.config.ts / PORT env var

## Files to Know

- [front-end/src/App.tsx](front-end/src/App.tsx) - Route definitions
- [front-end/src/Home.tsx](front-end/src/Home.tsx) - Student list display + axios pattern
- [front-end/src/Create.tsx](front-end/src/Create.tsx) - Create form + fetch pattern
- [server/server.js](server/server.js) - All API endpoints, DB config, CORS setup
