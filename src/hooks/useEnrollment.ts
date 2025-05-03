import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

interface EnrollmentStatus {
  enrolled: boolean;
  hasAccess: boolean;
  isCreator: boolean;
}

export const useEnrollmentStatus = (courseId: string | undefined) => {
  const { accessToken } = useAuthStore();
  const API_URL = 'https://educare-production.up.railway.app/api';

  return useQuery({
    queryKey: ['enrollment', courseId],
    queryFn: async (): Promise<EnrollmentStatus> => {
      if (!courseId) throw new Error('Course ID is required');
      
      const response = await axios.get(`${API_URL}/courses/${courseId}/enrollment`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      
      return response.data as EnrollmentStatus;
    },
    enabled: !!courseId && !!accessToken,
  });
};

export const useEnrolledCourses = () => {
  const { accessToken } = useAuthStore();
  const API_URL = 'https://educare-production.up.railway.app/api';

  return useQuery({
    queryKey: ['enrolledCourses'],
    queryFn: async () => {
      const response = await axios.get(`${API_URL}/enrollments`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      
      return response.data;
    },
    enabled: !!accessToken,
  });
};