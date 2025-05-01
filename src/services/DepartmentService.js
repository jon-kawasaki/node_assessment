const { Department } = require('../models');

class DepartmentService {
  // Get all departments
  async getAllDepartments() {
    return await Department.findAll();
  }
}

module.exports = new DepartmentService();
