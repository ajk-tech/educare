import prisma from '../config/prisma';

export const checkCourseAccess = async (userId: string, courseId: string): Promise<boolean> => {
  // Check if user is the course creator
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { userId: true }
  });
  
  if (course?.userId === userId) {
    return true; // Course creator has access
  }
  
  // Check if user has enrolled in the course
  const enrollment = await prisma.enrollment.findFirst({
    where: {
      userId,
      courseId,
    },
  });
  
  return !!enrollment; // User has access if enrolled
};