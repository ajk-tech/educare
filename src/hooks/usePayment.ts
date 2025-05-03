import { useMutation, useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface CreateOrderParams {
  courseId: string;
  amount: number;
}

interface OrderResponse {
  id: string;
  amount: number;
  currency: string;
  key: string;
}

interface VerifyPaymentParams {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export const usePayment = (accessToken: string) => {
  const API_URL = 'https://educare-production.up.railway.app/api/payments';

  // Create order mutation
  const createOrderMutation = useMutation({
    mutationFn: async (params: CreateOrderParams): Promise<OrderResponse> => {
      try {
        console.log('Creating order with params:', params);
        const response = await axios.post(`${API_URL}/orders`, params, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('Order creation response:', response.data);
        return response.data as OrderResponse;
      } catch (error: any) {
        console.error('Order creation error:', error.response?.data || error);
        throw new Error(error.response?.data?.error || 'Failed to create payment order');
      }
    }
  });

  // Verify payment mutation
  const verifyPaymentMutation = useMutation({
    mutationFn: async (params: VerifyPaymentParams) => {
      try {
        console.log('Verifying payment with params:', params);
        const response = await axios.post(`${API_URL}/verify`, params, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('Payment verification response:', response.data);
        return response.data;
      } catch (error: any) {
        console.error('Payment verification error:', error.response?.data || error);
        throw new Error(error.response?.data?.error || 'Failed to verify payment');
      }
    }
  });

  // Get payment history
  const usePaymentHistoryQuery = () => {
    return useQuery({
      queryKey: ['paymentHistory'],
      queryFn: async () => {
        const response = await axios.get(`${API_URL}/history`, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        return response.data;
      }
    });
  };

  return {
    createOrderMutation,
    verifyPaymentMutation,
    usePaymentHistoryQuery
  };
};
