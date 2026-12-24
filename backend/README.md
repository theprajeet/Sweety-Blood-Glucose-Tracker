# Sweety – Backend

Node.js + Express REST API connected to PostgreSQL, structured using MVC.

## Prerequisites

- Node.js (v18+ recommended)
- PostgreSQL

## Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env` and fill in your local database credentials and a JWT secret:

```bash
cp .env.example .env
```

Example `.env`:

```env
PORT=3000
DB_USER=postgres
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sweety_db
JWT_SECRET=your_jwt_secret_here
```

### 3. Create the database and tables

```bash
psql -U postgres -h localhost -c "CREATE DATABASE sweety_db;"
psql -U postgres -h localhost -d sweety_db -f schema.sql
```

## Running the Server

```bash
npm run dev
# or
node server.js
```

Server runs on `http://localhost:3000` (or the `PORT` set in `.env`).

## Running Tests

```bash
node --test
```

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| `GET` | `/api/health` | No | Checks API and PostgreSQL connection |
| `POST` | `/api/auth/register` | No | Registers a new user |
| `POST` | `/api/auth/login` | No | Logs in and returns a JWT |
| `GET` | `/api/readings` | Yes | Lists readings (optional `?date=YYYY-MM-DD`) |
| `POST` | `/api/readings` | Yes | Adds a reading |
| `PUT` | `/api/readings/:id` | Yes | Updates a reading |
| `DELETE` | `/api/readings/:id` | Yes | Deletes a reading |
| `GET` | `/api/reports?date=YYYY-MM-DD` | Yes | Returns Daily, Month-to-date, and Previous month reports |