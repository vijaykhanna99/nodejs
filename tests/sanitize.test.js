const { sanitizeObject, sanitizeForLog } = require('../src/utils/sanitize');

describe('sanitizeObject', () => {
  it('redacts password field', () => {
    const result = sanitizeObject({ name: 'Alice', password: 'secret' });
    expect(result.password).toBe('[REDACTED]');
    expect(result.name).toBe('Alice');
  });

  it('redacts nested sensitive fields', () => {
    const result = sanitizeObject({ user: { email: 'a@b.com', token: 'abc123' } });
    expect(result.user.token).toBe('[REDACTED]');
    expect(result.user.email).toBe('a@b.com');
  });

  it('returns primitives unchanged', () => {
    expect(sanitizeObject('hello')).toBe('hello');
    expect(sanitizeObject(null)).toBe(null);
  });
});

describe('sanitizeForLog', () => {
  it('returns a JSON string', () => {
    const result = sanitizeForLog({ key: 'value' });
    expect(typeof result).toBe('string');
    expect(result).toContain('value');
  });
});
