const request = require('supertest');
const app = require('../index');

describe('API Tests', () => {
  // Test GET /users
  test('GET /users should return all users', async () => {
    const response = await request(app)
      .get('/users')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toHaveProperty('id');
    expect(response.body[0]).toHaveProperty('name');
    expect(response.body[0]).toHaveProperty('role');
  });

  // Additional test: POST /users
  test('POST /users should create a new user', async () => {
    const newUser = {
      name: "Charlie",
      role: "Member"
    };

    const response = await request(app)
      .post('/users')
      .send(newUser)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe("Charlie");
    expect(response.body.role).toBe("Member");
  });

  // Additional test: POST /users validation
  test('POST /users should return 400 for invalid input', async () => {
    const response = await request(app)
      .post('/users')
      .send({ name: "" })
      .expect(400);

    expect(response.body).toHaveProperty('error');
  });

  // Additional test: GET /communities/:id
  test('GET /communities/:id should return community with full user details', async () => {
    const response = await request(app)
      .get('/communities/1')
      .expect(200);

    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('name');
    expect(response.body).toHaveProperty('members');
    expect(Array.isArray(response.body.members)).toBe(true);
    if (response.body.members.length > 0) {
      expect(response.body.members[0]).toHaveProperty('id');
      expect(response.body.members[0]).toHaveProperty('name');
      expect(response.body.members[0]).toHaveProperty('role');
    }
  });

  // Additional test: GET /communities/:id 404
  test('GET /communities/:id should return 404 for non-existent community', async () => {
    const response = await request(app)
      .get('/communities/999')
      .expect(404);

    expect(response.body).toHaveProperty('error');
  });
});

