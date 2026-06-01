# Changelog

All notable changes to this project will be documented in this file.

## [2026-06-01]

### Added
- `.env.example` with all documented environment variables
- `httpStatus.js` — centralized HTTP status code constants
- `memCache.js` — in-memory TTL cache service with auto-expiry
- `timing.js` middleware — sets `X-Response-Time` response header
- `slugify.js` — URL-safe slug generator and unslugify utility
- `AppError.js` — structured custom error class hierarchy
- `envValidator.js` — fail-fast startup environment validator
- `objectHelpers.js` — pick, omit, flatten and deepMerge utilities
- `arrayHelpers.js` — chunk, flattenDeep, unique, groupBy, shuffle
- `funcHelpers.js` — debounce, throttle, memoize, once utilities
- `promisePool.js` — concurrency-limited async task executor
- `base64.js` — encode/decode with URL-safe and object variants
- `eventBus.js` — singleton EventBus for decoupled module events
- `metricsController.js` + `/metrics` route for uptime and memory stats
- `etag.js` middleware — ETag support for conditional GET requests
- `dateHelper.js` — timeAgo, addDays, diffInDays, formatDate utilities
- `bodyLimit.js` middleware — configurable request body size limiter
- `deepDiff.js` — deep object diff to detect nested changes
- `compression.js` middleware — gzip and brotli response compression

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
