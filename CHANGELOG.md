# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- JWT authentication with register, login, and /me endpoints
- Role-based authorization middleware (user / admin)
- User CRUD routes with ownership enforcement
- Request validation via express-validator
- Rate limiting with separate tiers for auth vs general routes
- Helmet security headers and configurable CORS
- Centralized error handling with stack traces in dev
- Request ID middleware for distributed tracing
- Health and readiness check endpoints
- Admin dashboard with stats and user promotion
- Logger utility with configurable log levels
- Pagination utility with offset calculation
- Sanitize utility to redact sensitive fields before logging
- JWT utility with JTI injection for revocation support
- Token revocation list model for secure logout
- In-memory data store with easy database swap-in path
- Unit and integration test suites with Jest + Supertest
- GitHub Actions CI across Node 18 and 20
- ESLint configuration
