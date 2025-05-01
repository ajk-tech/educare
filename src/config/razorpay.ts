import Razorpay from 'razorpay';
import dotenv from 'dotenv';

dotenv.config();

// Check if Razorpay credentials are available
if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.error('RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is not defined in environment variables');
}

console.log('Initializing Razorpay with key ID:', process.env.RAZORPAY_KEY_ID);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export default razorpay;
