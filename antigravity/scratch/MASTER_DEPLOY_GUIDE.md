# 🚀 ResQ - Master Deployment Guide

This guide will help you deploy both the **Backend (Node.js/Socket.IO)** and **Frontend (React/Vite)** for free.

---

## Part 1: Deploy Backend (Render.com)

1.  **Push Code to GitHub**:
    *   Initialize a git repo in the `incident-platform-backend` folder (or the root if you prefer monorepo).
    *   Push to GitHub.

2.  **Create Service on Render**:
    *   Go to [dashboard.render.com](https://dashboard.render.com).
    *   Click **New +** -> **Web Service**.
    *   Connect your GitHub repo.

3.  **Configure Settings**:
    *   **Runtime**: Node
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm start`

4.  **Environment Variables** (Advanced / Environment Tab):
    *   `MONGO_URI`: Your MongoDB Atlas Connection String.
    *   `NODE_ENV`: `production`

5.  **Deploy**:
    *   Click **Create Web Service**.
    *   Wait for it to go live.
    *   **COPY THE URL** (e.g., `https://resq-backend.onrender.com`). You need this for Part 2.

---

## Part 2: Deploy Frontend (Vercel)

1.  **Push Code to GitHub**:
    *   Initialize a git repo in `incident-platform-frontend`.
    *   Push to GitHub.

2.  **Create Project on Vercel**:
    *   Go to [vercel.com](https://vercel.com).
    *   Click **Add New...** -> **Project**.
    *   Import your frontend repo.

3.  **Configure Project**:
    *   **Framework Preset**: Vite (should auto-detect).
    *   **Build Command**: `npm run build` (default).
    *   **Output Directory**: `dist` (default).

4.  **Environment Variables**:
    *   **IMPORTANT**: You must add these for the frontend to talk to the backend.
    *   `VITE_API_BASE_URL`: `https://resq-backend.onrender.com/api` (Use URL from Part 1 + `/api`)
    *   `VITE_SOCKET_URL`: `https://resq-backend.onrender.com` (Use URL from Part 1)

5.  **Deploy**:
    *   Click **Deploy**.
    *   Wait for confetti! 🎉

---

## Part 3: Verify

1.  Open your Vercel Frontend URL.
2.  Report an incident.
3.  Check if it appears.
4.  **Note**: It might take a minute for the Render backend to wake up if it's on the free tier (it spins down after inactivity).

## Troubleshooting

-   **CORS Issues**: The backend is configured to allow `origin: '*'`, so it should work anywhere.
-   **Socket Connection Fail**: Ensure `VITE_SOCKET_URL` does NOT have `/api` at the end, just the domain.
