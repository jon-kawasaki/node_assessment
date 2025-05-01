const {Employee, Department, Address} = require('../models');

class EmployeeService {
  // Create a new employee
  async createEmployee(data) {
    const { first_name, last_name, hire_date, department_id, address_id, phone } = data;
    const department = await Department.findByPk(department_id);
    const address = await Address.findByPk(address_id);

    if (!department || !address) {
      throw new Error('Department or Address not found');
    }

    return await Employee.create({
      first_name,
      last_name,
      hire_date,
      department_id,
      address_id,
      phone,
    });
  }

  // Get all employees
  async getAllEmployees() {
    return await Employee.findAll({
      include: [
        {
          model: Department,
          attributes: ['name'],  // Include department name in the result
        },
        {
          model: Address,
          attributes: ['street', 'city', 'state', 'postal_code', 'country'],
        },
      ],
    });
  }

  // Get employee by ID
  async getEmployeeById(id) {
    return await Employee.findByPk(id, {
      include: [
        {
          model: Department,
          attributes: ['name'],
        },
        {
          model: Address,
          attributes: ['street', 'city', 'state', 'postal_code', 'country'],
        },
      ],
    });
  }

  // Update an employee by ID
  async updateEmployee(id, data) {
    const employee = await Employee.findByPk(id);
    if (!employee) {
      throw new Error('Employee not found');
    }
    return await employee.update(data);
  }

  // Delete an employee by ID
  async deleteEmployee(id) {
    const employee = await Employee.findByPk(id);
    if (!employee) {
      throw new Error('Employee not found');
    }
    return await employee.destroy();
  }
}

module.exports = new EmployeeService();
