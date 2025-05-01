// In your test file
require('./setup');  // Ensure the setup file runs before tests

process.env.NODE_ENV = 'test'; // Set the environment to 'test'
const request = require('supertest'); // for simulating HTTP requests
const { sequelize } = require('../src/models'); // Sequelize instance
const app = require('../src/index'); // Express app

// Set up the database before tests
beforeAll(async () => {
  await sequelize.sync({ force: true }); // Reset the database before running tests
});

// Clean up the database after tests
afterAll(async () => {
  await sequelize.close(); // Close DB connection after tests
});

describe('Employee API', () => {
  
  // Test for creating an employee
  it('should create a new employee', async () => {
    const newEmployee = {
      first_name: 'John',
      last_name: 'Doe',
      hire_date: '2022-01-01',
      department_id: 1, // Assuming you have a department with ID 1
      address_id: 1,    // Assuming you have an address with ID 1
      phone: '123-456-7890',
    };

    const response = await request(app)
      .post('/api/employees')  // Assuming this is the endpoint to create employee
      .send(newEmployee)
      .expect(201); // Status code for created

    expect(response.body).toHaveProperty('id');
    expect(response.body.first_name).toBe('John');
    expect(response.body.last_name).toBe('Doe');
  });

  // Test for getting all employees
  it('should return all employees', async () => {
    const response = await request(app).get('/api/employees').expect(200); // Assuming this is the endpoint to get all employees

    expect(response.body).toBeInstanceOf(Array); // Check if it's an array
    expect(response.body.length).toBeGreaterThan(0); // Check if there are employees
  });

  // Test for getting an employee by ID
  it('should return an employee by ID', async () => {
    const employeeId = 1; // Assuming you have an employee with ID 1 in the database
    const response = await request(app).get(`/api/employees/${employeeId}`).expect(200); // Assuming this is the endpoint to get employee by ID

    expect(response.body).toHaveProperty('id');
    expect(response.body.id).toBe(employeeId);
  });

  // Test for updating an employee
  it('should update an employee', async () => {
    const employeeId = 1; // Assuming you have an employee with ID 1
    const updatedEmployee = {
      first_name: 'Jane',
      last_name: 'Doe',
      phone: '987-654-3210',
    };

    const response = await request(app)
      .put(`/api/employees/${employeeId}`)  // Assuming this is the endpoint for updating employee
      .send(updatedEmployee)
      .expect(200); // Expect status code 200 for success

    expect(response.body.first_name).toBe(updatedEmployee.first_name);
    expect(response.body.phone).toBe(updatedEmployee.phone);
  });

  // Test for deleting an employee
  it('should delete an employee', async () => {
    const employeeId = 1; // Assuming you have an employee with ID 1
    const response = await request(app)
      .delete(`/api/employees/${employeeId}`)  // Assuming this is the endpoint to delete employee
      .expect(204); // Expect status code 204 for no content (successful deletion)

    // Optionally, check if the employee was deleted by trying to get it again
    await request(app).get(`/api/employees/${employeeId}`).expect(404); // Should return 404 (not found) after deletion
  });
});
