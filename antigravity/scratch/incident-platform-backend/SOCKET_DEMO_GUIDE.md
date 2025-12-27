# Socket.IO Verification & Demo Guide

Use this guide during your hackathon demo to prove real-time features work.

## 1. Event Names
The backend emits two main events:
1.  **`incident:new`**
    *   **Trigger**: POST `/api/incidents` (New unique incident)
    *   **Payload**: Full incident object.
2.  **`incident:updated`**
    *   **Trigger**:
        *   POST `/api/incidents` (Duplicate detected -> upvote)
        *   POST `/api/incidents/:id/upvote`
        *   PUT `/api/incidents/:id/status`
    *   **Payload**: Updated incident object.

## 2. Live Demo Setup
1.  Open `test-socket.html` in your browser (Double click the file).
    *   Verify checking the status says **"Connected"**.
2.  Open Postman or a Terminal.

## 3. Demo Steps (What Success Looks Like)

### Step A: Create New Incident
1.  **Action**: Send `POST` to `/api/incidents`.
2.  **Success**:
    *   Browser Log shows: <span style="color:green">`NEW INCIDENT: ...`</span> instantly.

### Step B: Duplicate Detection
1.  **Action**: Send the **same** `POST` request again.
2.  **Success**:
    *   Browser Log shows: <span style="color:blue">`UPDATE: ... is now ... with 1 upvotes`</span>.
    *   *Judges will see the system intelligently found the duplicate and just updated the count!*

### Step C: Admin Verification
1.  **Action**: Send `PUT` to `/api/incidents/:id/status` with `{"status": "verified"}`.
2.  **Success**:
    *   Browser Log shows: <span style="color:blue">`UPDATE: ... is now verified ...`</span>.

This proves that all clients connected (Dashboard, Mobile App) would see these changes instantly without refreshing.
