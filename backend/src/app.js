const express = require('express');
const cors = require('cors');
const studentRoutes=require('./routes/student.routes');
const errorMiddleware=require('./middleware/error.middleware');

const app = express();

// Middleware

app.use(express.json());
app.use(cors({
     origin: 'http://localhost:5173'
}));

// Test APInodemon 
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Student Management API is running',
        
    });
});
app.get('/api/test-error', (req, res, next) => {
    const error = new Error('This is a test error');

    error.statusCode = 400;

    next(error);
});
app.use('/api/students',studentRoutes);
app.use(errorMiddleware);

module.exports = app;

