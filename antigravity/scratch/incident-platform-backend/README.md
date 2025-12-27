# Real-Time Incident Reporting & Resource Coordination Platform (Backend)

## 🚀 Project Overview
This is the backend service for a real-time platform designed to crowd-source and verify incident reports during emergencies. It allows users to report incidents, automatically detects duplicates based on location and time, and broadcasts verified updates instantly to all connected clients.

## ❓ Problem Statement
In crisis situations, information overload and duplication lead to inefficient resource allocation. First responders and the public need a single source of truth that aggregates similar reports and highlights verified incidents in real-time.

## ✨ Key Features
-   **Incident Reporting**: Users can report incidents with geo-coordinates and metadata.
-   **Smart De-duplication**: Algorithms automatically detect if an incident is a duplicate (within 100m & 10 mins) and upvotes the original instead of creating spam.
-   **Real-Time Updates**: Powered by **Socket.IO**, ensuring that dashboards and mobile apps receive new reports and status changes instantly without refreshing.
-   **Verification System**: Admin APIs to verify, resolve, or flag incidents.
-   **Clean Architecture**: Modular, scalable folder structure ensuring code readability and maintainability.

## 🛠️ Tech Stack
-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Database**: MongoDB (Mongoose ODM)
-   **Real-Time**: Socket.IO
-   **Environment**: Dotenv for configuration

## 📡 API Endpoints

### Incidents
-   `POST /api/incidents` - Report a new incident (Handles de-duplication automatically).
-   `GET /api/incidents` - Retrieve all incidents (Newest first).
-   `POST /api/incidents/:id/upvote` - Upvote an incident to increase priority.
-   `PUT /api/incidents/:id/status` - Update status (e.g., `verified`, `resolved`).

## ⚡ Real-Time Communication
The backend emits the following WebSocket events:
-   `incident:new`: Sent when a unique incident is reported.
-   `incident:updated`: Sent when an incident is upvoted or its status changes.

## 🚀 Deployment
This backend is optimized for deployment on **Render** or **Heroku**.
1.  Connect GitHub Repository.
2.  Set Environment Variables: `MONGO_URI`, `NODE_ENV`.
3.  Command: `npm start`.

## 📈 Scalability Considerations
-   **Modular Structure**: Controllers, Routes, and Services are decoupled.
-   **Geo-Spatial Indexing**: MongoDB is used for efficient location queries.
-   **Event-Driven**: Socket.IO handles high-concurrency real-time needs.

---
*Built with ❤️ for the Hackathon.*
