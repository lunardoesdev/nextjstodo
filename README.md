# Todo App

A multi-user todo application built with Next.js 16, SQLite, and Tailwind CSS v4.

![Screenshot](screenshot/screenshot.png)

## Features

- User registration and authentication
- Create, complete, and delete todos
- User-specific todo lists
- Clean, minimal UI with dark mode support
- Server-side rendering with Server Actions

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Database**: SQLite (better-sqlite3)
- **Styling**: Tailwind CSS v4
- **Authentication**: Cookie-based sessions with password hashing

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
  layout.tsx         # Root layout with metadata
  page.tsx           # Landing page (redirects based on auth)
  login/page.tsx     # Login form
  register/page.tsx  # Registration form
  todos/page.tsx     # Main todo list (protected)

lib/
  db.ts              # SQLite database connection
  db-schema.ts       # Database schema initialization
  auth.ts            # Password hashing and session management
  actions/
    auth.ts          # Login, register, logout server actions
    todos.ts         # Todo CRUD server actions

components/
  todo-form.tsx      # Add todo input form
  todo-item.tsx      # Single todo row with checkbox and delete
```

## Database Schema

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  completed INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Usage

1. Register a new account at `/register`
2. Log in at `/login`
3. Add, complete, and delete todos at `/todos`
4. Sign out using the button in the header

## Build

```bash
npm run build
npm start
```
