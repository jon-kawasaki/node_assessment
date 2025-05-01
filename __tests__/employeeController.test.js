require('dotenv').config();
process.env.NODE_ENV = 'test';

const request = require('supertest');
const { sequelize, Department, Address } = require('../src/models');
const app = require('../src/index');

beforeAll(async () => {
  await sequelize.sync({ force: true });

  // Seed required data
  await Department.create({ name: 'Engineering' });
  await Address.create({
    street: '123 Main St',
    city: 'Test City',
    state: 'TS',
    country: 'Testland',
    postal_code: '12345',
  });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Employee API', () => {
  it('should create a new employee', async () => {
    const newEmployee = {
      first_name: 'John',
      last_name: 'Doe',
      hire_date: '2022-01-01',
      department_name: 'Engineering',
      address_name: '123 Main St', // assuming `address_name` maps to `street`
      phone: '123-456-7890',
    };

    const response = await request(app)
      .post('/api/employees')
      .send(newEmployee)
      .expect(201); // Created

    expect(response.body).toHaveProperty('id');
    expect(response.body.first_name).toBe('John');
    expect(response.body.last_name).toBe('Doe');
  });

  it('should return all employees', async () => {
    const response = await request(app).get('/api/employees').expect(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('should return an employee by ID', async () => {
    const employeeId = 1;
    const response = await request(app)
      .get(`/api/employees/${employeeId}`)
      .expect(200);

    expect(response.body).toHaveProperty('id');
    expect(response.body.id).toBe(employeeId);
  });

  it('should update an employee', async () => {
    const employeeId = 1;
    const updatedData = {
      first_name: 'Jane',
      last_name: 'Smith',
      phone: '987-654-3210',
    };

    const response = await request(app)
      .put(`/api/employees/${employeeId}`)
      .send(updatedData)
      .expect(200);

    expect(response.body.first_name).toBe('Jane');
    expect(response.body.phone).toBe('987-654-3210');
  });

  it('should delete an employee', async () => {
    const employeeId = 1;

    await request(app)
      .delete(`/api/employees/${employeeId}`)
      .expect(204); // No Content

    await request(app)
      .get(`/api/employees/${employeeId}`)
      .expect(404); // Not Found
  });
});
