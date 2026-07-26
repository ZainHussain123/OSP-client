# PMS Frontend

Next.js (App Router) client for the Project Management System, talking to the [`backend`](../backend) REST API.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** + **shadcn/ui** components
- **TanStack Query** for server state (caching, mutations, invalidation)
- **axios** for HTTP, with a token-refresh interceptor
- **Recharts** for the analytics dashboard
- React Context for auth state (no global client-state library needed)

## Architecture

```
src/
  app/                 routes (App Router)
    (auth)/login, register        public, redirect away once signed in
    (dashboard)/dashboard/projects/tasks/users   protected, share the app shell
    layout.tsx, page.tsx           providers + root redirect
  proxy.ts             route guard (Next 16 renamed "middleware" to "proxy")
  providers/           React Query + Auth context composition
  context/AuthContext.tsx         session bootstrap, login/register/logout
  components/
    ui/                shadcn/ui primitives
    layout/            sidebar, header, dashboard shell
    auth/               AuthGuard, login/register forms
    projects/, tasks/, dashboard/, users/, common/   feature components
  hooks/               TanStack Query hooks per resource (use-projects, use-tasks, ...)
  services/            typed API calls (one file per backend resource)
  lib/                 axios client, token store, constants, chart colors, permissions
  types/               shared TypeScript contracts mirroring the API
```

Pages stay thin: they compose hooks + components. All HTTP calls live in `services/`, and all cache/mutation
wiring lives in `hooks/` — components never call `axios`/`fetch` directly.

## Auth model

- On login/register, the API returns a short-lived **access token** (kept in `sessionStorage` + memory via
  `lib/token-store.ts`) and sets an **httpOnly refresh cookie** scoped to the API's `/auth` path.
- A non-sensitive `pms_session` cookie is set client-side alongside the access token purely so `proxy.ts` can
  gate routes at the edge (it never sees the real token — that stays out of the server's reach).
- `AuthContext` bootstraps on load by calling `/auth/refresh`; on any `401`, the axios interceptor transparently
  refreshes and retries the original request once before giving up and redirecting to `/login`.
- Route protection is layered: `proxy.ts` redirects unauthenticated hits to `/dashboard/*` before they render,
  and `AuthGuard` (client) covers the case where the session cookie is stale. `RoleGate` hides admin-only UI
  (e.g. the Users nav item, "New project" button) client-side; the backend is the actual authority on every
  RBAC rule.

## Getting started

```bash
cd frontend
npm install
cp .env.local.example .env.local   # point NEXT_PUBLIC_API_URL at your backend
npm run dev                         # http://localhost:3000
```

Requires the [`backend`](../backend) API running (default `http://localhost:5000/api/v1`) with a seeded
database (`npm run seed` in `backend/`) so you have accounts to sign in with.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint over the project |
