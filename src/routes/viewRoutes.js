const express = require('express');
const router = express.Router();
const axios = require('axios');

const { format, intervalToDuration, differenceInYears, differenceInMonths, differenceInDays } = require('date-fns');
const serverUrl = 'http://localhost:3000';

require('dotenv').config(); // If using .env for environment variables
// Set default headers with API key
axios.defaults.headers.common['x-api-key'] = process.env.API_KEY; // Remove this code to see middleware behavior

// Function to calculate the duration
function calculateExperience(hireDate) {
  const currentDate = new Date();

  // Calculate years, months, and days between the hire date and the current date
  const years = differenceInYears(currentDate, hireDate);
  const months = differenceInMonths(currentDate, hireDate) % 12; // Get remaining months after calculating full years
  const days = differenceInDays(currentDate, hireDate) % 30; // Get remaining days after calculating full months

  return {
    years,
    months,
    days,
  };
}

router.get('/employees', async (req, res) => {
  try {
    const response = await axios.get(`${serverUrl}/api/employees`); // Adjust port if needed
    const employees = response.data;
    const formatted = employees.map(emp => {
      const hireDate = new Date(emp.hire_date);
      const experience = calculateExperience(hireDate);
      //const duration = intervalToDuration({ start: hireDate, end: new Date() });
      // Format the duration
      const durationText = `${experience.years}y – ${experience.months}m – ${experience.days}d`;

      return {
        ...emp,
        hireFormatted: format(hireDate, 'MMM d, yyyy'),
        durationText: durationText
      };
    });

    res.render('employee-list', { employees: formatted });
  } catch (err) {
    res.status(500).send('Failed to load employee data.');
  }
});

// New route to view employee details (Task 4)
router.get('/employees/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const employeeResponse = await axios.get(`${serverUrl}/api/employees/${id}`);
    const employee = employeeResponse.data;

    // Fetching departments to populate the dropdown
    const departmentResponse = await axios.get(`${serverUrl}/api/departments`);
    const departments = departmentResponse.data;

    // Format hire date for display
    const hireDate = new Date(employee.hire_date);
    const experience = calculateExperience(hireDate);
    const durationText = `${experience.years}y – ${experience.months}m – ${experience.days}d`;

    const employeeDetails = {
      ...employee,
      hireFormatted: format(hireDate, 'MMM d, yyyy'),
      durationText: durationText,
      departments,
    };

    res.render('employee-details', { employee: employeeDetails });
  } catch (err) {
    res.status(500).send('Failed to load employee details.');
  }
});

module.exports = router;
