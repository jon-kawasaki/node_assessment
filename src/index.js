const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const employeeApiRoutes = require('./routes/api/employeeRoutes');
const departmentApiRoutes = require('./routes/api/departmentRoutes');
const viewRoutes = require('./routes/viewRoutes');

const authenticate = require('./middlewares/authMiddleware'); // Import the authentication middleware

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Apply the authentication middleware to protected routes
app.use(authenticate);

// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse JSON body
app.use(bodyParser.json());

// Use the api routes
app.use('/api', employeeApiRoutes);
app.use('/api', departmentApiRoutes);

//Use the view-routes
app.use('/', viewRoutes);

// Error handling middleware (optional)
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
