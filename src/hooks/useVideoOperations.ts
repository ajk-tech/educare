import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  order: number;
}

export interface VideoFormData {
  title: string;
  description: string;
  order: string;
  video: File | null;
  thumbnail: File | null;
}

export const useVideoOperations = (courseId: string | undefined) => {
  const { accessToken } = useAuthStore();
  const queryClient = useQueryClient();
  const API_URL = 'https://educare-production.up.railway.app/api';

  // Fetch videos query with optimized caching
  const videosQuery = useQuery({
    queryKey: ['videos', courseId],
    queryFn: async () => {
      if (!courseId) throw new Error('Course ID is required');
      
      const response = await axios.get(`${API_URL}/courses/${courseId}/videos`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data as Video[];
    },
    enabled: !!courseId && !!accessToken,
    staleTime: 5 * 60 * 1000, // 5 minutes
    
  });

  // Add video mutation
  const addVideoMutation = useMutation({
    mutationFn: async (formData: VideoFormData) => {
      if (!courseId) throw new Error('Course ID is required');
      
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) {
          form.append(key, value);
        }
      });

      const response = await axios.post(
        `${API_URL}/courses/${courseId}/videos`,
        form,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      // Optimistic update to avoid full refetch
      queryClient.setQueryData(['videos', courseId], (oldData: Video[] | undefined) => {
        if (!oldData) return [data];
        return [...oldData, data];
      });
      
      // Still invalidate to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['videos', courseId] });
    },
  });

  // Update video mutation
  const updateVideoMutation = useMutation({
    mutationFn: async (data: { id: string; formData: Partial<VideoFormData> }) => {
      if (!courseId) throw new Error('Course ID is required');
      
      const form = new FormData();
      Object.entries(data.formData).forEach(([key, value]) => {
        if (value !== null) {
          form.append(key, value);
        }
      });

      const response = await axios.put(
        `${API_URL}/courses/${courseId}/videos/${data.id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    },
    onSuccess: (updatedVideo) => {
      // Optimistic update to avoid full refetch
      queryClient.setQueryData(['videos', courseId], (oldData: Video[] | undefined) => {
        if (!oldData) return [updatedVideo];
        return oldData.map(video => 
          video.id === updatedVideo.id ? updatedVideo : video
        );
      });
      
      // Still invalidate to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['videos', courseId] });
    },
  });

  // Delete video mutation
  const deleteVideoMutation = useMutation({
    mutationFn: async (videoId: string) => {
      if (!courseId) throw new Error('Course ID is required');
      
      await axios.delete(
        `${API_URL}/courses/${courseId}/videos/${videoId}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      return videoId; // Return the ID for optimistic updates
    },
    onSuccess: (deletedVideoId) => {
      // Optimistic update to avoid full refetch
      queryClient.setQueryData(['videos', courseId], (oldData: Video[] | undefined) => {
        if (!oldData) return [];
        return oldData.filter(video => video.id !== deletedVideoId);
      });
      
      // Still invalidate to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['videos', courseId] });
    },
  });

  return {
    videos: videosQuery.data,
    isLoading: videosQuery.isLoading,
    isError: videosQuery.isError,
    error: videosQuery.error,
    addVideoMutation,
    updateVideoMutation,
    deleteVideoMutation,
    refetch: videosQuery.refetch
  };
};