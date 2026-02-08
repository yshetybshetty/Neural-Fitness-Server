import express from 'express';
import { requestOTP, verifyOTP } from '../controllers/auth.controller.js';

const router = express.Router();

// OTP Routes
router.post('/request-otp', requestOTP);
router.post('/verify-otp', verifyOTP);

export default router;

router.post('/request-otp', )