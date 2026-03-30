const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('should return welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message');
    expect(res.body.message).toContain('Welcome');
  });
});

describe('GET /health', () => {
  it('should return healthy status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
    expect(res.body).toHaveProperty('hostname');
    expect(res.body).toHaveProperty('uptime');
  });
});

describe('GET /ready', () => {
  it('should return ready status', async () => {
    const res = await request(app).get('/ready');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ready');
  });
});

describe('GET /api/info', () => {
  it('should return application metadata', async () => {
    const res = await request(app).get('/api/info');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('app');
    expect(res.body).toHaveProperty('version');
    expect(res.body).toHaveProperty('environment');
  });

  it('should reflect APP_VERSION env variable', async () => {
    process.env.APP_VERSION = '2.5.0';
    const res = await request(app).get('/api/info');
    expect(res.body.version).toBe('2.5.0');
    delete process.env.APP_VERSION;
  });
});
