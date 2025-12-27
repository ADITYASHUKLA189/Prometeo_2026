# Verification Instructions

To manually verify the backend:

1. **Start the Database**
   Ensure you have a MongoDB URI. Create a `.env` file in the root `incident-platform-backend` directory:
   ```env
   MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/hackathon?retryWrites=true&w=majority
   PORT=5000
   ```

2. **Start the Server**
   ```bash
   cd incident-platform-backend
   npm install
   npm start
   ```

3. **Test with Curl**

   **Report an Incident:**
   ```bash
   curl -X POST http://localhost:5000/api/incidents \
     -H "Content-Type: application/json" \
     -d '{"type": "Fire", "description": "Small fire in trash can", "lat": 40.7128, "lng": -74.0060}'
   ```

   **Report Duplicate (should upvote):**
   Run the same command again quickly.

   **List Incidents:**
   ```bash
   curl http://localhost:5000/api/incidents
   ```

   **Upvote:**
   ```bash
   curl -X POST http://localhost:5000/api/incidents/<ID>/upvote
   ```

   **Update Status (Admin):**
   ```bash
   curl -X PUT http://localhost:5000/api/incidents/<ID>/status \
     -H "Content-Type: application/json" \
     -d '{"status": "verified"}'
   ```
