# Sweety – Blood Glucose Tracker

A full-stack web application built with Node.js, Express, PostgreSQL, and React that lets users log up to 4 blood glucose readings per day and review daily and monthly summaries.

## Task & Objectives

The goal was to build **Sweety**, a small blood glucose tracker for diabetes patients using a Node.js + Express API, PostgreSQL database, and React frontend.

### Core objectives:
- **Authentication:** Users can register (name, email, password) and log in. Passwords are stored hashed with `bcrypt` (never plain text), and each user only sees their own readings.
- **Readings CRUD:** Add, view, edit, and delete readings with a date, time slot (`Morning (fasting)`, `After breakfast`, `After lunch`, `After dinner`), and value in mg/dl.
- **Validation:** Enforce clear UI and API error messages for:
  - Missing glucose value
  - Value outside whole numbers between 40 and 600 mg/dl
  - Duplicate reading for the same slot on the same day
  - More than 4 readings in a single day
  - Future dates
- **Reports:** Display highest, lowest, average (rounded to 1 decimal), and reading count with a friendly empty state for:
  - **Daily** — selected date (plus the list of readings with their slots)
  - **Month-to-date** — 1st of the selected month to the selected date
  - **Previous month** — full previous calendar month
- **Bonus implemented:** Monthly trend line chart using Recharts.

## Setup & Installation

Backend and frontend setup instructions are split into their respective folders:

- **Backend setup (PostgreSQL, `.env`, API routes):** [backend/README.md](./backend/README.md)
- **Frontend setup (install, `.env`, running Vite):** [frontend/README.md](./frontend/README.md)

## Approach

When I started building Sweety, my main focus was keeping the project easy to follow and genuinely useful without overcomplicating it.

- **Keeping the backend organized:** I wanted a clear separation between how requests come in, how the rules are checked, and how data is saved. Splitting those responsibilities made debugging much simpler because I always knew where to look when something didn't behave right.

- **Catching bad data early and reliably:** One of the core requirements was strict validation with clear error messages. Instead of relying on just the browser form, I decided to enforce the same rules on the server and at the database level. That way, users get instant feedback when they type something invalid, while the database still protects itself from duplicate or out-of-range entries no matter how a request arrives.

- **Dealing with date and timezone quirks:** A tricky issue with calendar-based apps is that dates can silently shift by a day depending on the user's timezone. I made sure dates are treated strictly as calendar days from start to finish, and handled previous-month boundaries carefully so edge cases like different month lengths and the jump from January back to December work accurately.

- **Keeping the dashboard fast and in sync:** When adding the monthly trend chart, I didn't want the user to see out-of-sync numbers or wait on an extra round trip every time they changed the report date. Sending the chart data along with the report summary kept everything tightly aligned with a single refresh.

- **Choosing a simple, readable UI:** Since the app is meant for quickly logging and reviewing health numbers, I went with a clean, high-contrast black-and-white layout with rounded cards. It keeps the numbers, time slots, and error messages front and center without unnecessary distractions.

## Screenshots

- **Login / Register**

  ![Login Screen](./assets/SignIn%20Page.png)

- **Dashboard (Readings & Form)**

  ![Dashboard](./assets/Dashbaord.png)

- **Reports & Monthly Trend Chart**

  ![Reports and Chart](./assets/Reports%20and%20Chart.png)

- **Demo Recording:** 

[Watch demo video](./assets/Demo-video.mp4)


## Notes

### Assumptions
- Dates are evaluated in the user's local calendar date (`YYYY-MM-DD`).
- Glucose values must be whole integers between `40` and `600` mg/dl.
- Each user can log at most 4 readings per day, one per time slot.

### What I'd improve with more time
- Add pagination (`?page=1&limit=20`) and date-range/slot filters on `GET /api/readings`.
- Add CSV export so users can download or share their readings.
- Add a profile page to update name, email, or password.