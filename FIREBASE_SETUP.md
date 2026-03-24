# Firebase Migration Guide

## Overview
This project has been migrated from Supabase to Firebase. The migration includes:
- Firebase Authentication with Email/OTP verification
- Firestore for user database
- Custom OTP implementation for email verification

## Setup Instructions

### 1. Prerequisites
- Node.js and npm installed
- Firebase account created at https://console.firebase.google.com/

### 2. Firebase Project Setup

1. Create a new Firebase project
2. Enable Authentication:
   - Go to Authentication → Sign-in method
   - Enable "Email/Password" if needed
3. Create a Firestore database:
   - Go to Firestore Database
   - Create database in production mode
4. Get your Firebase config:
   - Go to Project Settings
   - Copy the config (Web app configuration)

### 3. Environment Variables

Update `.env` file in the root directory with your Firebase credentials:

```
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Firestore Security Rules

Apply these security rules to your Firestore database:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow write: if request.auth.uid == uid;
      allow create: if request.auth.uid == uid;
    }
    
    match /otps/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

## File Structure

### Frontend Files Created/Modified
- `src/services/firebase.js` - Firebase initialization
- `src/services/otpService.js` - OTP handling with Firestore
- `src/services/userService.js` - User profile management in Firestore
- `src/context/AuthContext.jsx` - Updated to use Firebase Auth
- `src/pages/Signup.jsx` - Updated error handling for Firebase
- `src/pages/Login.jsx` - Updated error handling for Firebase
- `.env` - Firebase environment variables

### Backend Updates
- `server/controllers/authController.js` - Added `sendOtp` endpoint
- `server/routes/authRoutes.js` - Added `/send-otp` route

## Authentication Flow

### Sign Up with OTP
1. User enters name, email, and password
2. OTP is generated and sent to email
3. Signup data is stored in sessionStorage
4. User enters OTP to verify
5. Firebase Auth account is created
6. User profile is created in Firestore
7. User is logged in

### Log In
1. User enters email and password
2. Firebase Auth authenticates the user
3. User profile is fetched from Firestore
4. Check if user is verified
5. User is logged in

### OTP Verification
- OTP expires after 10 minutes
- Maximum 5 verification attempts
- OTP is stored in Firestore temporarily

## Collections in Firestore

### Users Collection
```javascript
{
  uid: string,           // Firebase Auth UID
  email: string,
  displayName: string,   // User's full name
  name: string,          // User's name
  isVerified: boolean,   // Email verification status
  isAdmin: boolean,      // Admin flag
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### OTPs Collection
```javascript
{
  email: string,
  otp: string,           // 6-digit OTP
  createdAt: Timestamp,
  expiresAt: Timestamp,  // Expires after 10 minutes
  attempts: number,      // Verification attempts
  verified: boolean      // Verification status
}
```

## Important Notes

1. **Email Configuration**: Still uses the backend's nodemailer/SMTP setup. Make sure `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are configured in the server `.env`.

2. **Firebase SDK Size**: Firebase SDK is ~600KB (gzipped). Consider lazy loading if concerned about bundle size.

3. **Backend Compatibility**: The backend still uses MongoDB for existing data. User data is duplicated in Firestore for the auth system. Consider migrating the entire backend to Firestore if needed.

4. **Session Storage**: Signup form data is stored in sessionStorage during OTP verification. Clear this data manually if needed for cleanup.

5. **Error Handling**: Firebase errors are returned as plain Error objects with `.message` property, different from the previous Axios error responses.

## Testing

1. Install dependencies: `npm install`
2. Set Firebase environment variables in `.env`
3. Configure server `.env` with SMTP settings
4. Start the server: `cd server && npm run dev`
5. Start the frontend: `npm run dev`
6. Test signup, OTP verification, and login flows

## Troubleshooting

### OTP Not Sending
- Check server `.env` SMTP configuration
- Verify Gmail app password (if using Gmail)
- Check server logs for email sending errors

### Firebase Auth Errors
- Check Firebase console for authentication logs
- Verify `.env` variables are correct
- Check browser console for detailed error messages

### Firestore Permission Errors
- Verify Firestore security rules are applied
- Check if user is authenticated
- Check Firebase console for permission logs

## Migration Checklist

- [x] Install Firebase SDK
- [x] Create Firebase config file
- [x] Set up Firestore collections
- [x] Implement OTP service
- [x] Update Authentication context
- [x] Add send-otp endpoint to backend
- [x] Update signup/login pages
- [x] Add environment variables
- [ ] Test all flows end-to-end
- [ ] Set up Firestore security rules
- [ ] Deploy to production

## Next Steps

1. Set up Firebase security rules in Firestore
2. Test the authentication flows thoroughly
3. Consider implementing password reset functionality
4. Set up Firebase Cloud Functions for OTP email sending (optional - currently uses backend)
5. Monitor Firebase usage in console

## Support

For Firebase documentation: https://firebase.google.com/docs
For Firestore queries: https://firebase.google.com/docs/firestore/query-data/queries
