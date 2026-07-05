# Distributed Job Scheduler

## Overview

The Distributed Job Scheduler is a scalable backend system that manages asynchronous jobs using BullMQ, Redis, PostgreSQL, and Prisma ORM. It supports job queues, retries, delayed execution, recurring jobs, dead-letter queues, worker monitoring, and execution logging.

---

## Features

- JWT Authentication
- Organization Management
- Project Management
- Queue Management
- Immediate Jobs
- Delayed Jobs
- Cron Jobs
- Retry Policies
- Dead Letter Queue
- Worker Heartbeats
- Queue Metrics
- Execution Logs
- Dashboard
- React Frontend

---

## Technologies

Backend

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Redis
- BullMQ

Frontend

- React
- Vite
- TailwindCSS
- Axios
- Recharts

---

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Backend

```
DATABASE_URL=
JWT_SECRET=
REDIS_URL=
```

---

## API Endpoints

POST /api/auth/register

POST /api/auth/login

GET /api/projects

GET /api/queues

GET /api/jobs

GET /api/workers

GET /api/dashboard

GET /api/dlq

---

## Folder Structure

```
backend/
frontend/
```

---

## Author

Pooja Ellanti