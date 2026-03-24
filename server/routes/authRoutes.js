import express from 'express';
import { registerUser, authUser, verifyOtp, resendOtp, sendOtp } from '../controllers/authController.js';
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/verify-otp', verifyOtp);
router.post('/resend-otp', resendOtp);
router.post('/send-otp', sendOtp);

export default router;
