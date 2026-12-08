# SMART ATTENDANCE CHUONI

A full-stack, role-based **College Smart Attendance Management System** built with React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB Atlas, featuring cryptographically secure, time-limited QR code attendance tracking.

## Architecture & Tech Stack

- **Frontend (`client/`):** React.js, TypeScript, Vite, Tailwind CSS, React Router, Axios, Recharts, React Hook Form, Zod, `html5-qrcode`, Lucide Icons
- **Backend (`server/`):** Node.js, Express.js, TypeScript, Mongoose (MongoDB Atlas), JWT, bcrypt, Zod, `qrcode`, Helmet, CORS, Rate Limiting

## Project Structure

```text
SMART ATTENDACE CHUONI/
├── client/                  # React + TypeScript + Tailwind CSS frontend
│   ├── public/
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── context/         # React contexts (Auth, Theme/UI)
│       ├── hooks/           # Custom React hooks
│       ├── layouts/         # Role-specific dashboard layouts
│       ├── pages/           # Admin, Assistant Lecturer, Student & Auth pages
│       ├── services/        # Axios API client & endpoint services
│       ├── types/           # Shared frontend TypeScript interfaces
│       ├── App.tsx
│       └── main.tsx
├── server/                  # Node.js + Express + TypeScript backend
│   └── src/
│       ├── config/          # Environment validation & MongoDB connection
│       ├── controllers/     # Route request handlers
│       ├── middleware/      # Auth (JWT), RBAC, rate limiting, error handling
│       ├── models/          # Mongoose schemas & indexes
│       ├── routes/          # Versioned REST API routes (/api/v1)
│       ├── services/        # Business logic (QR tokens, reports, exports)
│       ├── types/           # Backend TypeScript types & Express augmentations
│       ├── utils/           # Helpers (AppError, ApiResponse, asyncHandler)
│       ├── validators/      # Zod request validation schemas
│       ├── app.ts           # Express app configuration
│       └── server.ts        # Server entry point
├── .gitignore
└── README.md
```

## Development Phases

- [x] **Phase 1:** Project setup and architecture
- [ ] **Phase 2:** MongoDB database connection and schemas
- [ ] **Phase 3:** Authentication and role-based authorization
- [ ] **Phase 4:** Admin dashboard and management features
- [ ] **Phase 5:** Assistant Lecturer dashboard
- [ ] **Phase 6:** Student dashboard and QR Code attendance
- [ ] **Phase 7:** Reports and analytics
- [ ] **Phase 8:** Testing, security improvements, and final optimization

## Getting Started (Phase 1)

### 1. Backend Setup
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### 2. Frontend Setup
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
