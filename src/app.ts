
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import https from 'https';
import fs from 'fs';
import path from 'path';
import authRouter from './routes/auth.routes';
import userRouter from './routes/user.routes';
import courseRouter from './routes/course.route';
import paymentRouter from './routes/payment.routes';
import enrollmentRouter from './routes/enrollment.routes';

// Load environment variables
dotenv.config();

// Only set NODE_TLS_REJECT_UNAUTHORIZED to '0' in development
if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
  console.warn('Warning: TLS certificate verification is disabled in development mode');
}

const app = express();

// Add all possible frontend origins
const allowedOrigins = [
  "https://educare-plum.vercel.app",
  "https://educare-ekza-m2i8xpj0c-ratnadeep2ks-projects.vercel.app",
  "https://educare-frontend.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000"
];

// CORS middleware - allow all origins in production
//@ts-ignore
app.use((req , res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    // Allow any origin in production for now
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

// Also use the cors package for additional compatibility
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      // Allow any origin in production for now
      callback(null, true);
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Handle preflight requests explicitly
app.options('*', (req, res) => {
  res.status(200).end();
});

app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api', courseRouter);
app.use('/api/payments', paymentRouter);
app.use('/api', enrollmentRouter);

const PORT = process.env.PORT || 3000;

// In Vercel or Railway environment, we don't need HTTPS server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
