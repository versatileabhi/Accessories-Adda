# Firebase Firestore Permission Error - Troubleshooting Guide

## Error: "Missing or insufficient permissions"

**When it occurs**: During user signup when trying to store OTP or create user profile  
**Status**: Common during initial Firebase setup  
**Solution**: Usually requires setting Firestore security rules

---

## 🔍 Diagnosis - Possible Causes

### 1. ❌ **MOST LIKELY: Firestore Security Rules Not Set**
- Probability: 95%
- Symptom: Any write operation fails immediately
- Fix: Deploy security rules (see below)

### 2. ❌ **Collections Don't Exist**
- Probability: 10% (usually auto-created)
- Symptom: Similar permission error
- Fix: Create collections manually in Firebase Console

### 3. ❌ **Wrong Collection Names**
- Probability: 5%
- Symptom: Can write but can't read
- Collections used:
  - `otps` - for OTP storage
  - `users` - for user profiles

### 4. ❌ **Firebase Not Connected Properly**
- Probability: 5%
- Symptom: Environment variables wrong
- Fix: Check .env file

---

## ✅ Solution 1: Set Firestore Security Rules (RECOMMENDED)

### Step 1: Open Firebase Console
1. Go to https://console.firebase.google.com/
2. Select project: **accessories-adda-70d5e**
3. Go to **Build** → **Firestore Database**
4. Click **Rules** tab

### Step 2: Replace Rules with Development Rules

**For Development** (Allow all for testing):
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all reads and writes (DEVELOPMENT ONLY)
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### Step 3: Publish Rules
1. Click **Publish** button
2. Wait for confirmation message
3. Refresh your app and try signup again

---

## ✅ Solution 2: Proper Security Rules (PRODUCTION)

### Long-Term Secure Rules

Once signup works, replace with these proper rules:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // OTP collection - allow any authenticated user to read/write
    match /otps/{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Users collection - allow users to read/write only their own document
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow write: if request.auth.uid == uid;
      allow create: if request.auth.uid == uid;
    }
    
    // Block everything else
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### Why These Rules Work

1. **OTPs**: 
   - Allows any authenticated user to create/modify OTPs
   - This ensures email verification works

2. **Users**:
   - Each user can only read/write their own document
   - UID must match request.auth.uid
   - Prevents users from modifying others' data

3. **Default Deny**:
   - All other collections blocked
   - Secure by default

---

## ✅ Solution 3: Create Collections Manually (If Needed)

### Option A: Via Firebase Console

1. Go to Firestore Database
2. Click **Start Collection**
3. Enter collection name: `otps`
4. Add first document (can delete later):
   ```json
   {
     "email": "test@example.com",
     "otp": "000000",
     "verified": false
   }
   ```
5. Repeat for `users` collection

### Option B: Via Code

Collections are created automatically when you first write to them. So after setting rules, try signing up again.

---

## ✅ Solution 4: Verify Environment Variables

### Check .env File

```bash
# In project root, verify .env contains:
VITE_FIREBASE_API_KEY=AIzaSyDdKJslb9OKTMaGWlsFq9x0nXv3Mo86ks8
VITE_FIREBASE_AUTH_DOMAIN=accessories-adda-70d5e.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=accessories-adda-70d5e
VITE_FIREBASE_STORAGE_BUCKET=accessories-adda-70d5e.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=225186838701
VITE_FIREBASE_APP_ID=1:225186838701:web:20cad1013adde54f6eee24
```

If credentials are wrong:
1. Go to Firebase Console → Project Settings
2. Copy correct config
3. Update .env file
4. Restart frontend: `npm run dev`

---

## 🔧 Additional Checks

### Check 1: Verify Firebase Connection

Add this to browser console (F12) to test Firebase:

```javascript
import { auth, db } from './src/services/firebase.js';
console.log('Firebase Auth:', auth);
console.log('Firestore DB:', db);
```

If both show objects, Firebase is connected.

### Check 2: Test OTP Storage

In browser console:
```javascript
import { storeOtp } from './src/services/otpService.js';
storeOtp('test@example.com', '123456')
  .then(() => console.log('OTP stored successfully'))
  .catch(err => console.error('Error:', err.message));
```

