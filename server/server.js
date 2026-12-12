
const express = require('express');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');
require('dotenv').config();

const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS
app.use(cors());

// JSON
app.use(express.json());

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.'
  }
});

// Apply rate limiting to order APIs
app.use('/api/orders', apiLimiter);

// Order routes
app.use('/api/orders', orderRoutes);

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Smart Xerox Backend is running successfully!'
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Smart Xerox API is connected successfully!'
  });
});

app.listen(PORT, () => {
  console.log(`Smart Xerox server running at http://localhost:${PORT}`);
});
