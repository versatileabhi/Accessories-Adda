# Quick Fix: auth/invalid-credential Error

## The Problem
✅ Signup & OTP work  
❌ Login fails with "invalid-credential"

## The Most Likely Cause
Password wasn't stored properly during signup, so Firebase Auth user was created with wrong/random password.

---

## 🚀 Quick Fix (5 Minutes)

### Step 1: Verify Firebase Auth User Exists
1. Open https://console.firebase.google.com/project/accessories-adda-70d5e/authentication
2. Click **Users** tab
3. Can you see your test email? 
   - **YES** → Go to Step 2
   - **NO** → User creation failed during signup (see Step 3)

### Step 2: Test Login with Exact Credentials
Use the SAME password you entered during signup:

```
Email: testuser@example.com  (exact from signup)
Password: yourpassword        (exact from signup, must be 6+ chars)
```

Still failing? → Go to Step 3

### Step 3: Check signup/OTP Process

Open browser console (F12):

1. **Sign up** with test credentials
2. **Watch the console** for this message:
   ```
   ✅ Firebase Auth user created: <uid>
   ```

**If you see this message**:
- ✅ Auth user was created successfully
- Error is password mismatch
- Sign up again, remember your exact password
- Login with that password

**If you DON'T see this message**:
- ❌ Auth user creation failed
- Check for error in console
- See troubleshooting guide below

---

## 🔧 Common Fixes

### Fix A: Password Too Short
- Firebase requires passwords to be 6+ characters
- Try password: `TestPass123`

### Fix B: Wrong Password on Login
- Use the EXACT password from signup
- Check for typos, spaces, caps

### Fix C: Session Storage Lost
- Browser was refreshed/closed during signup
- Start fresh: sign up again without closing browser

### Fix D: Firebase Rules Blocking Signup
- Firestore Security Rules may not be deployed
- Check: [QUICK_SECURITY_RULES.md](QUICK_SECURITY_RULES.md)

---

## ✅ Verify Fix Worked

After making changes:

1. Go to `http://localhost:5173/signup`
2. Enter test credentials
3. Verify OTP
4. Go to `http://localhost:5173/login`
5. Enter same email and password
6. Should login successfully

---

## 📚 Full Troubleshooting
See [LOGIN_ERROR_FIX.md](LOGIN_ERROR_FIX.md) for complete diagnosis

---

**Next Step**: Follow the 5-minute quick fix above, then let me know what you find in Firebase console!
