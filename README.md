
# 👨‍💼 Employee Management System

A Node.js application for managing employees, departments, and addresses. Built using Express, Sequelize, SQLite, and EJS templating. It includes API key-based token authentication and follows the MVC architecture.

---

## 🚀 Tech Stack

- **Node.js** & **Express.js** – RESTful API and routing
- **EJS** – Server-side rendering for frontend
- **Sequelize ORM** – Database modeling and interaction
- **SQLite** – Lightweight SQL database
- **Supertest & Jest** – Testing
- **dotenv** – Environment variable management

---

## 📐 Architecture & Design Patterns

- **MVC Architecture**:  
  - `models/`: Sequelize models  
  - `controllers/`: Handle logic per request  
  - `routes/`: API route handlers  
  - `views/`: EJS templates for frontend  

- **Service Layer**:  
  Business logic is abstracted in `services/` for clarity and reusability.

---

## 🗃️ Database Tables
You can find diagram in diagram.pdf file.

### `employees`
- `id` (PK)
- `first_name`
- `last_name`
- `hire_date`
- `phone`
- `department_id` (FK → departments)
- `address_id` (FK → addresses)

### `departments`
- `id` (PK)
- `name`

### `addresses`
- `id` (PK)
- `street`
- `city`
- `state`
- `country`
- `postal_code`

---

## 🔐 Authentication

The app uses a simple API key authentication (not JWT).

- Clients must include the API key in the `x-api-key` header.
- The key is validated against the value in `.env`.

### Example Request

```bash
curl -H "x-api-key: your-secret-key" http://localhost:3000/api/employees
```

### Middleware

```js
const apiKey = process.env.API_KEY;

const authenticate = (req, res, next) => {
  const requestApiKey = req.headers['x-api-key'];
  if (!requestApiKey) return res.status(401).json({ error: 'API key is required' });
  if (requestApiKey !== apiKey) return res.status(403).json({ error: 'Forbidden: Invalid API key' });
  next();
};
```

---

## 🖼️ Frontend (EJS)

The app uses EJS templates to render views:

- List of employees
- Employee creation form
- Edit and detail views

EJS files are located in the `views/` directory.

---

## 📦 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://git.number8.com/Muryllo.Santos/nodejs-assessment.git
cd nodejs-assessment
npm install
```

### 2. Configure Environment

Create a `.env` file:

```
API_KEY=d2yAbn5VsmLq1y8zDoOgflRA8mWxkOm33FcG5cU8Y1k=
```

### 3. Setup SQLite Database

Run the migrations:

```bash
npx sequelize-cli db:migrate
```

Seed initial data:

```bash
npx sequelize-cli db:seed:all
```

---

## 🔧 Run the App

```bash
npm start
```

App runs at: [http://localhost:3000](http://localhost:3000)

---

## 🧪 Run Tests

```bash
npm test
```

Tests use an isolated SQLite database(employee_test.db).

---
