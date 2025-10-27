const mongoose = require('mongoose');

// Define Employee Schema
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    position: {
        type: String,
        required: true,
        trim: true
    },
    salary: {
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true  // Automatically adds createdAt and updatedAt fields
});

// Create and export Employee model
const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;
