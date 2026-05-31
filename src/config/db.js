const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  database: process.env.DB_NAME || 'nodejs_api',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || '',
};

// In-memory store used when no DB is configured (development/testing)
const store = new Map();

module.exports = { config, store };
