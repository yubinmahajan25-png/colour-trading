# 🔍 OTP Troubleshooting Checklist

## Current Status
- ✅ Firebase SDK installed
- ✅ Firebase config integrated
- ✅ Development server running on http://localhost:5175

## 🔧 Debug Steps

### 1. Check Firebase Console Setup
Go to [Firebase Console - colour-83261](https://console.firebase.google.com/project/colour-83261)

**Required Steps:**
- [ ] **Authentication → Sign-in method → Phone** must be **ENABLED** 
- [ ] **Authentication → Settings → Authorized domains** should include `localhost`

### 2. Check Browser Console (F12)
Open http://localhost:5175 and check console for:

**Expected Messages:**
```
🔥 Firebase Auth initialized: [object]
📱 Project ID: colour-83261
🔐 Creating reCAPTCHA verifier...
✅ reCAPTCHA rendered with widget ID: [number]
```

**Error Messages to Look For:**
- `auth/operation-not-allowed` = Phone auth not enabled
- `auth/invalid-phone-number` = Wrong phone format
- `auth/captcha-check-failed` = reCAPTCHA issue

### 3. Test Phone Number Formats
Try these formats:
- ✅ `+919876543210` (with +91)
- ✅ `+1234567890` (US format)
- ❌ `9876543210` (missing country code)

### 4. Firebase Status Indicator
On the registration page, you should see:
```
🔥 Firebase: Connected | 📱 Project: colour-83261 | 🔐 reCAPTCHA: Ready
```

If reCAPTCHA shows "Loading..." for more than 30 seconds, there's an issue.

## 🚨 Common Issues & Fixes

### Issue 1: "Phone authentication is not enabled"
**Fix:** Enable it in Firebase Console:
1. Go to Authentication → Sign-in method
2. Click "Phone" 
3. Toggle it ON
4. Save

### Issue 2: "Security verification failed"
**Fix:** 
1. Refresh the page (F5)
2. Clear browser cache
3. Try incognito mode

### Issue 3: "Invalid phone number"
**Fix:** Use international format: `+[country code][number]`
- India: `+919876543210`
- US: `+11234567890`

### Issue 4: "Network request failed"
**Fix:**
1. Check internet connection
2. Try different network/WiFi
3. Disable VPN if using one

### Issue 5: "Too many requests"
**Fix:**
1. Wait 10-15 minutes
2. Try with different phone number
3. Use test phone numbers in Firebase Console

## 🧪 Testing Mode

If you want to test without real SMS charges:

1. **Firebase Console → Authentication → Settings**
2. **Scroll to "Phone numbers for testing"**
3. **Add test number:**
   - Phone: `+91 98765 43210`
   - Code: `123456`
4. **Use this number in the app** - no real SMS sent!

## 📞 Quick Test

1. Go to http://localhost:5175
2. Check Firebase status shows all green
3. Enter: `+919876543210` (or your number)
4. Click "Send OTP"
5. Check browser console for detailed logs
6. If error appears, copy the exact error message

## 🆘 If Still Not Working

Send me:
1. Screenshot of Firebase Console → Authentication → Sign-in method
2. Browser console error messages (F12 → Console tab)
3. The exact phone number format you're testing with

The debugging is now much more detailed - it will show you exactly what's happening!