# ClientSphere - Enterprise CRM, Sales Pipeline & Workflow Automation Platform

A simple CRM with a Next.js frontend and an Express REST backend. Data is stored in JSON files, so no database is needed.

```text
ClientSphere/
├── frontend/   Next.js (App Router) + TypeScript + Tailwind + Lucide + Recharts
├── backend/    Express REST API + JSON-file storage
└── README.md
```

## Requirements
Node.js 18 or newer.

## Run the backend (port 5000)
```bash
cd backend
npm install
npm start
```
Optional: copy `.env.example` to `.env` to change the port. On first start, sample data is created in `backend/data/`. Delete that folder to reset.

## Run the frontend (port 3000)
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Optional: copy `.env.example` to `.env.local` if your API is not at `http://localhost:5000/api`.

Open http://localhost:3000 and sign in with the demo account:

- Email: `admin@clientsphere.com`
- Password: `admin123`

You can also register a new account from the login page.

## Pages
`/dashboard`, `/leads`, `/contacts`, `/opportunities`, `/activities` (plus `/login`).

## API
Only GET, POST and DELETE are used. There is no PUT or PATCH.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Authentication |
| GET, POST | `/api/leads`, `/api/contacts`, `/api/opportunities`, `/api/activities` | List / create |
| DELETE | `/api/<resource>/:id` | Delete a record |
| POST | `/api/opportunities/:id/stage` | Change pipeline stage, body `{ "stage": "Won" }` |
| POST | `/api/activities/:id/status` | Change status, body `{ "status": "Completed" }` |
| GET | `/api/dashboard/stats` | Dashboard totals and chart data |

## Notes
- Login issues a token that the frontend uses to gate the pages. The API routes themselves are not token-protected, to keep this project simple.
- Passwords are hashed with Node's built-in `scrypt`.
