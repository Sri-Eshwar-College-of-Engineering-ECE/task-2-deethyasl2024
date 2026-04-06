const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/create', async (req, res) => {
    const { title, instructor_id } = req.body;

    await pool.query(
        'INSERT INTO courses(title, instructor_id) VALUES($1,$2)',
        [title, instructor_id]
    );

    res.send("Course Created ✅");
});

router.post('/enroll', async (req, res) => {
    const { student_id, course_id } = req.body;

    await pool.query(
        'INSERT INTO enrollments(student_id, course_id) VALUES($1,$2)',
        [student_id, course_id]
    );

    res.send("Enrolled Successfully ✅");
});

module.exports = router;