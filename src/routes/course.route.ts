
import express from 'express';
import { 
  createCourse, 
  getCourses, 
  getCourse, 
  updateCourse, 
  deleteCourse,
  addVideo,
  getVideos,
  updateVideo,
  deleteVideo
} from '../controllers/course.controller';
import authMiddleware from '../middleware/auth.middleware';
import { uploadSingle, uploadVideoWithThumbnail } from '../config/multer';

const courseRouter = express.Router();

// Apply auth middleware to all routes
//@ts-ignore
courseRouter.use(authMiddleware);

// Course routes
courseRouter.post('/courses', uploadSingle, createCourse);
courseRouter.get('/courses', getCourses as express.RequestHandler);
//@ts-ignore
courseRouter.get('/courses/:id', getCourse);
//@ts-ignore
courseRouter.put('/courses/:id', uploadSingle, updateCourse);
//@ts-ignore
courseRouter.delete('/courses/:id', deleteCourse);

// Video routes
courseRouter.post(
  '/courses/:courseId/videos', 
  uploadVideoWithThumbnail,
  //@ts-ignore
  addVideo
);

courseRouter.get(
  '/courses/:courseId/videos',
  //@ts-ignore
  getVideos
);

courseRouter.put(
  '/courses/:courseId/videos/:videoId',
  uploadVideoWithThumbnail,
  //@ts-ignore
  updateVideo
);

courseRouter.delete(
  '/courses/:courseId/videos/:videoId',
  //@ts-ignore
  deleteVideo
);

export default courseRouter;

