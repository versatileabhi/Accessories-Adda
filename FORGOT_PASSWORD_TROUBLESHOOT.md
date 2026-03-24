# Password Reset Email Not Sending - Troubleshooting

## ✅ Issues Fixed

1. **Auto-redirect removed** - No longer redirects to login automatically
2. **Better error messages** - Errors are now displayed clearly
3. **Better success message** - Shows which email to check
4. **Console logging added** - Can now debug the issue

---

## 🔍 Diagnostic Steps - Do These First

### Step 1: Check Browser Console (F12)
1. Open browser DevTools: **F12**
2. Go to **Console** tab
3. Go to: http://localhost:5173/forgot-password
4. Enter test email: **test@example.com**
5. Click "Send Reset Link"
6. **Watch the console** for error messages

**Look for these messages:**
- ✅ GREEN: "📧 Sending password reset email..."
- ✅ GREEN: "✅ Success: {message}"
- ❌ RED: "❌ Error: {error code and message}"

**Share the exact error message from console.**

---

### Step 2: Check Backend is Running
1. Look at server terminal window
2. Should show: `Server running on port 5000`
3. If not running:
```bash
cd server
npm run dev
```

---

### Step 3: Check Firebase Project Configuration
1. Go to: https://console.firebase.google.com/project/accessories-adda-70d5e
2. Go to: **Build** → **Authentication** 
3. Click **Settings** tab (gear icon)
4. Under **Authorized domains**, should see: `localhost:5173`
5. **Click "Add domain"** if `localhost` is not listed

---

## 🐛 Common Issues & Fixes

### Issue 1: Error - "auth/operation-not-allowed"
**Cause**: Password reset is not enabled in Firebase

**Fix**:
1. Go to: https://console.firebase.google.com/project/accessories-adda-70d5e/authentication/providers
2. Look for **Email/Password** provider
3. Make sure **Password reset** is enabled (toggle should be ON)
4. If not, enable it and save

### Issue 2: Error - "auth/user-not-found"
**Cause**: Email doesn't have an account

**Fix**:
1. Make sure you signed up with that email first
2. Verify the account in Firebase Authentication → Users
3. Try with a different email that you know has an account

### Issue 3: Error - "auth/invalid-email"
**Cause**: Email format is invalid

**Fix**:
1. Use valid email format: `name@example.com`
2. No spaces or special characters

### Issue 4: No error, but page redirects to login
**This was a bug that's now fixed!**
- ✅ Fixed: Removed auto-redirect
- ✅ Fixed: Added manual "Back to Login" button
- Now page stays on success message

### Issue 5: Email not received
**Possible Causes:**
- Firebase project not configured for email sending
- Email going to spam
- Using wrong Firebase project

**Fix:**
1. Check spam/junk folder
2. Verify Firebase project ID in .env matches console
3. Check if you're signed up with that email in Firebase

---

## 🧪 Complete Test Steps

### Test 1: Send Reset Email (With Debugging)
```
1. Open browser (F12)
2. Go to Console tab
3. Navigate to: http://localhost:5173/forgot-password
4. Enter email: testuser@gmail.com (use your real email!)
5. Click "Send Reset Link"
6. Watch the Console for messages:
   - Should see: "📧 Sending password reset email..."
   - Then: "✅ Success: Password reset email sent..."
   - OR: "❌ Error: [error details]"
```

### Test 2: Check Email (After Successful Send)
```
If console shows SUCCESS:
1. Check your actual email inbox
2. Look for email from: noreply@accessories-adda-70d5e.firebaseapp.com
3. Subject should be: "Reset your password for Accessories Adda"
4. If not in inbox, check spam/junk folder
```

### Test 3: If No Email Received
```
1. Note the exact error from browser console (Step 1)
2. Share that error
3. Check Firebase Console configuration (Step 3 above)
```

---

## 🔧 Advanced Debugging

### Check Firebase Configuration
Add this to browser console to verify Firebase setup:

```javascript
// Paste in browser console (F12)
import { auth } from './src/services/firebase.js';
console.log('Firebase Auth:', auth);
console.log('Firebase Project:', auth.app.options);
```

### Enable More Logging
Edit `src/services/passwordResetService.js` and add:

```javascript
console.log('📧 Firebase Auth Object:', auth);
console.log('📧 Sending to:', email);
console.log('📧 Auth configured:', !!auth);
```

---

## ✅ What Should Happen (Happy Path)

```
User clicks "Forgot?"
    ↓
User enters email
    ↓
User clicks "Send Reset Link"
    ↓
Console shows: "✅ Success: Password reset email sent."
    ↓
Page shows success message with email address
    ↓
User checks email inbox
    ↓
Email from Firebase appears with reset link
    ↓
User clicks link in email
    ↓
Firebase password reset page opens
    ↓
User enters new password
    ↓
Password is updated ✅
    ↓
User returns to login with new password ✅
```

---

## 🚀 Next Steps

1. **Open Browser Console** (F12)
2. **Try the forgot password form**
3. **Share the error message** you see in console
4. **I'll provide the exact fix** based on the error

---

## Quick Reference - Error Codes

| Error Code | Meaning | Fix |
|-----------|---------|-----|
| `auth/operation-not-allowed` | Feature disabled | Enable in Firebase Console |
| `auth/user-not-found` | No account with email | Sign up first |
| `auth/invalid-email` | Bad email format | Use valid email |
| `auth/too-many-requests` | Rate limited | Wait 5 minutes, try again |
| Network error | Can't reach Firebase | Check internet connection |
| (no error, silent fail) | Check console for logs | Look at Step 1 above |

---

**Status**: 🟡 **NEEDS DIAGNOSIS** - Follow diagnostic steps above and share the exact error from browser console (F12)
