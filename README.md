# Rick & Morty CRM

Small full-stack CRM-style web application for viewing Rick and Morty characters.

## Stack

- Backend: Node.js, Express, CommonJS, JWT, bcryptjs, axios
- Frontend: Next.js App Router, React, TypeScript, MUI, MUI X DataGrid, Zustand, Axios, Yup
- External API: Rick and Morty API
- Database: not used; test users are stored in memory

## Test users

```txt
admin@example.com / admin123
morty@example.com / morty123
```

## Backend setup

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

Health check:

```txt
http://localhost:5000/api/health
```

## Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

Frontend runs on:

```txt
http://localhost:3000
```

## Main pages

```txt
/login
/characters
/characters/[id]
```

## Required backend API

```txt
POST /api/auth/login
POST /api/auth/refresh
GET  /api/auth/me
GET  /api/characters
GET  /api/characters/:id
```

## Important notes

Frontend must call only this backend:

```txt
http://localhost:5000/api
```

The backend is a proxy layer between the frontend and:

```txt
https://rickandmortyapi.com/api
```

Character details endpoint also aggregates episode names, not just episode URLs.


## UI update

This version includes a dark gray gradient background, Rick and Morty logo assets in `frontend/public`, and a Rick avatar in the app header.

## Bonus features

This version also includes:

- Filters and pagination state saved in URL query parameters.
- Debounced search.
- Skeleton loaders for the characters table and character details page.
- Better responsive layout for mobile screens.
- Frontend handling for HTTP 429 rate-limit responses.
- Unit tests with Vitest and Testing Library.

Run frontend tests:

```bash
cd frontend
npm install
npm run test
```

## Hydration note

The project uses `@mui/material-nextjs` `AppRouterCacheProvider` for correct MUI SSR styles with the Next.js App Router.
If a hydration warning still appears only in Chrome, disable browser extensions such as Google Translate and reload the page.

## MUI SSR fix

`AppRouterCacheProvider` is placed in `src/app/layout.tsx` as a server wrapper.
`AppProviders` contains only the client-side MUI theme and UI providers.
This prevents Emotion style tags from being inserted in the wrong place during hydration.
