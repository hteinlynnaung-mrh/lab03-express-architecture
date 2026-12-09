# Lab 03: Express.js Middleware, Modular Router & Static Files

**Course:** 66-131217 Back-End Software Development
**Student:** HTEIN LYNN AUNG
**Student ID:** b681103002

A modular Express.js server written in TypeScript. It demonstrates a custom middleware pipeline, domain-based routing with `express.Router()`, centralized error handling, and static file serving.

## Tech Stack

- Node.js (LTS)
- Express.js
- TypeScript
- tsx (run TypeScript directly in development)
- Thunder Client (API testing)
- Git & GitHub

## Project Structure

```
lab03-express-architecture/
├── public/
│   ├── index.html              # Landing page (server status & API summary)
│   └── styles.css              # Stylesheet for index.html
├── screenshots/                # Verification screenshots (TC-01 to TC-07)
├── src/
│   ├── middlewares/
│   │   ├── logger.middleware.ts      # Request logger
│   │   ├── validator.middleware.ts   # Header & payload validators
│   │   └── error.middleware.ts       # Global error handler (4 parameters)
│   ├── routes/
│   │   ├── system.routes.ts          # /api/v1/system
│   │   └── items.routes.ts           # /api/v1/items
│   ├── types/
│   │   └── item.types.ts             # Item interface & AppError class
│   └── index.ts                      # Server entry point
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Installation & Run

### Prerequisites

- Node.js (LTS) and npm
- Git

### Install

```bash
git clone https://github.com/<your-username>/lab03-express-architecture.git
cd lab03-express-architecture
npm install
```

### Run in development (tsx)

```bash
npm run dev
```

### Build and run compiled code

```bash
npm run build
npm start
```

The server starts at **http://localhost:3000**.

## Request Pipeline

Every request flows through the layers below in order:

1. `express.static('public')`, mounted at `/` and `/static`
2. `requestLoggerMiddleware` logs `[ISO-Timestamp] METHOD URL -> STATUS (XX ms)`
3. `express.json()` parses the JSON body
4. Routers: `systemRouter` and `itemsRouter` under `/api/v1/...`
5. 404 handler forwards `AppError(404)` for unmatched routes
6. `globalErrorHandler` returns standardized JSON for all errors

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description | `x-student-id` header | Success |
|--------|----------|-------------|:---------------------:|---------|
| GET | `/` | Landing page (`public/index.html`) | No | 200 |
| GET | `/static/` | Same static files via virtual prefix | No | 200 |
| GET | `/api/v1/system/health` | Server status, uptime, timestamp | No | 200 |
| GET | `/api/v1/system/error-test` | Triggers a demo error to test the error handler | No | 500 |
| GET | `/api/v1/items` | List all items | No | 200 |
| GET | `/api/v1/items/:id` | Get one item by ID (404 if missing) | No | 200 |
| POST | `/api/v1/items` | Create an item | **Required** | 201 |
| DELETE | `/api/v1/items/:id` | Delete an item by ID (404 if missing) | **Required** | 200 |

### POST `/api/v1/items`

Headers:

```
x-student-id: <your student id>
Content-Type: application/json
```

Body:

```json
{
  "name": "Mechanical Keyboard",
  "price": 2590
}
```

Validation rules:

- `name` must be a string with length >= 2
- `price` must be a number greater than 0

### Standard error response

```json
{
  "status": "error",
  "statusCode": 400,
  "message": "name must be a string with at least 2 characters",
  "path": "/api/v1/items",
  "timestamp": "2026-12-09T06:30:00.000Z"
}
```

## Verification Test Results

| Test | Method & Endpoint | Condition | Expected | Result |
|------|-------------------|-----------|----------|:------:|
| TC-01 | GET `/` | Open in browser | 200, `index.html` with `styles.css` loaded | Pass |
| TC-02 | GET `/api/v1/system/health` | No headers or body | 200, JSON status; duration logged | Pass |
| TC-03 | GET `/api/v1/items` | No body | 200, array of items | Pass |
| TC-04 | POST `/api/v1/items` | No `x-student-id` header | 401 Unauthorized | Pass |
| TC-05 | POST `/api/v1/items` | Header set, body `{ "name": "A", "price": -10 }` | 400 Bad Request | Pass |
| TC-06 | POST `/api/v1/items` | Header set, valid body | 201 Created | Pass |
| TC-07 | GET `/api/v1/system/error-test` | Trigger error route | 500, standardized JSON | Pass |

### Screenshots

**TC-01: Landing page**

![TC-01](screenshots/tc01.png)

**TC-02: Health check**

![TC-02](screenshots/tc02.png)

**TC-03: List items**

![TC-03](screenshots/tc03.png)

**TC-04: Missing header (401)**

![TC-04](screenshots/tc04.png)

**TC-05: Invalid body (400)**

![TC-05](screenshots/tc05.png)

**TC-06: Valid item (201)**

![TC-06](screenshots/tc06.png)

**TC-07: Error test (500)**

![TC-07](screenshots/tc07.png)

## Git Notes

- `node_modules/` and `dist/` are excluded through `.gitignore`.
- Commits follow the development milestones: project setup, static files, middlewares, modular routers, and documentation.
