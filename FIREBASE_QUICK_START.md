# Firebase Configuration Quick Reference

## 🔧 Setup Steps (5 minutes)

### Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Create a project"
3. Enter project name (e.g., "accessories-adda")
4. Follow prompts (accept defaults)
5. Click "Create project"

### Step 2: Get Firebase Credentials
1. In Firebase console, click "Project Settings" (⚙️)
2. Scroll to "Your apps" section
3. Click "Web" (or add if not present)
4. Copy the config object:
```javascript
{
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
}
```

### Step 3: Update .env File
Create `.env` in project root with the Firebase config:
```
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

### Step 4: Enable Firestore
1. In Firebase console: "Build" → "Firestore Database"
2. Click "Create database"
3. Select region (keep default)
4. Choose "Start in production mode"
5. Click "Create"

### Step 5: Set Firestore Security Rules
1. In Firestore: "Rules" tab
2. Replace with:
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
3. Click "Publish"

### Step 6: Enable Authentication
1. In Firebase: "Build" → "Authentication"
2. Click "Get started"
3. Enable "Email/Password" provider
4. Click "Save"

### Step 7: Verify Server Email Configuration
Edit `server/.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password
```

For Gmail:
1. Visit: https://myaccount.google.com/apppasswords
2. Generate app-specific password
3. Use that password in SMTP_PASS

### Step 8: Test Installation
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server && npm install && cd ..

# Run backend
cd server && npm run dev
# In new terminal...

# Run frontend
npm run dev
```

Visit http://localhost:5173 and test signup flow!

## 📋 Verification Checklist

- [ ] Firebase project created
- [ ] `.env` file populated with Firebase credentials
- [ ] Firestore database created
- [ ] Production security rules applied
- [ ] Email/Password Authentication enabled
- [ ] `server/.env` has SMTP settings
- [ ] Backend running: `npm run dev` in server/
- [ ] Frontend running: `npm run dev` in root
- [ ] No errors in browser console
- [ ] No errors in server console

## 🔑 Where to Find Your Credentials

### Firebase Console
- **projectId**: Project Settings → General → Project ID
- **apiKey**: Project Settings → Web app config → apiKey
- **authDomain**: `your-project-id.firebaseapp.com`
- **storageBucket**: `your-project-id.appspot.com`
- **messagingSenderId**: Project Settings → General → Project Number
- **appId**: Project Settings → Web app config → appId

### Server SMTP
- **Gmail**: https://myaccount.google.com/apppasswords
- **Other providers**: Check your email provider's SMTP settings

## ⚡ Common Issues & Fixes

### "PERMISSION_DENIED" errors
→ Check Firestore security rules are published

### "apiKey is undefined"
→ Check `.env` file exists and has correct variables

### OTP emails not received
→ Check `server/.env` SMTP settings
→ Try Gmail app-specific password instead

### Firebase console shows no users
→ Check if signup was completed
→ Check browser console for errors

### "Cannot find firebase module"
→ Run `npm install` in root directory
→ Restart dev server

## 🎯 Quick Test Flow

1. Go to http://localhost:5173/signup
2. Signup with test email (e.g., test@example.com)
3. Check email for OTP code
4. Enter OTP on signup page
5. Successfully create account
6. Check Firebase console → Firestore → users collection
7. Verify user document created
8. Login with same credentials

## 📚 Learn More

- [Firebase Next Steps](https://firebase.google.com/docs/guides)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- [Firebase Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
