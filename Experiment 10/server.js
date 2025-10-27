const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const Employee = require('./models/Employee');

const app = express();
const PORT = 5500;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// MongoDB Connection
const MONGO_URI = 'mongodb+srv://sudarshanjadhav2_db_user:Radhe%4012%23Krishna@experiment10.5ascmft.mongodb.net/employeeDB?appName=Experiment10';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✓ MongoDB Connected Successfully'))
    .catch(err => console.error('✗ MongoDB Connection Error:', err));

// CRUD Routes

// CREATE - Add new employee
app.post('/employees', async (req, res) => {
    try {
        const { name, position, salary } = req.body;
        
        // Validate input
        if (!name || !position || !salary) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        const employee = new Employee({
            name,
            position,
            salary: Number(salary)
        });

        await employee.save();
        res.status(201).json({ 
            success: true, 
            message: 'Employee added successfully', 
            data: employee 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error adding employee', 
            error: error.message 
        });
    }
});

// READ - Get all employees
app.get('/employees', async (req, res) => {
    try {
        const employees = await Employee.find().sort({ createdAt: -1 });
        res.status(200).json({ 
            success: true, 
            count: employees.length, 
            data: employees 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching employees', 
            error: error.message 
        });
    }
});

// READ - Get single employee by ID
app.get('/employees/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        
        if (!employee) {
            return res.status(404).json({ 
                success: false, 
                message: 'Employee not found' 
            });
        }

        res.status(200).json({ 
            success: true, 
            data: employee 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching employee', 
            error: error.message 
        });
    }
});

// UPDATE - Update employee by ID
app.put('/employees/:id', async (req, res) => {
    try {
        const { name, position, salary } = req.body;
        
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { name, position, salary: Number(salary) },
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({ 
                success: false, 
                message: 'Employee not found' 
            });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Employee updated successfully', 
            data: employee 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error updating employee', 
            error: error.message 
        });
    }
});

// DELETE - Remove employee by ID
app.delete('/employees/:id', async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({ 
                success: false, 
                message: 'Employee not found' 
            });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Employee deleted successfully', 
            data: employee 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error deleting employee', 
            error: error.message 
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`✓ Server running on http://127.0.0.1:${PORT}`);
});
