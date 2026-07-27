# Avsa Studio

Editorial photography booking platform with a React/Vite frontend and an Express/PostgreSQL API.

## Run locally

1. Create a PostgreSQL database named `avsa_studio`.
2. Copy `.env.example` to `backend/.env` and replace `ADMIN_TOKEN` with a long random value.
3. Run `npm run install:all`.
4. Run `npm --prefix backend run db:seed` to create the schema and starter data.
5. Run `npm run dev`.

Frontend: `http://localhost:5173` · API: `http://localhost:3001/api`

The admin desk is at `http://localhost:5173/admin`. Sign in with the value configured as `ADMIN_TOKEN`.
