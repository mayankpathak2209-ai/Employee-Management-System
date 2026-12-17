import Employee from "../models/employee.models.js";

// CREATE: Add an employee
// POST /api/v1/employees
export const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json({
            message: "Employee created successfully",
            data: employee
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// READ: Get all employees
// GET /api/v1/employees
export const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json({
            message: "All employee data retrieved successfully",
            data: employees
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// READ: Get single employee by ID
// GET /api/v1/employees/:id
export const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        res.status(200).json({
            message: "Employee data retrieved successfully",
            data: employee
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// UPDATE: Update employee by ID
// PATCH or PUT /api/v1/employees/:id
export const updateEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        res.status(200).json({
            message: "Employee updated successfully",
            data: employee
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// DELETE: Delete employee by ID
// DELETE /api/v1/employees/:id
export const deleteEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        res.status(200).json({
            message: "Employee deleted successfully",
            data: employee
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};