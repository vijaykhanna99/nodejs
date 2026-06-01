function validateEnv(required = []) {
  const missing = required.filter(key => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

function requireEnv(key, defaultValue) {
  const value = process.env[key];
  if (value === undefined) {
    if (defaultValue !== undefined) return defaultValue;
    throw new Error(`Environment variable "${key}" is required but not set`);
  }
  return value;
}

function requireIntEnv(key, defaultValue) {
  const raw = process.env[key];
  if (raw === undefined) {
    if (defaultValue !== undefined) return defaultValue;
    throw new Error(`Environment variable "${key}" is required`);
  }
  const parsed = parseInt(raw, 10);
  if (isNaN(parsed)) throw new Error(`Environment variable "${key}" must be an integer, got "${raw}"`);
  return parsed;
}

module.exports = { validateEnv, requireEnv, requireIntEnv };
