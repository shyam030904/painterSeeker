# Painter Booking Web Application

A full-stack web application for booking painting services with role-based access control.

## Tech Stack
- **Frontend**: Angular 17+ with TypeScript
- **Backend**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT tokens

## Roles
- **Customer**: Post requirements, browse painters, send booking requests
- **Painter**: Accept/reject bookings, manage profile
- **Admin**: Verify painters, manage users, monitor bookings

## Project Structure
```
painterSeeker/
├── frontend/           # Angular application
├── backend/           # Node.js Express API
└── README.md
```

## Setup Instructions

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
ng serve
```

## API Base URL
- Development: http://localhost:3000/api