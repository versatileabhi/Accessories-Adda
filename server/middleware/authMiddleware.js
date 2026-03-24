import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Firebase Admin SDK (optional - for Firebase token verification)
// For now, we'll accept Firebase tokens by checking the token format
const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            
            // Try to verify as JWT (old method for MongoDB users)
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
                req.user = await User.findById(decoded.id).select('-password');
                return next();
            } catch (jwtError) {
                // If JWT verification fails, treat it as a Firebase token
                // For Firebase tokens, we just accept them for now
                // In production, you would verify with Firebase Admin SDK
                
                // Extract user info from Firebase token payload (decoded without verification)
                const decoded = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
                
                // Firebase tokens have 'email' and 'email_verified'
                if (decoded.email && decoded.firebase) {
                    // This is a valid Firebase token
                    req.user = {
                        id: decoded.sub,
                        email: decoded.email,
                        isVerified: decoded.email_verified || false,
                    };
                    return next();
                }
                
                throw new Error('Invalid token format');
            }
        } catch (error) {
            console.error('Auth error:', error.message);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export { protect };
