# Pixell River Employee Directory

Labs for COMP-4002. A small staff directory for Pixell River Financial.

Graded work is on the `fs_lab-` branches.

## Project layout

- `apps/frontend`: React and Vite front end
- `apps/backend`: Express back end
- `shared/types`: types used by both apps

## Running locally

1. Run `npm install` in the project folder.
2. Run `docker compose up -d` to start the local Postgres database.
3. Create `apps/backend/.env`:

   ```
   PORT=3000
   FRONTEND_URL=http://localhost:5173
   DATABASE_URL=postgresql://postgres:password@localhost:5434/pixell_river
   ```

4. Create `apps/frontend/.env`:

   ```
   VITE_API_BASE_URL=http://localhost:3000
   ```

5. Run `npm run migrate:backend` to build the database tables.
6. Run `npx --workspace=@pixell-river/backend prisma db seed` to add the starting employees and roles. Run it again at any time to put the starting data back.
7. Run `npm run dev` to start both apps, then open http://localhost:5173.

## Back-end routes

- `GET /api/v1/departments`
- `POST /api/v1/employees`
- `GET /api/v1/roles`
- `POST /api/v1/roles`
