import express from 'express';
import { createOrder, verifyPayment, getPaymentHistory } from '../controllers/payment.controller';
import authMiddleware from '../middleware/auth.middleware';

const paymentRouter = express.Router();

// Apply auth middleware to all routes
paymentRouter.use(authMiddleware as express.RequestHandler);

// Payment routes
paymentRouter.post('/orders', createOrder as express.RequestHandler);
paymentRouter.post('/verify', verifyPayment as express.RequestHandler);
paymentRouter.get('/history', getPaymentHistory as express.RequestHandler);

export default paymentRouter;