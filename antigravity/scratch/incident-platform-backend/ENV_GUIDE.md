# Environment Configuration Guide

To run the backend, create a `.env` file in the root directory.

## Required Variables

### `PORT`
- **Description**: The port number the server will listen on.
- **Default**: `5000` (if not specified)
- **Example**: `PORT=5000`

### `MONGO_URI`
- **Description**: The connection string for your MongoDB database.
- **Required**: Yes
- **Format**: `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority`
- **Example**: `MONGO_URI=mongodb+srv://hackathon_user:securepassword123@cluster0.abcde.mongodb.net/incident_db`

### `NODE_ENV`
- **Description**: The environment mode (development or production).
- **Default**: `development`
- **Example**: `NODE_ENV=development`

## Quick Start
1. Copy `.env.example` (if provided) or create `.env`.
2. Paste the variables above.
3. Replace the `MONGO_URI` with your actual Atlas connection string.
4. Run `npm start`.
