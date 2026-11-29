
const { pool } = require("../config/db");

// ==========================================
// 1. CREATE EMPLOYEE
// ==========================================

const createEmployee = async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            email,
            phone,
            department,
            designation,
            salary,
            joining_date
        } = req.body;

        // Check required fields
        if (
            !first_name?.trim() ||
            !last_name?.trim() ||
            !email?.trim() ||
            !department?.trim() ||
            !designation?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Validate salary
        if (
            salary !== undefined &&
            salary !== null &&
            (salary === "" || !Number.isFinite(Number(salary)) || Number(salary) < 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Salary must be a valid non-negative number."
            });
        }

        // Insert employee into MySQL
        const sql = `
            INSERT INTO employees
            (first_name, last_name, email, phone,
             department, designation, salary, joining_date)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            first_name.trim(),
            last_name.trim(),
            email.trim().toLowerCase(),
            phone || null,
            department.trim(),
            designation.trim(),
            salary === "" || salary === undefined ? null : salary,
            joining_date || null
        ];

        const [result] = await pool.execute(sql, values);

        return res.status(201).json({
            success: true,
            message: "Employee added successfully!",
            employeeId: result.insertId
        });

    } catch (error) {
        console.error("Create Employee Error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "An employee with this email already exists."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};


// ==========================================
// 2. GET ALL EMPLOYEES
// ==========================================

const getAllEmployees = async (req, res) => {
    try {
        const sql = `
            SELECT * FROM employees
            ORDER BY id DESC
        `;

        const [employees] = await pool.execute(sql);

        return res.status(200).json({
            success: true,
            count: employees.length,
            employees
        });

    } catch (error) {
        console.error("Get Employees Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch employees."
        });
    }
};


// ==========================================
// 3. GET EMPLOYEE BY ID
// ==========================================

const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate employee ID
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID."
            });
        }

        const sql = `
            SELECT * FROM employees
            WHERE id = ?
        `;

        const [employees] = await pool.execute(sql, [id]);

        if (employees.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee not found."
            });
        }

        return res.status(200).json({
            success: true,
            employee: employees[0]
        });

    } catch (error) {
        console.error("Get Employee Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch employee."
        });
    }
};


// ==========================================
// 4. UPDATE EMPLOYEE
// ==========================================

const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID."
            });
        }

        const {
            first_name,
            last_name,
            email,
            phone,
            department,
            designation,
            salary,
            joining_date
        } = req.body;

        // Check required fields
        if (
            !first_name?.trim() ||
            !last_name?.trim() ||
            !email?.trim() ||
            !department?.trim() ||
            !designation?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Validate salary
        if (
            salary !== undefined &&
            salary !== null &&
            (salary === "" || !Number.isFinite(Number(salary)) || Number(salary) < 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Salary must be a valid non-negative number."
            });
        }

        const sql = `
            UPDATE employees
            SET
                first_name = ?,
                last_name = ?,
                email = ?,
                phone = ?,
                department = ?,
                designation = ?,
                salary = ?,
                joining_date = ?
            WHERE id = ?
        `;

        const values = [
            first_name.trim(),
            last_name.trim(),
            email.trim().toLowerCase(),
            phone || null,
            department.trim(),
            designation.trim(),
            salary === "" || salary === undefined ? null : salary,
            joining_date || null,
            id
        ];

        const [result] = await pool.execute(sql, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee updated successfully!"
        });

    } catch (error) {
        console.error("Update Employee Error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Another employee already uses this email."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update employee."
        });
    }
};


// ==========================================
// 5. DELETE EMPLOYEE
// ==========================================

const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID."
            });
        }

        const sql = `
            DELETE FROM employees
            WHERE id = ?
        `;

        const [result] = await pool.execute(sql, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Employee Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete employee."
        });
    }
};


// ==========================================
// EXPORT ALL CONTROLLER FUNCTIONS
// ==========================================

module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};