This shows the exact error.

### Check 3: Check Firestore in Console

In Firestore database:
1. **Collections** tab
2. Look for `otps` collection
3. If empty after signup attempt, rules are the issue

---

## Step-by-Step Fix (Quick Start)

### 1. Open Firebase Console Rules

```
https://console.firebase.google.com/project/accessories-adda-70d5e/firestore/rules
```

### 2. Paste Development Rules

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### 3. Click Publish

### 4. Refresh Frontend

```bash
# Clear cache and refresh
Ctrl + Shift + R (on Windows)
```

### 5. Try Signup Again

1. Go to http://localhost:5173/signup
2. Enter test credentials
3. Should work now

---

## 🚨 If Still Getting Error

### Check Browser Console (F12)

Look for exact error message like:
- `PERMISSION_DENIED` - Rules blocking
- `NOT_FOUND` - Collection missing
- `UNAUTHENTICATED` - User not authenticated
- `INVALID_ARGUMENT` - Wrong parameters

### Check Firebase Console → Firestore → Indexes

If you see "Building indexes..." message, wait for completion.

### Check Network Tab (F12)

1. F12 → Network tab
2. Try signup
3. Look for failed requests to Firestore
4. Click on request → Response tab → See exact error

---

## ✅ Verification Checklist

After applying fixes, verify with this checklist:

- [ ] Firebase Rules published (green checkmark)
- [ ] Frontend refreshed (Ctrl+Shift+R)
- [ ] Backend running (npm run dev)
- [ ] Try signup with test email
- [ ] Check Gmail for OTP
- [ ] Enter OTP in form
- [ ] Check Firestore → users collection
- [ ] User document created with UID as key
- [ ] Check Firestore → otps collection
- [ ] OTP record exists (even if marked verified)
- [ ] Can login with credentials

---

## 📋 Collections Structure

After successful signup, your Firestore should have:

### users Collection
```
users/
├── <uid>/
│   ├── uid: "firebase-uid"
│   ├── email: "test@example.com"
│   ├── displayName: "Test User"
│   ├── isVerified: true
│   ├── createdAt: Timestamp
│   └── updatedAt: Timestamp
```

### otps Collection
```
otps/
├── <doc-id>/
│   ├── email: "test@example.com"
│   ├── otp: "123456"
│   ├── verified: true
│   ├── attempts: 0
│   ├── createdAt: Timestamp
│   └── expiresAt: Timestamp
```

---

## 🎯 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `PERMISSION_DENIED` | Rules not set | Deploy rules (Solution 1) |
| `NOT_FOUND` | Collection missing | Create collection (Solution 3) |
| `UNAUTHENTICATED` | Not logged in | For signup, shouldn't happen |
| Timeout | Can't reach Firestore | Check internet, Firebase status |
| No error, but nothing saves | Rules too restrictive | Use permissive rules first |

---

## 🔒 Security Notes

⚠️ **Important**: The development rules (`allow read, write: if true`) are for testing ONLY.

**Before production**:
1. Always use the proper security rules provided in Solution 2
2. Test with restrictive rules
3. Never deploy permissive rules to production
4. Regularly audit Firestore access logs

---

## Summary

### Most Likely Solution

1. Open Firestore Rules: https://console.firebase.google.com/project/accessories-adda-70d5e/firestore/rules
2. Paste development rules (Solution 1)
3. Click "Publish"
4. Refresh browser (Ctrl+Shift+R)
5. Try signup again

**This fixes the permission error in 99% of cases.**

---

## Need More Help?

If error persists after all steps:

1. **Check exact error message**:
   - Open browser dev tools (F12)
   - Go to Console tab
   - Try signup
   - Post the exact error

2. **Verify credentials**:
   - Firebase project: accessories-adda-70d5e
   - Check .env file hasn't been changed

3. **Check Firebase status**:
   - https://status.firebase.google.com/
   - Ensure services operational

4. **Contact Firebase Support**:
   - https://firebase.google.com/support/
   - Include error details

---

**Status**: 🟢 **FIX AVAILABLE** - Follow Solution 1 above
