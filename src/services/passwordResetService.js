import { sendPasswordResetEmail, verifyPasswordResetCode, confirmPasswordReset } from 'firebase/auth';
import { auth } from './firebase.js';

/**
 * Send password reset email using Firebase Auth
 * @param {string} email - User's email
 * @returns {Promise} Promise that resolves when email is sent
 */
export const sendResetEmail = async (email) => {
  try {
    console.log('🔍 Attempting to send password reset email to:', email);
    
    // Use Firebase's built-in password reset email
    // Firebase will send the email to the provided email address
    // The user will click the link in the email to reset their password
    await sendPasswordResetEmail(auth, email);
    
    console.log('✅ Password reset email sent successfully to:', email);
    return {
      success: true,
      message: 'Password reset email sent. Check your inbox and spam folder.',
    };
  } catch (error) {
    console.error('❌ Error sending password reset email:', error.code, error.message);
    
    // Handle different Firebase errors
    if (error.code === 'auth/user-not-found') {
      throw new Error('No account found with this email address.');
    } else if (error.code === 'auth/invalid-email') {
      throw new Error('Invalid email address.');
    } else if (error.code === 'auth/too-many-requests') {
      throw new Error('Too many reset attempts. Please try again later.');
    } else if (error.code === 'auth/operation-not-allowed') {
      throw new Error('Password reset is not available. Please contact support.');
    }
    
    throw new Error(error.message || 'Failed to send password reset email');
  }
};

/**
 * Verify password reset code and reset password
 * @param {string} code - Password reset code from email
 * @param {string} newPassword - New password for the account
 * @returns {Promise} Promise that resolves when password is reset
 */
export const resetPasswordWithCode = async (code, newPassword) => {
  try {
    // Verify the code is valid
    const email = await verifyPasswordResetCode(auth, code);
    
    // Confirm password reset
    await confirmPasswordReset(auth, code, newPassword);
    
    console.log('Password reset successfully for:', email);
    return {
      success: true,
      message: 'Password reset successful. You can now login with your new password.',
      email,
    };
  } catch (error) {
    console.error('Error resetting password:', error);
    
    // Handle different Firebase errors
    if (error.code === 'auth/expired-action-code') {
      throw new Error('Password reset link has expired. Please request a new one.');
    } else if (error.code === 'auth/invalid-action-code') {
      throw new Error('Invalid or expired reset link. Please request a new one.');
    } else if (error.code === 'auth/weak-password') {
      throw new Error('Password is too weak. Please use a stronger password (6+ characters).');
    }
    
    throw new Error(error.message || 'Failed to reset password');
  }
};

/**
 * Resend password reset email
 * @param {string} email - User's email
 * @returns {Promise} Promise that resolves when email is sent
 */
export const resendResetEmail = async (email) => {
  return sendResetEmail(email);
};
