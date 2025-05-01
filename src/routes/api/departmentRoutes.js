const express = require('express');
const router = express.Router();
const departmentController = require('../../controllers/DepartmentController');

// Department routes
router.get('/departments', departmentController.getAllDepartments);

module.exports = router;
