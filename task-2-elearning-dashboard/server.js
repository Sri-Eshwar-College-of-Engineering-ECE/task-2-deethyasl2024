const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/course');
const dashboardRoutes = require('./routes/dashboard');

app.use('/auth', authRoutes);
app.use('/course', courseRoutes);
app.use('/dashboard', dashboardRoutes);

app.get('/', (req, res) => {
    res.send("E-Learning Dashboard Running 🚀");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});