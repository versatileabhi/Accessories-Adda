# OTP Sending Stopped - Quick Diagnosis

## 🔍 First Step: Check Browser Console

1. **Open browser dev tools**: F12
2. **Go to Console tab**
3. **Go to signup page**: http://localhost:5173/signup
4. **Try signing up** with test credentials
5. **Look for error messages** in red text

---

## Most Likely Issues (In Order)

### 1. Firestore Permission Error
**Error Message**: `PERMISSION_DENIED` or `Missing or insufficient permissions`

**Cause**: Firestore rules not allowing writes to 'otps' collection

**Fix**: Check [QUICK_SECURITY_RULES.md](QUICK_SECURITY_RULES.md)
- Deploy rules to Firestore Console
- Go to: https://console.firebase.google.com/project/accessories-adda-70d5e/firestore/rules
- Use development rules (allow all)

### 2. Backend Not Running
**Error Message**: `Failed to send OTP via email` or network error

**Cause**: Backend server not running on port 5000

**Fix**:
```bash
# In server folder
npm run dev
# Should show: Server running on port 5000
```

### 3. Backend API Not Found
**Error Message**: `POST http://localhost:5000/api/auth/send-otp 404`

**Cause**: Endpoint doesn't exist or route not working

**Fix**: Check backend server/routes/authRoutes.js has `/send-otp` route

### 4. Environment Variable Missing
**Error Message**: `VITE_API_BASE_URL is undefined` (in console)

**Cause**: .env file missing VITE_API_BASE_URL

**Fix**: Verify .env has:
```
VITE_API_BASE_URL=http://localhost:5000
```

### 5. Email Configuration Issue
**Error Message**: `Failed to send email` or Gmail error

**Cause**: Gmail SMTP not configured properly in backend

**Fix**: Check server/.env has Gmail credentials:
```
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=your-app-password
```

---

## What to Report

**Please provide**:
1. Exact error message from browser console (red text)
2. Backend output (should say "Server running on port 5000")
3. Were you able to signup before I made fixes?
4. Can you see the error in Firefox or Chrome?

---

## Quick Verification Checklist

- [ ] Backend running (`npm run dev` in server folder)
- [ ] Frontend running (`npm run dev` in root)  
- [ ] .env exists with VITE_API_BASE_URL=http://localhost:5000
- [ ] Firestore rules published (development rules)
- [ ] Browser console open (F12)
- [ ] Trying signup with 6+ char password

---

**Next**: Run through this checklist and share the error from browser console (F12)
