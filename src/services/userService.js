import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  getDocs,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase.js';

const USERS_COLLECTION = 'users';

/**
 * Create user profile in Firestore
 */
export const createUserProfile = async (uid, userData) => {
  try {
    const userRef = doc(db, USERS_COLLECTION, uid);
    
    await setDoc(userRef, {
      uid,
      email: userData.email,
      displayName: userData.displayName || userData.name || '',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      isVerified: userData.isVerified || false,
      isAdmin: userData.isAdmin || false,
      ...userData,
    });

    return await getUserProfile(uid);
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
};

/**
 * Get user profile by UID
 */
export const getUserProfile = async (uid) => {
  try {
    const userRef = doc(db, USERS_COLLECTION, uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return {
        uid: userSnap.id,
        ...userSnap.data(),
      };
    }

    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    throw error;
  }
};

/**
 * Get user profile by email
 */
export const getUserProfileByEmail = async (email) => {
  try {
    const q = query(
      collection(db, USERS_COLLECTION),
      where('email', '==', email.toLowerCase())
    );

    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      return null;
    }

    const doc = querySnapshot.docs[0];
    return {
      uid: doc.id,
      ...doc.data(),
    };
  } catch (error) {
    console.error('Error getting user profile by email:', error);
    throw error;
  }
};

/**
 * Update user profile
 */
export const updateUserProfile = async (uid, updateData) => {
  try {
    const userRef = doc(db, USERS_COLLECTION, uid);
    
    await updateDoc(userRef, {
      ...updateData,
      updatedAt: Timestamp.now(),
    });

    return await getUserProfile(uid);
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

/**
 * Mark user as verified
 */
export const markUserAsVerified = async (uid) => {
  try {
    return await updateUserProfile(uid, {
      isVerified: true,
      verifiedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error marking user as verified:', error);
    throw error;
  }
};

/**
 * Delete user profile
 */
export const deleteUserProfile = async (uid) => {
  try {
    const userRef = doc(db, USERS_COLLECTION, uid);
    await deleteDoc(userRef);
  } catch (error) {
    console.error('Error deleting user profile:', error);
    throw error;
  }
};
