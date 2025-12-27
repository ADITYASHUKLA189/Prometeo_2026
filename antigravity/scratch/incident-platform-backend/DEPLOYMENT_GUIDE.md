# Deployment Guide: Render.com

Follow these steps to deploy your backend to Render for the hackathon.

## 1. Prerequisites
- Push your code to a **GitHub Repository**.
- Ensure your `package.json` has:
  ```json
  "scripts": {
    "start": "node src/server.js"
  }
  ```

## 2. Create Web Service
1. Log in to [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** -> **Web Service**.
3. Select **Build and deploy from a Git repository**.
4. Connect your GitHub account and select your repository.

## 3. Configure Settings
- **Name**: `incident-platform-backend` (or similar)
- **Region**: Closest to you (e.g., Singapore/US East)
- **Branch**: `main` (or `master`)
- **Runtime**: **Node**
- **Build Command**: `npm install`
- **Start Command**: `npm start`

## 4. Environment Variables
Scroll down to **Environment Variables** and add:

| Key | Value |
| --- | --- |
| `MONGO_URI` | Your full MongoDB Atlas Connection String |
| `NODE_ENV` | `production` |

> **Note**: You do NOT need to set `PORT`. Render sets it automatically, and your code (`src/server.js`) listens on `process.env.PORT`.

## 5. MongoDB Atlas Whitelist (Crucial!)
Render uses dynamic IPs. For the hackathon:
1. Go to **MongoDB Atlas Dashboard** -> **Network Access**.
2. Add IP Address: `0.0.0.0/0` (Allow Access from Anywhere).
3. **Save**.
*Without this, your Render deployment will fail to connect to the database.*

## 6. Deploy
- Click **Create Web Service**.
- Wait for the logs to say `Server running on port ...`.
- Your API URL will be something like: `https://incident-backend.onrender.com`.

## Common Mistakes to Avoid
- **Hardcoded Port**: Ensure `server.js` uses `process.env.PORT || 5000`.
- **Missing Deps**: Ensure all used libraries (`cors`, `dotenv`) are in `package.json`.
- **Relatively Paths**: Always us `__dirname` or standard Node require paths. (Our code uses standard requires, so it's fine).
- **Socket.IO w/ CORS**: Ensure your Socket.IO CORS origin is set to `*` or your frontend URL (Our code is set to `*` in `server.js`).
