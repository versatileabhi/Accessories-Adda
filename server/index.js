import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import razorpayRoutes from './routes/razorpayRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// Load environment variables from server/.env (works regardless of CWD)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '.env') });

// Connect to Database
connectDB();

const app = express();

// ──────────────────────────────────────────
// Security: HTTP headers
// ──────────────────────────────────────────
app.use(helmet());

// ──────────────────────────────────────────
// Security: CORS — allow only known origins
// ──────────────────────────────────────────
const allowedOrigins = [
    process.env.CLIENT_URL || 'http://localhost:5173',
];
app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (e.g. curl, Postman) in dev mode
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('CORS: Origin not allowed'));
        }
    },
    credentials: true,
}));

app.use(express.json());

// ──────────────────────────────────────────
// Rate limiting
// ──────────────────────────────────────────

// Strict limit for auth endpoints (login, signup, OTP)
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20,
    message: { error: 'Too many requests from this IP. Please try again in 15 minutes.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// Moderate limit for payment and order endpoints
const paymentLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 30,
    message: { error: 'Too many payment requests. Please slow down.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// General API limit for all other routes
const generalLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 100,
    message: { error: 'Too many requests. Please slow down.' },
    standardHeaders: true,
    legacyHeaders: false,
});

app.use(generalLimiter);

// ──────────────────────────────────────────
// Routes
// ──────────────────────────────────────────
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/razorpay', paymentLimiter, razorpayRoutes);
app.use('/api/orders', paymentLimiter, orderRoutes);

// Health check
app.get('/', (req, res) => {
    res.send('Accessories Adda API is running...');
});

// 404 handler for unmatched API routes
app.use((req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
});

// Global error handler
app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Internal server error.' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    if (process.env.NODE_ENV !== 'production') {
        console.log(`Server is running on port ${PORT}`);
    }
});
