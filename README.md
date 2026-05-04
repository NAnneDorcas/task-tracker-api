# Task Tracker API

A simple Task Tracker REST API built with Node.js, TypeScript, Express, and Zod. The service stores tasks in memory and supports CRUD operations for task management.

## Tech Stack

- Node.js 20
- TypeScript
- Express
- Zod
- Jest
- Supertest

## Setup Instructions (Windows)

1. Open PowerShell and navigate to the project folder:
   ```powershell
   cd C:\Users\njado\task-tracker-api
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the API in development mode:
   ```powershell
   npm run dev
   ```
4. Build the project:
   ```powershell
   npm run build
   ```

## NPM Scripts

- `npm run dev` - Start the API with `ts-node-dev` for local development
- `npm run build` - Compile TypeScript to JavaScript
- `npm test` - Run Jest tests

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/health` | Health check endpoint |
| POST | `/tasks` | Create a new task |
| GET | `/tasks` | List all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Task Schema

A task contains:

- `id` - unique task identifier
- `title` - task title
- `description` - task details
- `status` - one of `todo`, `in_progress`, `done`
- `createdAt` - ISO timestamp when task was created
- `updatedAt` - ISO timestamp when task was last updated

## Example cURL Requests

Health check:
```bash
curl http://localhost:3000/health
```

Create a task:
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}'
```

List tasks:
```bash
curl http://localhost:3000/tasks
```

Get a task by ID:
```bash
curl http://localhost:3000/tasks/<task-id>
```

Update a task status:
```bash
curl -X PATCH http://localhost:3000/tasks/<task-id> \
  -H "Content-Type: application/json" \
  -d '{"status":"in_progress"}'
```

Delete a task:
```bash
curl -X DELETE http://localhost:3000/tasks/<task-id>
```

## Running Tests

Run the full test suite with:
```powershell
npm test
```

## Agent Workflow Used

This repository was created and validated using an AI-assisted workflow with the following roles:

- **@backend-engineer** - implemented the API endpoints, schema validation, in-memory storage, and TypeScript setup.
- **@test-engineer** - added Jest and Supertest tests for endpoint coverage and fixed any failures.
- **@docs-writer** - generated this README documentation.

The workflow followed the repository's Copilot instructions to keep the implementation simple, readable, and testable without adding a database, authentication, Docker, or frontend.
