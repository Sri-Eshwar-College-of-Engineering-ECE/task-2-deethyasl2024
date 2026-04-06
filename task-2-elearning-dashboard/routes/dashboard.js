const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/:role', async (req, res) => {
    const { role } = req.params;

    if (role === 'admin') {
        const users = await pool.query('SELECT * FROM users');
        res.send(users.rows);
    }

    else if (role === 'instructor') {
        const courses = await pool.query('SELECT * FROM courses');
        res.send(courses.rows);
    }

    else if (role === 'student') {
        const enrollments = await pool.query('SELECT * FROM enrollments');
        res.send(enrollments.rows);
    }

    else {
        res.send("Invalid Role");
    }
});

module.exports = router;