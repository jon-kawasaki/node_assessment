const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/employees', async (req, res) => {
  try {
    const response = await axios.get('http://localhost:3000/api/employees'); // Adjust port if needed
    const employees = response.data;

    const { format, intervalToDuration } = require('date-fns');
    const formatted = employees.map(emp => {
      const hireDate = new Date(emp.hire_date);
      const duration = intervalToDuration({ start: hireDate, end: new Date() });

      return {
        ...emp,
        hireFormatted: format(hireDate, 'MMMM d, yyyy'),
        durationText: `${duration.years}y – ${duration.months}m – ${duration.days}d`
      };
    });

    res.render('employee-list', { employees: formatted });
  } catch (err) {
    res.status(500).send('Failed to load employee data.');
  }
});

module.exports = router;
