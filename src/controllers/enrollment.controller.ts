import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Check if user is enrolled in a course
export const checkEnrollment = async (req: Request, res: Response) => {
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

    res.json({ 
      enrolled: !!enrollment,
      hasAccess,
      isCreator
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Get user's enrolled courses
export const getEnrolledCourses = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    try {
      const enrollments = await prisma.enrollment.findMany({
        where: { userId },
        include: {
          course: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      // Fix the type error by adding a proper type annotation
      const courses = enrollments.map((enrollment: any) => ({
        ...enrollment.course,
        hasAccess: true
      }));
      
      res.json(courses);
    } catch (dbError) {
      console.error('Database error when fetching enrollments:', dbError);
      // If table doesn't exist yet, return empty array
      res.json([]);
    }
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
