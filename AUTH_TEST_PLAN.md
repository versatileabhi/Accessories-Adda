# Quick Verification Test - Auth Flow

## 🎯 Test Plan (5 Minutes)

### Prerequisites
- ✅ Backend running: `npm run dev` (server folder)  
- ✅ Frontend running: `npm run dev` (root folder)
- ✅ Firestore Security Rules deployed
- ✅ Gmail account ready to receive OTPs

---

## Test Case 1: Complete Signup → OTP → Login Flow

### Test 1.1 - Fresh Browser
```
1. Open NEW INCOGNITO/PRIVATE WINDOW
   (Clears all storage & cookies)

2. Navigate to: http://localhost:5173/signup

3. Fill signup form:
   Name: QA Tester
   Email: qatest123@gmail.com
   Password: TestPass123

4. Click "Create Account"
   ✅ Expected: "OTP sent to email"
   ❌ If error: Check browser console (F12)

5. Go to Gmail inbox
   ✅ Expected: OTP email from noreply@accessories-adda-70d5e.firebase...
   ❌ If not received: 
      - Check spam folder
      - Check backend logs
      - Check Firebase email config

6. Copy OTP (6-digit code)

7. Enter OTP in form
   Click "Verify OTP"
   ✅ Expected: Redirected to home page, logged in as "QA Tester"
   ❌ If error: Check console for exact error

8. Check Firestore (Firebase Console)
   - Go to: Firestore Database
   - Collection: users
   - Document: Should see qatest123@gmail.com
   - Fields should include: email, name, isVerified: true
   ✅ Expected: User document exists with isVerified=true
```

### Test 1.2 - Logout & Login
```
1. Click profile/logout button
   ✅ Expected: Redirected to login page

2. Go to: http://localhost:5173/login

3. Enter credentials:
   Email: qatest123@gmail.com
   Password: TestPass123

4. Click "Sign In"
   ✅ Expected: Logs in successfully, redirected to home
   ❌ If error "invalid-credential": Password mismatch
      Double-check password used in signup (step 1.1.3)
```

### Test 1.3 - Verify Wrong Password Fails
```
1. Go to: http://localhost:5173/login

2. Enter credentials:
   Email: qatest123@gmail.com
   Password: WrongPassword123

3. Click "Sign In"
   ✅ Expected: Error message "Invalid email or password"
   ❌ If you somehow login: Firebase rules issue
```

---

## Test Case 2: Password Validation

### Test 2.1 - Too Short Password
```
1. Open: http://localhost:5173/signup

2. Fill form:
   Name: Test
   Email: shortpass@example.com  
   Password: abc

3. Click "Create Account"
   ✅ Expected: Error "Password must be at least 6 characters long"
   ❌ If no error: Validation not working
```

### Test 2.2 - Valid Short Password
```
1. Sign up with:
   Password: 123456  (exactly 6 chars)

✅ Expected: Should work (OTP sent)
```

---

## Test Case 3: Error Scenarios

### Test 3.1 - Missing Fields
```
1. Try signup with empty password field
✅ Expected: Browser validation error before submission

2. Try signup with no email
✅ Expected: Browser validation error before submission
```

### Test 3.2 - OTP Expiry
```
1. Get OTP in signup
✅ Expected: OTP valid for 10 minutes

2. Wait 11 minutes  
3. Enter expired OTP
✅ Expected: Error "OTP expired"
```

### Test 3.3 - Wrong OTP
```
1. Get OTP in signup
2. Enter WRONG 6-digit code
✅ Expected: Error "Invalid OTP"
```

### Test 3.4 - Duplicate Email
```
1. Sign up with: john@example.com
2. Verify OTP successfully
3. Try signing up AGAIN with: john@example.com
✅ Expected: Error "Email already in use"
   (Might occur at signup or OTP verification)
```

---

## 🐛 Debug Checklist - If Test Fails

### For Signup OTP Error
- [ ] Check browser console (F12) for exact error
- [ ] Check server logs (backend terminal)
- [ ] Verify .env has `VITE_API_BASE_URL=http://localhost:5000`
- [ ] Verify backend is running on port 5000
- [ ] Check Gmail SMTP settings in server/.env

### For OTP Not Received
- [ ] Check Gmail spam folder
- [ ] Verify backend `sendEmail` function works
- [ ] Check Firebase Console → Logs for errors
- [ ] Verify email in .env is valid Gmail account

### For Login Failure with "invalid-credential"
- [ ] Verify user exists in Firebase Console → Users
- [ ] Check browser console for exact error
- [ ] Use same email (case-sensitive)
- [ ] Use same password (character-perfect)
- [ ] Try clearing browser storage: F12 → Application → Storage → Clear All

### For Login Failure with Other Error
- [ ] Check server logs
- [ ] Check browser console
- [ ] Verify user marked isVerified in Firestore
- [ ] Check auth context code

---

## ✅ Success Indicators

When all tests pass, you should see:

- ✅ Signup form accepts password 6+ chars
- ✅ OTP email received in Gmail
- ✅ OTP verification successful
- ✅ User auto-logged in after verification
- ✅ User document in Firestore with isVerified: true
- ✅ Can logout and login with same credentials
- ✅ Wrong password fails appropriately
- ✅ Too-short password rejected at signup

---

## 📊 Test Report Template

```
Test Date: March 23, 2026
Environment: Windows, Firebase, Firestore

Test 1.1 (Fresh Signup): [PASS/FAIL]
Test 1.2 (Login After Signup): [PASS/FAIL]  
Test 1.3 (Wrong Password Fails): [PASS/FAIL]
Test 2.1 (Password Validation): [PASS/FAIL]
Test 2.2 (Short Valid Password): [PASS/FAIL]
Test 3.1 (Missing Fields): [PASS/FAIL]
Test 3.2 (OTP Expiry): [PASS/FAIL]
Test 3.3 (Wrong OTP): [PASS/FAIL]
Test 3.4 (Duplicate Email): [PASS/FAIL]

Overall Result: [PASS/FAIL]

Issues Found:
- Issue 1: ...
- Issue 2: ...

Notes:
- ...
```

---

## 🚀 Run Tests Now

1. **Ensure everything is running**:
   ```bash
   # Terminal 1 - Backend
   cd server
   npm run dev
   
   # Terminal 2 - Frontend  
   npm run dev
   ```

2. **Open incognito browser** to test

3. **Follow Test Case 1** above step by step

4. **Report results** with:
   - ✅ Which tests passed
   - ❌ Which tests failed (if any)
   - 🔍 Any error messages from browser console

---

**Status**: 🟢 **READY FOR TESTING** - All code fixes applied, begin test plan above
