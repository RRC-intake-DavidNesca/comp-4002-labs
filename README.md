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

## Caching the lists

1. The lists of employees and roles were loaded with an effect that ran every time a page opened, and each add fetched the whole list again by hand. I wanted the app to remember a list it had already loaded, to show when that list was still on its way, and to refresh a list only after an employee or a role was added successfully. The forms, the sign-in box, and the back end stay as they were. This change is only about how the front end keeps the two lists.

2. I used TanStack Query, version 5. The lab page links the version 4 guides, and I used the same two ideas from those guides: a query that loads and caches each list, and a mutation that sends a new employee or role. The query client is created once in the front end entry file and shared by both pages. The employee and role services are unchanged, and the mutation still asks Clerk for the session token before it posts. No new back-end package was added, and the database was not changed.

3. Someone who is signed out still sees every department and role, and the sign-in box instead of a form. Someone who is signed in still gets the same forms. What changes is the wait. The first time a list is requested, the page shows Loading until the names come back. After that, moving from Employees to Organization and back shows the list that was already loaded, instead of a blank page while the request repeats. After a successful add, that list is loaded again and the new name appears. If the add is rejected, the form shows the errors and the list on the page stays as it was.

4. Before this change I thought of each page as the owner of its list. Opening the page started a request, the names were stored in that page, and leaving the page threw them away. TanStack Query moves those lists up to the app. The back end is still where the names are stored. The cache is only a copy, and it can be older than the database until a query runs again. Adding a person is not a change I make to the list on the page. It is a change on the server, and the page then asks for a new copy. That split is easier to see now: React shows a copy, and the back end keeps the real records.
