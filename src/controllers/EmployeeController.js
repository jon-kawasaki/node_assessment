const employeeService = require('../services/EmployeeService');

class EmployeeController {
  async createEmployee(req, res) {
    try {
      console.log('!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!', req.body);
      const employee = await employeeService.createEmployee(req.body);
      if (process.env.NODE_ENV === 'test') {
        return res.status(201).json(employee);
      }
      res.redirect('/employees');
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAllEmployees(req, res) {
    try {
      const employees = await employeeService.getAllEmployees();
      res.status(200).json(employees);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getEmployeeById(req, res) {
    try {
      const employee = await employeeService.getEmployeeById(req.params.id);
      if (employee) {
        res.status(200).json(employee);
      } else {
        res.status(404).json({ error: 'Employee not found' });
      }
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async updateEmployee(req, res) {
    try {
        console.log('here', req.body);
      const updatedEmployee = await employeeService.updateEmployee(req.params.id, req.body);
      res.status(200).json(updatedEmployee);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async deleteEmployee(req, res) {
    try {
      await employeeService.deleteEmployee(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new EmployeeController();
