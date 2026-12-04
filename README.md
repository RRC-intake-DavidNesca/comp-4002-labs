# Pixell River Employee Directory

Labs for COMP-4002. A small staff directory for Pixell River Financial.

Anyone can view the directory. Adding an employee or filling a role needs a signed-in user, and sign-in is handled by Clerk.

Graded work is on the `main` branch.

## Project layout

- `apps/frontend`: React and Vite front end
- `apps/backend`: Express back end
- `shared/types`: types used by both apps

## Running locally

1. Run `npm install` in the project folder.
2. Run `docker compose up -d` to start the local Postgres database.
3. Create an application in the [Clerk dashboard](https://dashboard.clerk.com). Its publishable key and secret key are on the API keys page.
4. Create `apps/backend/.env`:

   ```
   PORT=3000
   FRONTEND_URL=http://localhost:5173
   DATABASE_URL=postgresql://postgres:password@localhost:5434/pixell_river
   CLERK_PUBLISHABLE_KEY=your publishable key
   CLERK_SECRET_KEY=your secret key
   ```

5. Create `apps/frontend/.env`:

   ```
   VITE_API_BASE_URL=http://localhost:3000
   VITE_CLERK_PUBLISHABLE_KEY=your publishable key
   ```

6. Run `npm run migrate:backend` to build the database tables.
7. Run `npx --workspace=@pixell-river/backend prisma db seed` to add the starting employees and roles. Run it again at any time to put the starting data back.
8. Run `npm run dev` to start both apps, then open http://localhost:5173.

## Back-end routes

- `GET /api/v1/departments`
- `POST /api/v1/employees` (signed-in users only)
- `GET /api/v1/roles`
- `POST /api/v1/roles` (signed-in users only)

The front end sends the Clerk session token in the `Authorization` header. A POST request without a valid token gets a 401 response.
