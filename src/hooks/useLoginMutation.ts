import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

interface LoginData {
  email: string;
  password: string;
}

interface LoginResponse {
  id: any;
  accessToken: string;
  refreshToken: string;
  partOf: string;
  Role: string 
}

const API_URL = import.meta.env.VITE_API_URL || 'https://educare-production.up.railway.app/api';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (data: LoginData) => {
      try {
        console.log('Attempting login with API URL:', API_URL);
        const response = await axios.post<LoginResponse>(`${API_URL}/auth/login`, data, {
          headers: {
            'Content-Type': 'application/json',
            // Don't set any CORS headers here, let the browser handle it
          }
        });
        console.log('Login successful:', response.data);
        return response.data;
      } catch (error) {
        console.error('Login error:', error);
        throw error;
      }
    }
  });
};
