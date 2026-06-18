# Task Tracker

A simple full-stack task management app. Users can add tasks with a title, due date, and priority, mark them done, search/filter the list, and see pending/done counts at a glance. Tasks that are overdue and not marked done are automatically flagged as expired.

## Tech Stack

- **Database:** PostgreSQL
- **Backend:** Django + Django REST Framework
- **Frontend:** Angular (standalone components)

## Features

- Add a task with title (required), due date (required), priority (required), and optional description
- View tasks sorted by due date, nearest first
- Mark a task Done / Not Done with a single click — counters update immediately
- Delete a task with a confirmation modal
- Filter by status (All / Pending / Done) and priority (All / Low / Medium / High)
- Search tasks by title
- Pagination — 10 tasks per page

## Setup Instructions

### 1. Database (PostgreSQL)

1. Create a database named `task_tracker` (via pgAdmin or `createdb task_tracker`)
2. Run the schema script:
```bash
   psql -d task_tracker -f backend/db/schema.sql
```
3. (Optional) Seed sample data:
```bash
   psql -d task_tracker -f backend/db/seed.sql
```

### 2. Backend (Django)

1. Navigate to the backend folder and create a virtual environment:
```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate
```
2. Install dependencies:
```bash
   pip install django djangorestframework psycopg2-binary django-cors-headers
```
3. Update `config/settings.py` with your PostgreSQL credentials (`DATABASES` section)
4. Run the server:
```bash
   python manage.py runserver
```
   API will be available at `http://localhost:8000/api/tasks/`

### 3. Frontend (Angular)

1. Navigate to the frontend folder and install dependencies:
```bash
   cd frontend/task-tracker-frontend
   npm install
```
2. Run the dev server:
```bash
   ng serve
```
3. Open `http://localhost:4200` in your browser

## Screenshots

**Full task tracker view**
![Task Tracker](screenshots/task-tracker.png)

**Validation on required fields (title, due date, priority)**
![Validation error](screenshots/validation-error.png)

**Delete confirmation**
![Delete confirmation](screenshots/delete-confirmation.png)

**Filtering by status and priority**
![Filter list](screenshots/filter-list.png)

**Search by title**
![Search box](screenshots/search-box.png)

**Pagination (10 tasks per page)**
![Pagination](screenshots/pagination.png)

## Assumptions Made

- Due date is enforced as required on the Angular form, even though the original schema allows it to be nullable at the database level — this was a deliberate choice for better task tracking, but the API itself will still accept a task without a due date if called directly.
- Filtering, searching, and pagination are handled client-side after fetching all tasks from the API, since the dataset for a single-user app is expected to stay small.
- A task is considered "expired" if it is not marked done and its due date is earlier than today's date. Expired tasks are shown in a separate section below the main list and are excluded from the pending/done counters.
- This is a single-user application with no authentication or multi-user support.
- The UI is intentionally plain (no UI framework or polished styling) per the brief's guidance that pixel-perfect design isn't being assessed.

## What I Would Do Next

- Add deployment (e.g. Render for backend, Vercel/Netlify for frontend)
- Add a loading/spinner state while API calls are in flight
- Add backend-level validation matching the frontend's required fields
- Add unit tests for both the Django views and Angular components