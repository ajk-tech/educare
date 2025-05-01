
import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { courseSchema, videoSchema } from '../validators/course.validator';
import cloudinary from '../config/cloudinary';
import { Readable } from 'stream';

// Helper function to upload to cloudinary
const uploadToCloudinary = async (file: Express.Multer.File, folder: string) => {
  // Validate file mime type
  const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
  
  if (folder.includes('thumbnail') || folder === 'course-thumbnails') {
    if (!allowedImageTypes.includes(file.mimetype)) {
      throw new Error('Invalid image file. Supported formats: JPEG, PNG, WebP, GIF');
    }
  } else if (folder === 'course-videos') {
    if (!allowedVideoTypes.includes(file.mimetype)) {
      throw new Error('Invalid video file. Supported formats: MP4, WebM, QuickTime');
    }
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { 
        folder,
        resource_type: folder === 'course-videos' ? 'video' : 'image'
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    const buffer = Readable.from(file.buffer);
    buffer.pipe(uploadStream);
  });
};

// Create a new course
export const createCourse = async (req: Request, res: Response) => {
  try {
    const { success, error } = courseSchema.safeParse(req.body);
    if (!success) {
      throw new Error(error.message);
    }

    const { title, description, price, partOf } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      throw new Error('User ID is required');
    }

    let thumbnailUrl = '';
    if (req.file) {
      const result: any = await uploadToCloudinary(req.file, 'course-thumbnails');
      thumbnailUrl = result.secure_url;
    }

    const course = await prisma.course.create({
      data: {
        title,
        //@ts-ignore
        description,
        price: Number(price),
        thumbnailUrl,
        partOf,
        userId,
      },
    });

    res.status(201).json(course);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Get all courses
export const getCourses = async (req: Request, res: Response) => {
  try {
    const { page = '1', limit = '10', search, partOf } = req.query;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);
    const skip = (pageNumber - 1) * limitNumber;

    // Build the where clause
    const where: any = {};
    
    if (search) {
      where.OR = [
        { title: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
      ];
    }
    
    if (partOf) {
      where.partOf = partOf;
    }

    // Get total count
    const totalCourses = await prisma.course.count({ where });
    
    // Get courses
    const courses = await prisma.course.findMany({
      where,
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limitNumber,
    });

    // Get user enrollments to check access
    let enrollments: any[] = [];
    try {
      enrollments = await prisma.enrollment.findMany({
        where: { userId },
        select: { courseId: true }
      });
    } catch (err) {
      console.error('Error fetching enrollments:', err);
      // If table doesn't exist yet, continue with empty enrollments
    }

    // Create a set of enrolled course IDs for faster lookup
    const enrolledCourseIds = new Set(enrollments.map(e => e.courseId));

    // Add hasAccess flag to each course
    const coursesWithAccess = courses.map((course : any): any  => ({
      ...course,
      hasAccess: course.userId === userId || enrolledCourseIds.has(course.id)
    }));

    const totalPages = Math.ceil(totalCourses / limitNumber);

    res.json({
      courses: coursesWithAccess,
      currentPage: pageNumber,
      totalPages,
      totalCourses,
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Get a single course
export const getCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        video: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Check if user is the course creator
    const isCreator = course.userId === userId;
    
    // Check if user has enrolled in the course
    const enrollment = await prisma.enrollment.findFirst({
      where: {
        userId,
        courseId: id,
      },
    });

    const hasAccess = isCreator || !!enrollment;

    // If user doesn't have access, return course without video URLs
    if (!hasAccess) {
      const restrictedCourse = {
        ...course,
        video: course.video.map((video: any) => ({
          ...video,
          videoUrl: null, // Hide video URL
        })),
        hasAccess: false
      };
      return res.json(restrictedCourse);
    }

    // User has access, return full course data
    res.json({
      ...course,
      hasAccess: true
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Update a course
export const updateCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { success, error } = courseSchema.partial().safeParse(req.body);
    if (!success) {
      throw new Error(error.message);
    }

    const { title, description, price, partOf } = req.body;
    const userId = req.user?.id;

    // Check if course exists and belongs to user
    const existingCourse = await prisma.course.findFirst({
      where: { id, userId },
    });

    if (!existingCourse) {
      return res.status(404).json({ error: 'Course not found or unauthorized' });
    }

    let thumbnailUrl;
    if (req.file) {
      const result: any = await uploadToCloudinary(req.file, 'course-thumbnails');
      thumbnailUrl = result.secure_url;
    }

    const course = await prisma.course.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(price && { price: Number(price) }),
        ...(thumbnailUrl && { thumbnailUrl }),
        ...(partOf && { partOf }),
      },
    });

    res.json(course);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a course
export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    // Check if course exists and belongs to user
    const existingCourse = await prisma.course.findFirst({
      where: { id, userId },
    });

    if (!existingCourse) {
      return res.status(404).json({ error: 'Course not found or unauthorized' });
    }

    await prisma.course.delete({
      where: { id },
    });

    res.json({ message: 'Course deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Add videos to a course
export const addVideo = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const { success, error } = videoSchema.safeParse(req.body);
    if (!success) {
      throw new Error(error.message);
    }

    const { title, description, order } = req.body;
    const userId = req.user?.id;

    // Check if course exists and belongs to user
    const existingCourse = await prisma.course.findFirst({
      where: { id: courseId, userId },
    });

    if (!existingCourse) {
      return res.status(404).json({ error: 'Course not found or unauthorized' });
    }

    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    
    if (!files.video || !files.video[0]) {
      throw new Error('Video file is required');
    }

    // Upload video to cloudinary
    const videoResult: any = await uploadToCloudinary(files.video[0], 'course-videos');
    
    let thumbnailUrl = '';
    if (files.thumbnail && files.thumbnail[0]) {
      const thumbnailResult: any = await uploadToCloudinary(files.thumbnail[0], 'video-thumbnails');
      thumbnailUrl = thumbnailResult.secure_url;
    }

    const video = await prisma.video.create({
      data: {
        title,
        description,
        videoUrl: videoResult.secure_url,
        thumbnailUrl: thumbnailUrl || null, // Make it optional
        order: Number(order),
        courseId,
      },
    });

    res.status(201).json(video);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Get videos for a course
export const getVideos = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Check if course exists
    const course = await prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Check if user is the course creator
    const isCreator = course.userId === userId;
    
    // Check if user has enrolled in the course
    const enrollment = await prisma.enrollment.findFirst({
      where: {
        userId,
        courseId,
      },
    });

    const hasAccess = isCreator || !!enrollment;

    // If user doesn't have access and isn't the creator, return error
    if (!hasAccess && !isCreator) {
      return res.status(403).json({ 
        error: 'Access denied. Please purchase this course to view its content.' 
      });
    }

    const videos = await prisma.video.findMany({
      where: { courseId },
    });

    res.json(videos);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Update video
export const updateVideo = async (req: Request, res: Response) => {
  try {
    const { courseId, videoId } = req.params;
    const { success, error } = videoSchema.partial().safeParse(req.body);
    if (!success) {
      throw new Error(error.message);
    }

    const { title, description, order } = req.body;
    const userId = req.user?.id;

    // Check if course exists and belongs to user
    const existingCourse = await prisma.course.findFirst({
      where: { id: courseId, userId },
      include: { video: true }
    });

    if (!existingCourse) {
      return res.status(404).json({ error: 'Course not found or unauthorized' });
    }

    // Check if video exists and belongs to the course
    const existingVideo = existingCourse.video.find((v:any) => v.id === videoId);
    if (!existingVideo) {
      return res.status(404).json({ error: 'Video not found' });
    }

    let thumbnailUrl = existingVideo.thumbnailUrl;
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    
    if (files.thumbnail && files.thumbnail[0]) {
      const thumbnailResult: any = await uploadToCloudinary(files.thumbnail[0], 'video-thumbnails');
      thumbnailUrl = thumbnailResult.secure_url;
    }

    const video = await prisma.video.update({
      where: { id: videoId },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(order && { order: Number(order) }),
        ...(thumbnailUrl && { thumbnailUrl }),
      },
    });

    res.json(video);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Delete video
export const deleteVideo = async (req: Request, res: Response) => {
  try {
    const { courseId, videoId } = req.params;
    const userId = req.user?.id;

    // Check if course exists and belongs to user
    const existingCourse = await prisma.course.findFirst({
      where: { id: courseId, userId },
      include: { video: true }
    });

    if (!existingCourse) {
      return res.status(404).json({ error: 'Course not found or unauthorized' });
    }

    // Check if video exists and belongs to the course
    const existingVideo = existingCourse.video.find((v:any) => v.id === videoId);
    if (!existingVideo) {
      return res.status(404).json({ error: 'Video not found' });
    }

    await prisma.video.delete({
      where: { id: videoId },
    });

    res.json({ message: 'Video deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

