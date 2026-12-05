import User from '../models/User.js';
import generateToken from '../config/generateToken.js';
import { sendEmail } from '../config/email.js';

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// @desc    Register a new user (creates unverified user and sends OTP)
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const otp = generateOtp();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        const user = new User({
            name,
            email,
            password,
            isVerified: false,
            otp,
            otpExpires
        });

        await user.save();
        console.log('User saved to DB:', user.email);

        try {
            await sendEmail({
                to: user.email,
                subject: 'Your Accessories Adda verification code',
                text: `Your verification code is: ${otp}`,
                html: `<p>Your verification code is: <strong>${otp}</strong></p>`
            });
        } catch (err) {
            console.error('Email send failed:', err.message || err);
        }

        return res.status(201).json({ message: 'User created. OTP sent to email.' });
    } catch (error) {
        console.error('Error in registerUser:', error);
        return res.status(500).json({ message: 'Server error during registration' });
    }
};

// @desc    Verify OTP and activate user
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });

        if (user.isVerified) return res.status(400).json({ message: 'User already verified' });

        if (!user.otp || !user.otpExpires) return res.status(400).json({ message: 'No OTP set. Please request a new one.' });

        if (new Date() > user.otpExpires) return res.status(400).json({ message: 'OTP expired. Please request a new one.' });

        if (String(user.otp) !== String(otp)) return res.status(400).json({ message: 'Invalid OTP' });

        user.isVerified = true;
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id)
        });
    } catch (error) {
        console.error('Error in verifyOtp:', error);
        return res.status(500).json({ message: 'Server error during OTP verification' });
    }
};

// @desc    Resend OTP
// @route   POST /api/auth/resend-otp
// @access  Public
const resendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });

        if (user.isVerified) return res.status(400).json({ message: 'User already verified' });

        const otp = generateOtp();
        user.otp = otp;
        user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        try {
            await sendEmail({
                to: user.email,
                subject: 'Your Accessories Adda verification code (resend)',
                text: `Your verification code is: ${otp}`,
                html: `<p>Your verification code is: <strong>${otp}</strong></p>`
            });
        } catch (err) {
            console.error('Email send failed:', err.message || err);
        }

        res.json({ message: 'OTP resent to email' });
    } catch (error) {
        console.error('Error in resendOtp:', error);
        return res.status(500).json({ message: 'Server error during OTP resend' });
    }
};

// @desc    Send OTP via email (for Firebase auth flow)
// @route   POST /api/auth/send-otp
// @access  Public
const sendOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ message: 'Email and OTP are required' });
        }

        try {
            await sendEmail({
                to: email,
                subject: 'Your Accessories Adda verification code',
                text: `Your verification code is: ${otp}`,
                html: `<p>Your verification code is: <strong>${otp}</strong></p><p>This code expires in 10 minutes.</p>`
            });
            res.json({ message: 'OTP sent successfully' });
        } catch (err) {
            console.error('Email send failed:', err.message || err);
            return res.status(500).json({ message: err.message || 'Failed to send email' });
        }
    } catch (error) {
        console.error('Error in sendOtp:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(401).json({ message: 'Invalid email or password' });

    if (!user.isVerified) return res.status(403).json({ message: 'Email not verified. Please verify before logging in.' });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id)
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

export { registerUser, authUser, verifyOtp, resendOtp, sendOtp };
