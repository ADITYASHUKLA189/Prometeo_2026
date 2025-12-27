# ResQ Frontend - Incident Response Platform

This is the React frontend for the ResQ hackathon project. It provides a real-time interface for reporting incidents and coordinating response.

## Features
- **Real-Time Feed**: Powered by Socket.IO, updates instantly without page refreshes.
- **Geolocation**: Auto-detects user location for accurate reporting.
- **Admin Panel**: Verify, resolve, or flag incidents.
- **Optimistic UI**: Instant feedback on upvotes for a snappy feel.

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env`:
   ```env
   VITE_API_BASE_URL=/api
   VITE_SOCKET_URL=http://localhost:5000
   ```
   *Note: If backend runs on a different port, update the URLs accordingly.*

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure
- `src/components`: UI Components (Feed, Form, Items).
- `src/services`: API handling (Axios).
- `src/socket`: Socket.IO client configuration.
- `src/styles`: CSS modules.

## Demo Instructions
1. Open the app in two different browser windows/tabs.
2. Report an incident in Window A.
3. Watch it appear instantly in Window B (no refresh needed!).
4. Upvote in Window B and see the count jump in Window A.
