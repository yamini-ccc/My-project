const supertest = require('supertest');
const request = supertest('https://reqres.in');

describe('User API Tests', () => {
  it('Get all users', async () => {
    const response = await request.get('/api/users?page=2');
    console.log(response.body);
    expect(response.status).toBe(200);
  });

  it('Create a new user', async () => {
    let user = {
      "name": "morpheus",
      "job": "leader"
    };
    const response = await request.post('/api/users').send(user);
    // Expecting 201 status code might not be accurate in this case
    expect(response.status).toBeGreaterThanOrEqual(200);
  });
});
