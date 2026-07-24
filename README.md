# WenLice

## Project setup

**Requirements:** Node.js & npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

```sh
# Install dependencies
npm i

# Start the development server
npm run dev
```

## Tech stack

- **Frontend:** Vite, TypeScript, React, shadcn-ui, Tailwind CSS
- **Backend:** Node.js, Express, TypeScript (see [`backend/README.md`](backend/README.md))

## Running with the backend

To use the Node.js API (e.g. contact form):

```sh
# Terminal 1: start the API (port 3001)
cd backend && npm install && npm run dev

# Terminal 2: start the frontend
cp .env.example .env   # then set VITE_API_BASE_URL=http://localhost:3001 in .env
npm run dev
```

## Build & deploy

```sh
# Production build (output in dist/)
npm run build

# Preview production build locally
npm run preview
```

Upload the contents of the `dist` folder to your hosting provider. For client-side routing, configure your host to serve `index.html` for all routes (SPA fallback).

**Security headers:** The Vite dev and preview servers send security headers (X-Content-Type-Options, X-Frame-Options, etc.). For production, configure the same headers on your static host (e.g. Netlify `_headers`, Vercel `headers` in vercel.json) so the live site is protected too.
