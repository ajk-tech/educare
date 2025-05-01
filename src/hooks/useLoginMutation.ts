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

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (data: LoginData) => {
      const response = await axios.post<LoginResponse>(`${API_URL}/auth/login`, data);
      return response.data;
    }
  });
};
