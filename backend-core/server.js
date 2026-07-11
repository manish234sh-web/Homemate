require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Connect to MongoDB
connectDB();

const app = express();

// ------------------------
// Security Middleware
// ------------------------
app.use(helmet()); // sets various secure HTTP headers

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173', // frontend URL
    credentials: true, // allow cookies to be sent
  })
);

app.use(mongoSanitize()); // prevents MongoDB operator injection ($gt, $ne, etc.)

// Rate limiter — prevents brute-force / abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
  },
});
app.use('/api', limiter);

// ------------------------
// Core Middleware
// ------------------------
app.use(express.json()); // parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // parse form data
app.use(cookieParser()); // parse cookies from request headers

// ------------------------
// Routes
// ------------------------
app.get('/', (req, res) => {
  res.send('HomeMate API is running...');
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// ------------------------
// Error Handling (must be last)
// ------------------------
app.use(notFound);
app.use(errorHandler);

// ------------------------
// Start Server
// ------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});