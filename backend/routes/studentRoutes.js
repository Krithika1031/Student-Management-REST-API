const express = require('express');
const router = express.Router();
const db = require('../config/db');
// GET API - Retrieve all students
router.get('/', async (req, res) => {
    try {
        const sql = 'SELECT * FROM students ORDER BY id DESC';

        const [students] = await db.execute(sql);

        res.status(200).json({
            message: 'Students retrieved successfully!',
            totalStudents: students.length,
            students: students
        });

    } catch (error) {
        console.error('Fetch Students Error:', error.message);

        res.status(500).json({
            message: 'Failed to retrieve students'
        });
    }
});
// GET API - Retrieve student by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const sql = 'SELECT * FROM students WHERE id = ?';

        const [students] = await db.execute(sql, [id]);

        if (students.length === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student retrieved successfully!',
            student: students[0]
        });

    } catch (error) {
        console.error('Fetch Student Error:', error.message);

        res.status(500).json({
            message: 'Failed to retrieve student'
        });
    }
});
// PUT API - Update student details
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, phone, course, year } = req.body;

        if (!name || !email || !phone || !course || !year) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const sql = `
            UPDATE students
            SET name = ?, email = ?, phone = ?, course = ?, year = ?
            WHERE id = ?
        `;

        const values = [name, email, phone, course, year, id];

        const [result] = await db.execute(sql, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully!'
        });

    } catch (error) {
        console.error('Update Error:', error.message);

        res.status(500).json({
            message: 'Failed to update student'
        });
    }
});
// DELETE API - Delete student
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const sql = 'DELETE FROM students WHERE id = ?';

        const [result] = await db.execute(sql, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully!'
        });

    } catch (error) {
        console.error('Delete Error:', error.message);

        res.status(500).json({
            message: 'Failed to delete student'
        });
    }
});
// POST API - Register a new student
router.post('/', async (req, res) => {
    try {
        const { student_id, name, email, phone, course, year } = req.body;

        // Validate required fields
        if (!student_id || !name || !email || !phone || !course || !year) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        // Insert student into database
        const sql = `
            INSERT INTO students
            (student_id, name, email, phone, course, year)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const values = [student_id, name, email, phone, course, year];

        const [result] = await db.execute(sql, values);

        res.status(201).json({
            message: 'Student registered successfully!',
            studentDatabaseId: result.insertId
        });

    } catch (error) {
        console.error('Registration Error:', error.message);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Student ID or email already exists'
            });
        }

        res.status(500).json({
            message: 'Failed to register student'
        });
    }
});

module.exports = router;