# WenLice Backend (Node.js)

Express API for the WenLice frontend. Provides services, blog, and contact endpoints.

## Setup

```sh
cd backend
npm install
```

## Scripts

| Command      | Description                    |
| ------------ | ------------------------------ |
| `npm run dev` | Start dev server with hot reload (port 3001) |
| `npm run build` | Compile TypeScript to `dist/`  |
| `npm start`  | Run production build           |

## Environment

| Variable | Default | Description |
| -------- | ------- | ----------- |
| `PORT`   | `3001`  | Server port  |
| `CONTACT_EMAIL` | — | Email address to receive contact form submissions (required for sending) |
| `SMTP_HOST` | — | SMTP server host (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | `587` | SMTP port (465 for TLS) |
| `SMTP_USER` | — | SMTP username |
| `SMTP_PASS` | — | SMTP password |

Copy `backend/.env.example` to `backend/.env` and set these to enable **sending** contact form emails. If not set, submissions are only logged to the console.

| Variable | Description |
| -------- | ----------- |
| `ALLOWED_ORIGIN` | Optional. Comma-separated origins for CORS (e.g. `https://yoursite.com`). If unset, all origins are allowed (fine for dev). |

## API

Base URL: `http://localhost:3001` (dev)

### Health

- **GET** `/api/health` — Returns `{ status: "ok", timestamp }`

### Services

- **GET** `/api/services` — List all services
- **GET** `/api/services/:slug` — Get one service by slug (e.g. `web-development`)

### Blog

- **GET** `/api/blog` — List categories and all posts
- **GET** `/api/blog/categories` — List category names
- **GET** `/api/blog/posts/:slug` — Get one post by slug
- **GET** `/api/blog/:slug` — Same as above (convenience)

### Contact

- **POST** `/api/contact` — Submit contact form  
  Body: `{ name, email, subject?, message }`  
  Validation: name ≥ 2 chars, valid email, message ≥ 10 chars.  
  Responses: `201` with `{ success: true, message }` or `400` with `{ error }`.

## Connecting the frontend

The frontend is already wired to use this API when `VITE_API_BASE_URL` is set. In the project root (frontend), add to `.env`:

- **Development:** `VITE_API_BASE_URL=http://localhost:3001`

When set, services, blog, and the contact form all use the backend. When unset, the app uses static data (and Formspree for contact if configured).

## Security

- **Helmet** – Sets secure HTTP headers (X-Content-Type-Options, X-Frame-Options, etc.) on all API responses.
- **CORS** – Use `ALLOWED_ORIGIN` in production to restrict which origins can call the API.
- **Body size** – Request body limited to 100 KB.
- **Rate limiting** – Contact form limited to 5 requests per 15 minutes per IP.

## Rate limiting

Contact form submissions are limited to **5 requests per 15 minutes per IP**. Adjust or remove this in `src/index.ts` if you use a reverse proxy that handles rate limiting.
