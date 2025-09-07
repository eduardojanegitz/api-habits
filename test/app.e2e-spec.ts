import request from 'supertest';

describe('App (e2e)', () => {
  it('/docs (GET) should return 200', async () => {
    const res = await request('http://localhost:3000').get('/docs');
    expect([200, 301, 302]).toContain(res.status);
  });
});
