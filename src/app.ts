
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
const allowedOrigins = [
  "https://educare-ekza-m2i8xpj0c-ratnadeep2ks-projects.vercel.app",
  "http://localhost:3000", 
  "https://educare-frontend.vercel.app"
];

// Configure CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173' || allowedOrigins , // adjust as needed
  credentials: true
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api', courseRouter);
app.use('/api/payments', paymentRouter);
app.use('/api', enrollmentRouter);

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV === 'production') {
  // Production setup with proper SSL certificates
  const options = {
    cert: fs.readFileSync(path.join(__dirname, '../ssl/cert.pem')),
    key: fs.readFileSync(path.join(__dirname, '../ssl/key.pem'))
  };
  
  https.createServer(options, app).listen(PORT, () => {
    console.log(`Server running on https://localhost:${PORT}`);
  });
} else {
  // Development setup
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
