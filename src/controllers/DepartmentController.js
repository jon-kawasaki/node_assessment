const departmentService = require('../services/DepartmentService');

class DepartmentController {
  async getAllDepartments(req, res) {
    try {
      const departments = await departmentService.getAllDepartments();
      res.status(200).json(departments);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new DepartmentController();
