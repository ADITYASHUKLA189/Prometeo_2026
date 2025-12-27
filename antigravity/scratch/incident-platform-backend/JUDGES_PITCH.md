# Backend Architecture: Technical Pitch

## 1. Why this Architecture?
We chose a **Node.js, Express, and MongoDB** stack because it offers the perfect balance of **speed** and **flexibility** for a high-concurrency hackathon solution.
-   **Event-Driven**: Node's non-blocking I/O is ideal for handling bursts of incident reports.
-   **Geospatial Native**: MongoDB's built-in geospatial queries allowed us to implement accurate location-based de-duplication without complex external libraries.
-   **WebSocket Integration**: Tight coupling between Express and Socket.IO ensures that every API action (create, update) immediately propagates to the frontend.

## 2. Real-Time Incident Handling
Traditional polling kills mobile battery and server resources. We use **Socket.IO** to push updates instantly.
-   When an incident is verified by an admin, the backend emits an `incident:updated` event.
-   Thousands of connected clients receive this payload in **milliseconds**, ensuring that everyone has the same "Source of Truth" during a crisis.

## 3. Intelligent De-Duplication
In a real disaster, hundreds of people report the same fire. Our backend cuts through the noise:
-   **Algorithm**: When a report comes in, we check for existing reports of the same **type** within **100 meters** and **10 minutes** using the Haversine formula.
-   **Result**: Instead of creating 50 separate database entries, we increment the `upvotes` count on the original report. This automatically prioritizes the incident without admin intervention.

## 4. Scalability Strategy
This backend is designed for the real world:
-   **Horizontal Scaling**: The stateless REST API can be replicated across multiple containers/dynos.
-   **Database Sharding**: MongoDB can easily shard based on location (Geo-sharding) as reports grow globally.
-   **Redis Adapter**: For the WebSocket layer, we can drop in a Redis adapter to sync events across multiple server instances.
