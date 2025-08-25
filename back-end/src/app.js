const express = require('express')
const app = express()
const cors = require('cors');
app.use(cors());
// Middleware
app.use(express.json())

// Routes
const taskRoutes = require('./routes/tasks')
app.use('/api/tasks', taskRoutes)



module.exports = app
