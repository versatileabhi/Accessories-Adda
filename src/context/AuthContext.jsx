import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from '../services/firebase.js';
import { createUserProfile, getUserProfile, markUserAsVerified } from '../services/userService.js';
import { createAndSendOtp, verifyOtp as verifyOtpService, deleteOtpRecord } from '../services/otpService.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [authUser, setAuthUser] = useState(null);

    // Listen to Firebase Auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    // Fetch user profile from Firestore
                    const userProfile = await getUserProfile(firebaseUser.uid);
                    
                    if (userProfile) {
                        setAuthUser(firebaseUser);
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            ...userProfile,
                        });
                        localStorage.setItem('user', JSON.stringify({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            ...userProfile,
                        }));
                    }
                } catch (error) {
                    console.error('Error fetching user profile:', error);
                }
            } else {
                setAuthUser(null);
                setUser(null);
                localStorage.removeItem('user');
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const signup = async (name, email, password) => {
        try {
            // Create and send OTP
            const otpResult = await createAndSendOtp(email);
            
            // Return message that OTP was sent
            return {
                message: 'OTP sent to email. Please verify to complete registration.',
                step: 'otp_verification',
                email,
            };
        } catch (error) {
            console.error('Signup error:', error);
            throw new Error(error.message || 'Failed to send OTP');
        }
    };

    const verifyOtp = async (email, otp) => {
        try {
            // Verify OTP in Firestore
            await verifyOtpService(email, otp);

            // OTP verified, now create user in Firebase Auth using stored password
            // Retrieve the password from signup data
            const userData = JSON.parse(sessionStorage.getItem(`signup_data_${email}`) || '{}');
            const password = userData.password;
            
            if (!password) {
                throw new Error('Password not found. Please sign up again.');
            }
            
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const uid = userCredential.user.uid;

            // Create user profile in Firestore (userData already parsed above)
            await createUserProfile(uid, {
                email,
                displayName: userData.name || '',
                isVerified: true,
                name: userData.name || '',
            });

            // Clean up session storage
            sessionStorage.removeItem(`signup_data_${email}`);

            // Fetch updated profile
            const userProfile = await getUserProfile(uid);

            setAuthUser(userCredential.user);
            setUser({
                uid,
                email,
                ...userProfile,
            });

            localStorage.setItem('user', JSON.stringify({
                uid,
                email,
                ...userProfile,
            }));

            // Delete OTP record
            await deleteOtpRecord(email);

            return {
                uid,
                email,
                ...userProfile,
            };
        } catch (error) {
            console.error('OTP verification error:', error);
            throw new Error(error.message || 'Failed to verify OTP');
        }
    };

    const resendOtp = async (email) => {
        try {
            await createAndSendOtp(email);
            return {
                message: 'OTP resent to email',
            };
        } catch (error) {
            console.error('Resend OTP error:', error);
            throw new Error(error.message || 'Failed to resend OTP');
        }
    };

    const updateUserData = (newData) => {
        setUser(prev => {
            if (!prev) return prev;
            const updated = { ...prev, ...newData };
            localStorage.setItem('user', JSON.stringify(updated));
            return updated;
        });
    };

    const login = async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const uid = userCredential.user.uid;

            // Fetch user profile from Firestore
            const userProfile = await getUserProfile(uid);

            if (!userProfile?.isVerified) {
                throw new Error('Email not verified. Please verify before logging in.');
            }

            setAuthUser(userCredential.user);
            setUser({
                uid,
                email,
                ...userProfile,
            });

            localStorage.setItem('user', JSON.stringify({
                uid,
                email,
                ...userProfile,
            }));

            return true;
        } catch (error) {
            console.error('Login error:', error);
            throw new Error(error.message || 'Invalid email or password');
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            setAuthUser(null);
            setUser(null);
            localStorage.removeItem('user');
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, verifyOtp, resendOtp, logout, authUser, updateUserData }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
