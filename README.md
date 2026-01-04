# DotSource UI Library (React + Vite)

This is a small, scalable “component library browser” built with React + Vite + Tailwind.
You can browse items, preview them, and copy HTML/React snippets.

## Dev

- Install: `npm install`
- Run: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`

## CSP note (frame-ancestors)

Browsers ignore the CSP directive `frame-ancestors` when it is delivered via a `<meta http-equiv="Content-Security-Policy">` tag.
If you need clickjacking protection, you must send it as an HTTP response header (e.g. `Content-Security-Policy: frame-ancestors 'none'`).

In this repo, `vite.config.js` sets `frame-ancestors` (and `X-Frame-Options`) headers for Vite **dev** and **preview**.
For production static hosting, configure your platform/web-server headers similarly.

## Presentation (5 slides)

### Slide 1 — Title

**DotSource UI Library Browser**

- A React + Vite web app to browse UI components/blocks/sections/templates
- Preview UI, copy code (React/HTML), and manage custom items via admin login

### Slide 2 — Problem

- Teams reuse UI patterns but struggle to:
	- discover what already exists
	- preview components quickly
	- copy consistent starter code
	- keep “custom snippets” organized

### Slide 3 — Solution

- A single catalog UI to:
	- search and browse items by category
	- render a live preview safely
	- copy React/HTML snippets
- Admin panel + backend to save custom items into MongoDB

### Slide 4 — Tech Stack (What we used)

- Frontend: React (Vite), Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB Atlas + Mongoose
- Auth: JWT in httpOnly cookie (admin-only)
- Security: CORS, rate limiting, server-side HTML sanitization (`sanitize-html`), client preview sanitization (`dompurify`)
- Tooling: ESLint

### Slide 5 — Demo Flow (How to show it)

1. Open the app → browse categories → search items
2. Click an item → show Preview + Code tabs
3. Copy React/HTML snippet
4. Admin log in → open Admin panel
5. Add/update/delete a custom item → refresh list (data persisted in MongoDB)

## Backend (MongoDB)

This project includes a backend for admin login + custom item storage.

### 1) Create MongoDB (Atlas)

- Create a free MongoDB Atlas cluster
- Create a database user (username/password)
- Add your IP to the Network Access allowlist (or `0.0.0.0/0` for quick local testing)
- Copy the connection string and set it as `MONGODB_URI`

### 2) Configure server env

- Copy `server/.env.example` → `server/.env`
- Set:
	- `MONGODB_URI=...`
	- `JWT_SECRET=...` (long random string)
	- `ADMIN_USERNAME=...` / `ADMIN_PASSWORD=...`

### 3) Install + run the backend

From `dotsource/server`:

- Install: `npm install`
- Run: `npm run dev`

API runs on `http://localhost:5174`.

### 4) Run the frontend

From `dotsource/`:

- Run: `npm run dev`

In dev, Vite proxies `/api/*` to the backend automatically (see `vite.config.js`).

## Adding New Items (Components/Blocks/Sections/Templates)

All catalog entries are plain objects inside the files in `src/library/`:

- `src/library/components.jsx`
- `src/library/blocks.jsx`
- `src/library/sections.jsx`
- `src/library/templates.jsx`

Each item must have:

- `id` (unique)
- `title`
- `category` (string)
- `description`
- `reactCode` (string)
- `htmlCode` (string)
- `preview` (function returning JSX)

In dev, the app validates the catalog and throws a helpful error if anything is missing or duplicated.

### Adding a New Category

1. Use a new `category` string on your items.
2. (Optional) Add it to `CATEGORY_ORDER` in `src/library/catalog.js` if you want it to appear in a specific position.

If you don’t add it to `CATEGORY_ORDER`, it will still appear automatically (appended to the end).
