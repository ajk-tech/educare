import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  category: string;
}

interface SignupResponse {
  id: string;
  partOf: string;
  accessToken: string;
  refreshToken: string;
}
const API_URL = 'http://localhost:3000/api/auth'; 
export const useSignupMutation = () => {
  return useMutation({
    mutationFn: async (data: SignupData) => {
      const response = await axios.post<SignupResponse>(`${API_URL}/signup`, {
        ...data,
        role: 'USER',
        partOf: data.category === 'guidance' ? 'educareguidance' : 'educareintegratedacademy'
      });
      return response.data;
    }
  });
};
