# Node.js REST API

A production-ready REST API built with **Node.js**, **Express**, **JWT authentication**, and an in-memory data store — ready to swap in a real database.

## Features

- JWT-based authentication (register, login, protected routes)
- Role-based access control (`user` / `admin`)
- Request validation via `express-validator`
- Rate limiting on all routes (stricter on auth endpoints)
- Security headers via `helmet`
- CORS support
- Centralized error handling
- Structured logging utility
- Full test suite with `jest` + `supertest`

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Get JWT token |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/users` | Admin | List all users |
| GET | `/api/users/:id` | Yes | Get user by ID |
| PATCH | `/api/users/:id` | Yes | Update user |
| DELETE | `/api/users/:id` | Yes | Delete user |
| GET | `/health` | No | Health check |

## Running Tests

```bash
npm test
```

## Project Structure

```
src/
├── app.js              # Express app setup
├── server.js           # Entry point
├── config/db.js        # DB config
├── controllers/        # Route handlers
├── middleware/         # Auth, validation, rate limit, errors
├── models/User.js      # User model
├── routes/             # Route definitions
└── utils/              # Logger, response helpers
tests/                  # Jest test suites
```

## License

MIT
