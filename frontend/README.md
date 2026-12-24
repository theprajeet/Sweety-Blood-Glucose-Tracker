# Sweety – Frontend

React (Vite) client for the Sweety Blood Glucose Tracker.

## Prerequisites

- Node.js (v18+ recommended)
- Backend API running locally (see [../backend/README.md](../backend/README.md))

## Setup

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Environment variables (optional)

By default, API requests go to `http://localhost:3000/api`. If your backend runs elsewhere, create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

## Running the Client

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Structure

- `src/pages/` — Login, Register, Dashboard
- `src/components/` — Reading form, report cards, monthly trend chart, and protected route wrapper
- `src/services/` — API client setup with automatic authentication header handling
- `src/index.css` & `src/App.css` — Global variables and component-ordered styles