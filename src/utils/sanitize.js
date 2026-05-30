const DANGEROUS_KEYS = ['password', 'token', 'secret', 'creditCard', 'ssn'];

function sanitizeObject(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [
      k,
      DANGEROUS_KEYS.includes(k) ? '[REDACTED]' : typeof v === 'object' ? sanitizeObject(v) : v,
    ])
  );
}

function sanitizeForLog(data) {
  try {
    return JSON.stringify(sanitizeObject(data));
  } catch {
    return String(data);
  }
}

module.exports = { sanitizeObject, sanitizeForLog };
