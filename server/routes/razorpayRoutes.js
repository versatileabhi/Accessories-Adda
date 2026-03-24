import express from 'express';
import { createOrder, verifyPayment, getKey } from '../controllers/razorpayController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/key', getKey);
router.post('/create-order', protect, createOrder);
router.post('/verify-payment', protect, verifyPayment);

export default router;
