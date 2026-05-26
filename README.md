# Garment Store Webapp

Production-ready React storefront + admin panel for the Garment Store API.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- TanStack Query (server state)
- Redux Toolkit (cart, auth, UI toasts)
- React Router v7 (lazy routes)
- Axios + React Hook Form + Zod

## Quick start

```bash
npm install
cp env.example .env
npm run dev
```

Default `.env` uses **mock API** (`VITE_USE_MOCK_API=true`) so the app runs without the backend.

### Mock admin login

- Email: `admin@garmentstore.com`
- Password: `admin123`

## Connect to FastAPI

When the API is available:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_USE_MOCK_API=false
```

Vite proxies `/api` → `http://localhost:8000` in development.

## Architecture

```
src/
├── api/           # Axios client, endpoints
├── services/      # API service layer
├── hooks/         # React Query hooks, utilities
├── store/         # Redux slices (cart, auth, ui)
├── types/         # TypeScript domain types
├── schemas/       # Zod validation
├── pages/         # Route pages (public + admin)
├── features/      # Feature components
├── components/    # Shared UI
├── layouts/       # Store + Admin layouts
└── routes/        # Router + protected routes
```
