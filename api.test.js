const request = require('supertest');
const app = require('./server');

describe('TaskFlow API', () => {
  test('POST /api/tasks - creates a new task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Learn Jest' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Learn Jest');
  });

  test('GET /api/tasks/1 - returns task 1', async () => {
    const res = await request(app).get('/api/tasks/1');
    expect(res.statusCode).toBe(200);
  });

  test('GET /api/tasks/99 - returns 500 error', async () => {
    const res = await request(app).get('/api/tasks/99');
    expect(res.statusCode).toBe(500);
  });
});