// src/index.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// Import routes
const employeeRoutes = require('./routes/employeeRoutes');
const departmentRoutes = require('./routes/departmentRoutes');

// Use routes
app.use('/api/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  
  // Sync with the database
  sequelize.sync({ force: false }).then(() => {
    console.log('Database synced!');
  });
});
