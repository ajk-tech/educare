
import express from 'express';
import { updateProfile, getProfile } from '../controllers/user.controller';
import  authMiddleware  from '../middleware/auth.middleware';

const userRouter = express.Router();

userRouter.put('/profile', authMiddleware as express.RequestHandler, updateProfile);
userRouter.get('/profile',authMiddleware as express.RequestHandler, getProfile);

export default userRouter;

