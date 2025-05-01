const SequelizeMock = require('sequelize-mock');
const dbMock = new SequelizeMock();

// Create a mock model for Employees
const EmployeeMock = dbMock.define('Employee', {
  id: 1,
  first_name: 'John',
  last_name: 'Doe',
  hire_date: '2022-01-01',
  department_id: 1,
  address_id: 1,
  phone: '123-456-7890',
  created_at: '2022-01-01T00:00:00',
  updated_at: '2022-01-01T00:00:00'
});

module.exports = { Employee: EmployeeMock };
