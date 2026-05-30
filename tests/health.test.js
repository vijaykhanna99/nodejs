const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('returns 200 with status OK', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('OK');
    expect(res.body.uptime).toBeDefined();
  });
});
