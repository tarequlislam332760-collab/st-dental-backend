const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const colors = require('colors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const apiGuard = require('./middleware/apiGuard');

dotenv.config();
connectDB();

const app = express();
app.set('trust proxy', 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

const allowedOrigins = [
  'https://st-dental-frontend.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

const formLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  skip: (req) => req.method !== 'POST',
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many submissions, please try again later.' },
});

const authRoutes           = require('./routes/authRoutes');
const appointmentRoutes    = require('./routes/appointmentRoutes');
const reviewRoutes         = require('./routes/reviewRoutes');
const contactRoutes        = require('./routes/contactRoutes');
const dashboardRoutes      = require('./routes/dashboardRoutes');
const blogRoutes           = require('./routes/blogRoutes');
const siteContentRoutes    = require('./routes/siteContentRoutes');
const serviceSessionRoutes = require('./routes/serviceSessionRoutes');

app.use('/api', apiLimiter, apiGuard);

app.use('/api/auth',             authRoutes);
app.use('/api/appointments',     formLimiter, appointmentRoutes);
app.use('/api/reviews',          formLimiter, reviewRoutes);
app.use('/api/contact',          formLimiter, contactRoutes);
app.use('/api/dashboard',        dashboardRoutes);
app.use('/api/blogs',            blogRoutes);
app.use('/api/site-content',     siteContentRoutes);
app.use('/api/service-sessions', serviceSessionRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ status: 'success', message: 'ST Dental Clinic API is running...' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running on Port: ${PORT}`.yellow.bold);
});
