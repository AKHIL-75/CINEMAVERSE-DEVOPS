# Cinemaverse DevOps Full-Stack Structure

This directory is organized as a production-style full-stack project while preserving the existing Cinemaverse UI files.

## Structure

- `frontend/`:
  - Existing HTML, CSS, and browser JavaScript assets moved from the old `public/` folder.
  - UI/design logic is unchanged.
- `backend/`:
  - Express server and modular API structure.
  - `legacy-server.js` preserves the original server implementation for reference.
  - `routes/`, `controllers/`, and `config/` organize backend logic.

## Backend Features

- Express middleware:
  - `express.json()`
  - `cors`
  - `morgan`
- Static serving from `../frontend`
- Page routes:
  - `/`, `/movies`, `/series`, `/watchlist`, `/login`, `/about`, `/contact`, `/gallery`, `/admin`, `/reset-password`, `/password-reset-new`
- API routes:
  - `GET /api/movies`
  - `GET /api/users`

## Smart Reuse of Existing Logic

- Existing backend server logic was retained in `backend/legacy-server.js`.
- Existing auth script data (`frontend/auth.js`) is read by backend config as an `.env` fallback.
- Existing movie metadata script (`frontend/movie-data.js`) is reused as the source for movie catalog parsing.

## Local Development

1. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Start in development mode:

   ```bash
   npm run dev
   ```

3. Start in production mode:

   ```bash
   npm start
   ```

Server runs on `PORT` from `.env` (default `3000`).

## Docker

From this `DEVOPS` directory:

```bash
docker compose up --build
```

This starts the backend service and serves frontend assets through Express.
