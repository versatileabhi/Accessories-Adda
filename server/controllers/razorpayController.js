import Razorpay from 'razorpay';
import crypto from 'crypto';

const getRazorpay = () => {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || keyId === 'your_razorpay_key_id_here') {
        return null;
    }

    return new Razorpay({ key_id: keyId, key_secret: keySecret });
};

// @desc    Create a Razorpay order
// @route   POST /api/razorpay/create-order
// @access  Private
const createOrder = async (req, res) => {
    const razorpay = getRazorpay();
    if (!razorpay) {
        return res.status(503).json({ message: 'Razorpay is not configured on the server.' });
    }

    const { amount } = req.body;

    const options = {
        amount: Math.round(amount * 100), // amount in paise
        currency: 'INR',
        receipt: `receipt_${Date.now()}`,
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json({
            id: order.id,
            currency: order.currency,
            amount: order.amount,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Verify Razorpay payment signature
// @route   POST /api/razorpay/verify-payment
// @access  Private
const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
        return res.status(503).json({ message: 'Razorpay is not configured.' });
    }

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
        .createHmac('sha256', keySecret)
        .update(body.toString())
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        res.json({ verified: true, paymentId: razorpay_payment_id });
    } else {
        res.status(400).json({ verified: false, message: 'Invalid payment signature' });
    }
};

// @desc    Return Razorpay key ID to frontend
// @route   GET /api/razorpay/key
// @access  Public
const getKey = async (req, res) => {
    res.json({ key: process.env.RAZORPAY_KEY_ID || '' });
};

export { createOrder, verifyPayment, getKey };
