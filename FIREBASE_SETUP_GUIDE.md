# 🔥 Firebase SMS OTP Integration Setup Guide

## Step 1: Firebase Project Setup

### 1.1 Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `trading-app-otp` (or your choice)
4. Accept terms and continue
5. Choose whether to enable Google Analytics (optional)
6. Click "Create project"

### 1.2 Enable Authentication
1. In Firebase Console, go to **Authentication** from left sidebar
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click **"Phone"** from the list
5. **Enable** the Phone provider
6. Click **"Save"**

## Step 2: Get Firebase Configuration

### 2.1 Register Web App
1. In Firebase Console, click the **"Web"** icon (</>) 
2. Enter app nickname: `trading-web-app`
3. **Do NOT check** "Set up Firebase Hosting"
4. Click **"Register app"**

### 2.2 Copy Configuration
Copy the config object and replace in `src/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id", 
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxx"
};
```

## Step 3: Domain Authorization

### 3.1 Add Localhost (Development)
1. In Firebase Console → **Authentication** → **Settings** tab
2. Scroll down to **"Authorized domains"**
3. `localhost` should already be there
4. If not, click **"Add domain"** and add: `localhost`

### 3.2 Add Production Domain (Later)
When you deploy your app, add your production domain here.

## Step 4: Test Numbers (Optional - For Testing)

### 4.1 Add Test Phone Numbers
1. In Firebase Console → **Authentication** → **Settings** tab  
2. Scroll down to **"Phone numbers for testing"**
3. Click **"Add phone number"**
4. Add: Phone: `+91 98765 43210`, Code: `123456`
5. This allows testing without real SMS charges

## Step 5: Environment Variables (Recommended)

### 5.1 Create `.env` file in project root:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 5.2 Update `src/firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

### 5.3 Add `.env` to `.gitignore`:
```
.env
.env.local
.env.production
```

## Step 6: Testing

### 6.1 Test with Real Number
1. Enter your real phone number with country code
2. Click "Send" - you should receive real SMS
3. Enter the received OTP
4. Click "Verify"

### 6.2 Test with Test Number (if configured)
1. Enter: `+91 98765 43210` (or your test number)
2. Click "Send" 
3. Enter: `123456` (or your test code)
4. Click "Verify"

## Step 7: Troubleshooting

### Common Issues:

**1. "auth/invalid-phone-number"**
- Ensure phone number includes country code (+91, +1, etc.)
- Format: `+919876543210` (no spaces or dashes)

**2. "auth/quota-exceeded"** 
- You've exceeded free SMS quota
- Check Firebase Console → Usage tab
- Upgrade to paid plan if needed

**3. "auth/too-many-requests"**
- Too many attempts from same number
- Wait 24 hours or use different number

**4. reCAPTCHA issues**
- Check browser console for errors
- Ensure domain is authorized
- Try incognito/private mode

**5. "Firebase: Error (auth/network-request-failed)"**
- Check internet connection
- Verify Firebase config is correct

## Step 8: Production Deployment

### 8.1 Upgrade Firebase Plan
- Free plan: 10 verifications/day
- Blaze (Pay-as-go): $0.01-0.06 per verification

### 8.2 Add Production Domain
- Add your production domain to authorized domains
- Update CORS settings if needed

### 8.3 Monitor Usage
- Check Firebase Console → Usage
- Set up billing alerts
- Monitor authentication logs

## 🎉 Integration Complete!

Your trading app now has **REAL SMS OTP** powered by Firebase! 

### What's Working:
✅ Real SMS delivery to any phone number globally
✅ Automatic country code handling  
✅ Professional error handling
✅ Security with reCAPTCHA
✅ Rate limiting and abuse prevention

### Next Steps:
- Test with different phone numbers
- Set up production environment
- Add user management features
- Implement trading dashboard

Need help? Check the browser console for detailed error messages.