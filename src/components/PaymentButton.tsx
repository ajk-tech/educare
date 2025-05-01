import { useState } from 'react';
import { usePayment } from '../hooks/usePayment';
import { useAuthStore } from '../store/authStore';

interface PaymentButtonProps {
  courseId: string;
  amount: number;
  title: string;
  onSuccess: () => void;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

const PaymentButton = ({ courseId, amount, title, onSuccess }: PaymentButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { accessToken } = useAuthStore();
  const { createOrderMutation, verifyPaymentMutation } = usePayment(accessToken!);

  const handlePayment = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (!window.Razorpay) {
        throw new Error("Razorpay SDK not loaded. Please refresh the page and try again.");
      }
      
      console.log('Starting payment process for course:', courseId, 'amount:', amount);
      
      // Create order
      const orderData = await createOrderMutation.mutateAsync({
        courseId,
        amount
      });
      
      console.log('Order created successfully:', orderData);
      
      // Initialize Razorpay
      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Educare Academy',
        description: `Payment for ${title}`,
        order_id: orderData.id,
        handler: async (response: any) => {
          try {
            console.log('Payment successful, verifying payment:', response);
            
            // Verify payment
            await verifyPaymentMutation.mutateAsync({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            
            console.log('Payment verified successfully');
            
            // Call success callback
            onSuccess();
          } catch (error: any) {
            console.error('Payment verification failed:', error);
            setError('Payment verification failed: ' + error.message);
            setIsLoading(false);
          }
        },
        prefill: {
          name: localStorage.getItem('userName') || '',
          email: localStorage.getItem('userEmail') || '',
        },
        theme: {
          color: '#3366cc'
        },
        modal: {
          ondismiss: function() {
            console.log('Razorpay modal dismissed');
            setIsLoading(false);
          }
        }
      };
      
      console.log('Opening Razorpay with options:', { ...options, key: '[REDACTED]' });
      
      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', function (response: any) {
        console.error('Payment failed:', response.error);
        setError(`Payment failed: ${response.error.description}`);
        setIsLoading(false);
      });
      
      razorpay.open();
    } catch (error: any) {
      console.error('Payment initiation failed:', error);
      setError(error.message || 'Failed to initiate payment');
      setIsLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-2 mb-2 rounded text-xs">
          <p>{error}</p>
        </div>
      )}
      <button
        onClick={handlePayment}
        disabled={isLoading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium shadow-sm transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Processing...' : `Enroll Now • ₹${amount}`}
      </button>
    </div>
  );
};

export default PaymentButton;
