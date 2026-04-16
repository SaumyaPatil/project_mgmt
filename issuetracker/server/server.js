import express from 'express';
import dotenv from 'dotenv';

// load .env config
dotenv.config();

import cors from 'cors';
import 'express-async-errors';
import connectDB from './config/db.js';

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Health check route — lets you confirm the server is running
app.get('/', (req, res) => {
    res.json({ message: 'API is running...' });
});

// Global error handler — catches any errors thrown in routes
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
