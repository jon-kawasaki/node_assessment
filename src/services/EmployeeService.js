const {Employee, Department, Address} = require('../models');

class EmployeeService {
  // Create a new employee
  async createEmployee(data) {
    const { first_name, last_name, hire_date, department_name, address_name, phone } = data;
  
    // Check if the department exists by name
    let department = await Department.findOne({ where: { name: department_name } });
    if (!department) {
      // Create a new department if not found
      department = await Department.create({ name: department_name });
    }
  
    // Check if the address exists by name
    let address = await Address.findOne({ where: { street: address_name } });
    if (!address) {
      // Create a new address if not found
      address = await Address.create({ street: address_name });
    }
  
    // Now, we have the department and address (either existing or newly created)
    return await Employee.create({
      first_name,
      last_name,
      hire_date,
      department_id: department.id,  // Use the department's ID
      address_id: address.id,        // Use the address's ID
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
