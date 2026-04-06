const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/login', async (req, res) => {
    const { name } = req.body;

    const user = await pool.query(
        'SELECT * FROM users WHERE name=$1',
        [name]
    );

    if (user.rows.length === 0) {
        return res.send("User not found");
    }

    res.send(user.rows[0]); // returns role also
});

module.exports = router;