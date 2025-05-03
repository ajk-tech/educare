import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  partOf: string;
}

interface UpdateProfileData {
  firstName: string;
  lastName: string;
}

const API_URL = 'https://educare-production.up.railway.app/api/users';



export const useProfile = () => {
  const queryClient = useQueryClient();
  const { accessToken } = useAuthStore();

  const getProfile = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      if (!accessToken) throw new Error('No access token found');

      const response = await axios.get<UserProfile>("https://educare-production.up.railway.app/api/users/profile", {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      });
      return response.data;
    },
    enabled: !!accessToken // Only run query if accessToken exists
  });

  const updateProfile = useMutation({
    mutationFn: async (data: UpdateProfileData) => {
      if (!accessToken) throw new Error('No access token found');

      const response = await axios.put<UserProfile>(
        `${API_URL}/profile`,
        data,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['profile'], data);
    }
  });

  return {
    profile: getProfile.data,
    isLoading: getProfile.isLoading,
    isError: getProfile.isError,
    error: getProfile.error,
    updateProfile: updateProfile.mutate,
    isUpdating: updateProfile.isPending
  };
};
