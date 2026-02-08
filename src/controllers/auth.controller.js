import { createClient } from 'redis';
import User from '../models/User.schema.js';

// Initialize Redis client
const redisClient = createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.connect();

// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Request OTP
export const requestOTP = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    // Check if phone format is valid (basic validation)
    if (!/^[0-9]{10,15}$/.test(phone)) {
      return res.status(400).json({ error: 'Invalid phone number format' });
    }

    // Generate OTP
    const otp = generateOTP();
    
    // Store OTP in Redis with 5-minute expiration (300 seconds)
    const otpKey = `otp:${phone}`;
    await redisClient.setEx(otpKey, 300, otp);
    
    console.log(`Generated OTP for ${phone}: ${otp}`);
    
    // TODO: Send OTP via Twilio or SMS service
    // const message = await sendSMS(phone, `Your verification code is: ${otp}`);
    
    res.status(200).json({ 
      message: 'OTP sent successfully',
      // Remove in production - for testing only
      ...(process.env.NODE_ENV === 'development' && { otp })
    });
  } catch (error) {
    console.error('Error in requestOTP:', error);
    res.status(500).json({ error: 'Failed to request OTP' });
  }
};

// Verify OTP
export const verifyOTP = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    
    if (!phone || !otp) {
      return res.status(400).json({ error: 'Phone number and OTP are required' });
    }

    // Retrieve OTP from Redis
    const otpKey = `otp:${phone}`;
    const storedOTP = await redisClient.get(otpKey);

    if (!storedOTP) {
      return res.status(400).json({ error: 'OTP expired or not found' });
    }

    if (storedOTP !== otp) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    // OTP verified successfully - delete it from Redis
    await redisClient.del(otpKey);

    // Find or create user
    let user = await User.findOne({ phone });
    if (!user) {
      user = new User({ phone });
      await user.save();
    }

    // TODO: Generate JWT token and return to client
    res.status(200).json({ 
      message: 'OTP verified successfully',
      userId: user._id,
      phone: user.phone
    });
  } catch (error) {
    console.error('Error in verifyOTP:', error);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
};

export default { requestOTP, verifyOTP };

