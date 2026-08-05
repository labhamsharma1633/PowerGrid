# ⚡ PowerGrid Fault Localization System

A full-stack application for monitoring power distribution networks, processing telemetry data from utility poles, detecting electrical faults, and visualizing incidents through a real-time dashboard.

---

## Features

### Backend
- RESTful APIs using Express.js
- MongoDB Atlas integration with Mongoose
- Repository-Service-Controller architecture
- Telemetry packet processing
- Duplicate packet detection
- Out-of-order packet detection
- Fault localization engine
- Incident creation workflow
- Database seed script
- Fault simulation utility

### Frontend
- React + Vite dashboard
- Summary cards
- Telemetry monitoring table
- Incident monitoring table
- Pole network visualization
- Telemetry submission form
- Axios API integration

---

## Tech Stack

### Frontend
- React
- Vite
- Axios
- React Router
- Tailwind CSS
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Helmet
- CORS

---

# Project Structure

```
PowerGrid/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── localization/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── seed/
│   │   ├── services/
│   │   ├── simulator/
│   │   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│
└── README.md
```

---

# System Architecture

```
Telemetry Device
        │
        ▼
Express API
        │
        ▼
Telemetry Service
        │
        ▼
Fault Localization Engine
        │
        ▼
Incident Service
        │
        ▼
MongoDB Atlas
        │
        ▼
React Dashboard
```

---

# API Endpoints

## Telemetry

### POST

```
POST /api/telemetry
```

Receive telemetry packets.

### GET

```
GET /api/telemetry
```

Retrieve telemetry history.

---

## Poles

```
GET /api/poles
```

Retrieve all poles.

---

## Transformers

```
GET /api/transformers
```

Retrieve all transformers.

---

## Incidents

```
GET /api/incidents
```

Retrieve all incidents.

---

# Sample Telemetry Request

```json
{
  "poleId": "6a720bc9dac54f9922445061",
  "status": "ON",
  "sequenceNumber": 999999999,
  "timestamp": "2026-08-05T10:00:00Z"
}
```

---

# Running the Project

## Backend

```bash
cd backend
npm install
npm run dev
```

---

## Seed Database

```bash
npm run seed
```

---

## Run Fault Simulator

```bash
npm run simulate
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# Implemented Functionality

- Express server setup
- MongoDB Atlas connection
- Repository pattern
- Service layer
- Controller layer
- Telemetry ingestion
- Duplicate packet validation
- Out-of-order packet validation
- Fault localization
- Incident generation
- Dashboard integration
- Seed data generation
- Fault simulator

---

# Testing

Successfully tested:

- MongoDB connection
- Telemetry API
- Pole API
- Transformer API
- Incident API
- Dashboard integration
- Data persistence
- Fault simulation

---

# Future Improvements

- Live telemetry updates using WebSockets
- Interactive pole network visualization
- User authentication
- Historical analytics dashboard
- Deployment using Docker

---

# Author

**Labham Sharma**

B.Tech Computer Science Engineering

Lovely Professional University

GitHub: https://github.com/labhamsharma1633