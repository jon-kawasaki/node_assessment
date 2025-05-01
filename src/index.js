const express = require('express');
const bodyParser = require('body-parser');
const employeeRoutes = require('./routes/employeeRoutes');
const departmentRoutes = require('./routes/departmentRoutes');

const app = express();

// Middleware to parse JSON body
app.use(bodyParser.json());

// Use the routes
app.use('/api', employeeRoutes);
app.use('/api', departmentRoutes);

// Error handling middleware (optional)
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
