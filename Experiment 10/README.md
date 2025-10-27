# Experiment 10 - Employee Management CRUD API

## Overview
A Node.js-based RESTful API that performs CRUD operations using MongoDB as the NoSQL database.

## Features
- ✅ Create new employees
- ✅ Read all employees
- ✅ Update employee details
- ✅ Delete employees
- ✅ Web interface for easy interaction

## Technologies Used
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Body-Parser** - Parse request bodies
- **CORS** - Enable cross-origin requests

## Prerequisites
- Node.js installed (v14 or higher)
- MongoDB installed and running locally OR MongoDB Atlas account

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start MongoDB (if running locally):**
   ```bash
   mongod
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or use nodemon for development:
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open your browser and navigate to:
   ```
   http://127.0.0.1:5500
   ```

## API Endpoints

### 1. Create Employee
**POST** `/employees`

**Request Body:**
```json
{
  "name": "John Doe",
  "position": "Developer",
  "salary": 75000
}
```

**Response:**
```json
{
  "success": true,
  "message": "Employee added successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "position": "Developer",
    "salary": 75000,
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### 2. Get All Employees
**GET** `/employees`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

### 3. Get Single Employee
**GET** `/employees/:id`

**Response:**
```json
{
  "success": true,
  "data": {...}
}
```

### 4. Update Employee
**PUT** `/employees/:id`

**Request Body:**
```json
{
  "name": "Jane Doe",
  "position": "Senior Developer",
  "salary": 85000
}
```

**Response:**
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {...}
}
```

### 5. Delete Employee
**DELETE** `/employees/:id`

**Response:**
```json
{
  "success": true,
  "message": "Employee deleted successfully",
  "data": {...}
}
```

## Testing with Postman

1. Import the API endpoints into Postman
2. Test each CRUD operation:
   - POST to add employees
   - GET to retrieve employees
   - PUT to update employee data
   - DELETE to remove employees

## Project Structure
```
Experiment 10/
├── models/
│   └── Employee.js       # Mongoose schema and model
├── public/
│   └── index.html        # Frontend interface
├── server.js             # Express server and routes
├── package.json          # Project dependencies
└── README.md            # Documentation
```

## MongoDB Configuration

The default connection string is:
```javascript
mongodb://localhost:27017/employeeDB
```

To use MongoDB Atlas, update the connection string in `server.js`:
```javascript
const MONGO_URI = 'mongodb+srv://username:password@cluster.mongodb.net/employeeDB';
```

## Conclusion
This project demonstrates how to:
- Build a RESTful API with Node.js and Express
- Connect to MongoDB using Mongoose
- Perform CRUD operations
- Create a functional web interface for database management
