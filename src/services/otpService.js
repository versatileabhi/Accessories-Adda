import { collection, addDoc, query, where, getDocs, updateDoc, deleteDoc, Timestamp, doc } from 'firebase/firestore';
import { db } from './firebase.js';

const OTP_COLLECTION = 'otps';
const OTP_EXPIRY_MINUTES = 10;
const API_BASE_URL = 'http://localhost:5000';

/**
 * Generate a 6-digit OTP
 */
export const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send OTP via Email (calls backend API)
 */
export const sendOtpViaEmail = async (email, otp) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, otp }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const msg = data.message || data.error || 'Failed to send OTP via email';
      throw new Error(msg);
    }

    return data;
  } catch (error) {
    console.error('Error sending OTP email:', error);
    throw error;
  }
};

/**
 * Store OTP in Firestore
 */
export const storeOtp = async (email, otp) => {
  try {
    const expiryTime = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
    
    const docRef = await addDoc(collection(db, OTP_COLLECTION), {
      email: email.toLowerCase(),
      otp,
      createdAt: Timestamp.now(),
      expiresAt: Timestamp.fromDate(expiryTime),
      attempts: 0,
      verified: false,
    });

    return docRef.id;
  } catch (error) {
    console.error('Error storing OTP:', error);
    throw error;
  }
};

/**
 * Get OTP document for email
 */
export const getOtpRecord = async (email) => {
  try {
    const q = query(
      collection(db, OTP_COLLECTION),
      where('email', '==', email.toLowerCase()),
      where('verified', '==', false)
    );

    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return null;
    }

    const doc = querySnapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
    };
  } catch (error) {
    console.error('Error retrieving OTP record:', error);
    throw error;
  }
};

/**
 * Verify OTP
 */
export const verifyOtp = async (email, otp) => {
  try {
    const otpRecord = await getOtpRecord(email);

    if (!otpRecord) {
      throw new Error('No OTP found for this email');
    }

    // Check expiry
    const now = new Date();
    const expiryDate = otpRecord.expiresAt.toDate();
    if (now > expiryDate) {
      // Mark as expired and delete
      await deleteDoc(doc(db, OTP_COLLECTION, otpRecord.id));
      throw new Error('OTP expired');
    }

    // Check attempts
    if (otpRecord.attempts >= 5) {
      throw new Error('Too many attempts. Please request a new OTP.');
    }

    // Verify OTP
    if (String(otpRecord.otp) !== String(otp)) {
      // Increment attempts
      await updateDoc(doc(db, OTP_COLLECTION, otpRecord.id), {
        attempts: otpRecord.attempts + 1,
      });
      throw new Error('Invalid OTP');
    }

    // Mark as verified
    await updateDoc(doc(db, OTP_COLLECTION, otpRecord.id), {
      verified: true,
      verifiedAt: Timestamp.now(),
    });

    return true;
  } catch (error) {
    console.error('Error verifying OTP:', error);
    throw error;
  }
};

/**
 * Delete OTP record (after verification or expiry)
 */
export const deleteOtpRecord = async (email) => {
  try {
    const otpRecord = await getOtpRecord(email);
    
    if (otpRecord) {
      await deleteDoc(doc(db, OTP_COLLECTION, otpRecord.id));
    }
  } catch (error) {
    console.error('Error deleting OTP record:', error);
    throw error;
  }
};

/**
 * Create and send OTP to email
 */
export const createAndSendOtp = async (email) => {
  try {
    // Delete any existing OTPs for this email
    await deleteOtpRecord(email);

    // Generate new OTP
    const otp = generateOtp();

    // Store in Firestore
    await storeOtp(email, otp);

    // Send via email
    await sendOtpViaEmail(email, otp);

    return {
      success: true,
      message: 'OTP sent to email',
    };
  } catch (error) {
    console.error('Error creating and sending OTP:', error);
    throw error;
  }
};
