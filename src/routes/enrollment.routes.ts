import express from 'express';
import { checkEnrollment, getEnrolledCourses } from '../controllers/enrollment.controller';
import authMiddleware from '../middleware/auth.middleware';

const enrollmentRouter = express.Router();

// Apply auth middleware to all routes
enrollmentRouter.use(authMiddleware as express.RequestHandler);

// Enrollment routes
enrollmentRouter.get('/courses/:courseId/enrollment', checkEnrollment as express.RequestHandler);
enrollmentRouter.get('/enrollments', getEnrolledCourses as express.RequestHandler);

export default enrollmentRouter;