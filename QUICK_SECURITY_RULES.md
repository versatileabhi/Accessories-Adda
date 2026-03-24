# Quick Fix: Deploy Firestore Security Rules NOW

## 🚀 Two-Minute Fix

### Step 1: Go to Firebase Rules
Visit: https://console.firebase.google.com/project/accessories-adda-70d5e/firestore/rules

### Step 2: Replace Current Rules with This

Copy and paste exactly:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all for development testing
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### Step 3: Click "Publish" Button

Green button at bottom right of editor.

### Step 4: Back in Your App

- Hard refresh browser: **Ctrl + Shift + R**
- Go to http://localhost:5173/signup
- Try signup again

**That's it!** Signup should work now.

---

## After Signup Works

Replace the above rules with this SECURE version:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // OTP collection
    match /otps/{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Users collection - only own documents
    match /users/{uid} {
      allow read, write, create: if request.auth.uid == uid;
    }
  }
}
```

Then "Publish" again.

---

## Why This Works

✅ Development rules = tests signup flow without permission errors  
✅ Secure rules = protects user data in production

**DO NOT use development rules in production.**

---

## Still Not Working?

1. Clear cookies: Settings → Privacy → Clear browsing data → All time
2. Hard refresh: Ctrl + Shift + R
3. Check browser console (F12) for exact error
4. Verify .env has Firebase credentials
5. Restart `npm run dev`

---

**Most common fix: Just deploy the development rules above. That's usually the fix.**
