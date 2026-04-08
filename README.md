# Todo CRUD API (TypeScript + Express + MongoDB)

A simple and organized backend project with:

- Todo CRUD APIs using MongoDB and Mongoose
- TypeScript + Express app structure
- Optional Gemini API endpoint for report generation

## Tech Stack

- Node.js
- TypeScript
- Express
- MongoDB
- Mongoose
- dotenv

## Project Structure

```text
src/
	app.ts
	index.ts
	config/
		db.ts
	controllers/
		todoController.ts
		geminiController.ts
	models/
		Todo.ts
	routes/
		todoRoutes.ts
		geminiRoutes.ts
	services/
		geminiService.ts
```

## Prerequisites

- Node.js 18+
- MongoDB connection string (local or Atlas)

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
DB_URL=mongodb://127.0.0.1:27017/todo_db
GEMINI_API_KEY=your_gemini_api_key
```

Notes:

- `DB_URL` (or `MONGODB_URI`) is required for the app to start.
- `GEMINI_API_KEY` is only required when calling `/api/gemini`.

## Installation

```bash
npm install
```

## Run Commands

```bash
# Development
npm run dev

# Build TypeScript
npm run build

# Run built output
npm run start
```

## Base URL

```text
http://localhost:3000
```

## API Endpoints

### Health

#### GET /

Returns app status text.

Response:

```json
"Todo API is running"
```

### Todo APIs

Base path: `/api/todos`

#### 1) Create Todo

`POST /api/todos`

Request body:

```json
{
  "title": "Learn Docker",
  "description": "Finish assignment",
  "completed": false
}
```

Success response: `201 Created`

```json
{
  "_id": "...",
  "title": "Learn Docker",
  "description": "Finish assignment",
  "completed": false,
  "createdAt": "...",
  "updatedAt": "...",
  "__v": 0
}
```

#### 2) Get All Todos

`GET /api/todos`

Success response: `200 OK`

```json
[
  {
    "_id": "...",
    "title": "Learn Docker",
    "description": "Finish assignment",
    "completed": false,
    "createdAt": "...",
    "updatedAt": "...",
    "__v": 0
  }
]
```

#### 3) Get Todo By ID

`GET /api/todos/:id`

Success response: `200 OK`

```json
{
  "_id": "...",
  "title": "Learn Docker",
  "description": "Finish assignment",
  "completed": false,
  "createdAt": "...",
  "updatedAt": "...",
  "__v": 0
}
```

Error responses:

- `400` invalid id
- `404` todo not found

#### 4) Update Todo

`PUT /api/todos/:id`

Request body (example):

```json
{
  "title": "Learn Docker and MongoDB",
  "completed": true
}
```

Success response: `200 OK`

```json
{
  "_id": "...",
  "title": "Learn Docker and MongoDB",
  "description": "Finish assignment",
  "completed": true,
  "createdAt": "...",
  "updatedAt": "...",
  "__v": 0
}
```

#### 5) Delete Todo

`DELETE /api/todos/:id`

Success response: `200 OK`

```json
{
  "message": "todo deleted successfully"
}
```

### Gemini API

Base path: `/api`

#### POST /api/gemini

Request body:

```json
{
  "data": {
    "name": "Priya",
    "age": 29,
    "symptoms": ["irregular periods", "acne", "fatigue"]
  }
}
```

Success response: `200 OK`

```json
{
  "response": "Generated text from Gemini"
}
```

If `GEMINI_API_KEY` is missing and this endpoint is called, the API returns a server error.

## Quick cURL Examples

```bash
# Create todo
curl -X POST http://localhost:3000/api/todos \
	-H "Content-Type: application/json" \
	-d '{"title":"My first todo","description":"test"}'

# Get all todos
curl http://localhost:3000/api/todos

# Update todo
curl -X PUT http://localhost:3000/api/todos/<TODO_ID> \
	-H "Content-Type: application/json" \
	-d '{"completed":true}'

# Delete todo
curl -X DELETE http://localhost:3000/api/todos/<TODO_ID>
```

## Scripts

From `package.json`:

- `npm run dev`: Start dev server with `ts-node-dev`
- `npm run build`: Compile TypeScript to `dist/`
- `npm run start`: Run compiled server from `dist/index.js`

## Future Improvements

- Add request validation middleware (Zod or Joi)
- Add centralized error handler middleware
- Add pagination and filtering for todos
- Add tests (unit + integration)
