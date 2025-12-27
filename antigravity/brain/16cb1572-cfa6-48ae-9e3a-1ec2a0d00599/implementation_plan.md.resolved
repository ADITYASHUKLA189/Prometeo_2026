# Implementation Plan - Real-Time Incident Reporting Backend

## User Review Required
> [!NOTE]
> De-duplication logic will assume that if an incident of the same **type** is reported within **100 meters** and **30 minutes** of an existing active incident, it counts as a duplicate (incrementing a counter) rather than a new record.

## Proposed Architecture

### Directory Structure
```
src/
├── config/
│   └── box.js          # DB Connection
├── controllers/
│   └── incident.js     # Request Handlers
├── models/
│   └── Incident.js     # Mongoose Schema
├── routes/
│   └── incident.js     # API Routes
├── services/
│   └── socket.js       # Socket.IO logic
├── utils/
│   └── geo.js          # Helper for distance/dedup
├── app.js              # Express App setup
└── server.js           # Server entry point
```

## Proposed Changes

### Dependencies
- `express`
- `mongoose`
- `socket.io`
- `cors`
- `dotenv`
- `morgan`

### Database Schema (Incident)
- `type`: String (required)
- `description`: String
- `location`: GeoJSON Point { type: "Point", coordinates: [long, lat] }
- `status`: String (enum: ['REPORTED', 'VERIFIED', 'RESOLVED'], default: 'REPORTED')
- `upvotes`: Number (default: 0)
- `reportCount`: Number (default: 1)
- `createdAt`: Date

### API Endpoints
#### [NEW] src/routes/incident.js
- `POST /api/incidents`
    - Logic: Check for duplicates. If duplicate, increment `reportCount` and emit update. If new, save and emit new.
- `GET /api/incidents`
    - filters: `status`, `type`.
- `PATCH /api/incidents/:id/upvote`
    - Logic: Increment upvotes, emit update.
- `PATCH /api/incidents/:id/status`
    - Logic: Update status (Admin), emit update.

### Real-Time Updates
- Socket Event: `incident:new` (Payload: Incident Data)
- Socket Event: `incident:updated` (Payload: Incident Data)

## Verification Plan
### Manual Verification
- Start server.
- Use a tool like Postman or simple `curl` commands to:
    1. Create an incident.
    2. Try to create a duplicate incident (verify `reportCount` increases).
    3. Get list of incidents.
    4. Upvote an incident.
    5. Connect a Socket.IO client to listen for events.
