import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  partOf: string;
  thumbnailUrl?: string;
}

interface CourseFormData {
  title: string;
  description: string;
  price: string;
  partOf: string;
  thumbnail: File | null;
}

interface PaginatedResponse {
  courses: Course[];
  currentPage: number;
  totalPages: number;
  totalCourses: number;
}

export const useCourseOperations = (accessToken: string) => {
  const queryClient = useQueryClient();
  const API_URL = 'https://educare-production.up.railway.app/api';

  // Fetch courses query
  const useCoursesQuery = (page: number) => {
    return useQuery({
      queryKey: ['courses', page],
      queryFn: async (): Promise<PaginatedResponse> => {
        const response = await axios.get(`${API_URL}/courses?page=${page}`, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        return response.data as PaginatedResponse;
      }
    });
  };

  // Create course mutation
  const createCourseMutation = useMutation({
    mutationFn: async (formData: CourseFormData) => {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) {
          formDataToSend.append(key, value);
        }
      });

      const response = await axios.post(`${API_URL}/courses`, formDataToSend, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    }
  });

  // Update course mutation
  const updateCourseMutation = useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: CourseFormData }) => {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) {
          formDataToSend.append(key, value);
        }
      });

      const response = await axios.put(`${API_URL}/courses/${id}`, formDataToSend, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    }
  });

  // Delete course mutation
  const deleteCourseMutation = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`${API_URL}/courses/${id}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    }
  });

  return {
    useCoursesQuery,
    createCourseMutation,
    updateCourseMutation,
    deleteCourseMutation
  };
};
