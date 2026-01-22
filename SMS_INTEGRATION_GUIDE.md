# SMS Integration Guide for Real OTP

This guide shows how to integrate real SMS services for OTP verification.

## Current Status: DEMO MODE
The current implementation is in **DEMO MODE** and will:
- Show an alert with OTP code: `123456`
- Accept any 6-digit code for verification
- Not send actual SMS messages

## To Enable Real SMS Integration:

### Option 1: Twilio (Recommended)
```javascript
// Install: npm install twilio

// Backend API (/api/send-sms.js)
const twilio = require('twilio');
const client = twilio('YOUR_ACCOUNT_SID', 'YOUR_AUTH_TOKEN');

export default async function handler(req, res) {
  const { phoneNumber } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  
  try {
    await client.messages.create({
      body: `Your trading app OTP is: ${otp}`,
      from: '+1234567890', // Your Twilio phone number
      to: phoneNumber
    });
    
    // Store OTP in database/session for verification
    // await storeOTP(phoneNumber, otp);
    
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

### Option 2: Firebase Authentication
```javascript
// Install: npm install firebase

// Frontend integration
import { getAuth, signInWithPhoneNumber, RecaptchaVerifier } from 'firebase/auth';

const auth = getAuth();
const recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
  'size': 'invisible'
});

try {
  const confirmationResult = await signInWithPhoneNumber(
    auth, 
    phoneNumber, 
    recaptchaVerifier
  );
  setConfirmationResult(confirmationResult);
} catch (error) {
  console.error('Error sending SMS:', error);
}

// Verification
const result = await confirmationResult.confirm(otpCode);
```

### Option 3: AWS SNS
```javascript
// Install: npm install @aws-sdk/client-sns

const { SNSClient, PublishCommand } = require('@aws-sdk/client-sns');
const snsClient = new SNSClient({ region: 'us-east-1' });

const sendSMS = async (phoneNumber, message) => {
  const params = {
    Message: message,
    PhoneNumber: phoneNumber,
  };
  
  try {
    await snsClient.send(new PublishCommand(params));
    return { success: true };
  } catch (error) {
    throw error;
  }
};
```

### Option 4: Indian SMS Gateways
```javascript
// MSG91
const axios = require('axios');

const sendOTP = async (phoneNumber, otp) => {
  const response = await axios.post('https://api.msg91.com/api/v5/otp', {
    template_id: 'YOUR_TEMPLATE_ID',
    mobile: phoneNumber,
    authkey: 'YOUR_AUTH_KEY',
    otp: otp
  });
  return response.data;
};

// TextLocal
const sendSMS = async (phoneNumber, message) => {
  const response = await axios.post('https://api.textlocal.in/send/', {
    apikey: 'YOUR_API_KEY',
    numbers: phoneNumber,
    message: message,
    sender: 'TXTLCL'
  });
  return response.data;
};
```

## Steps to Enable Real SMS:

1. **Choose SMS Provider**: Sign up for Twilio, Firebase, AWS, or Indian SMS gateway
2. **Get API Credentials**: Obtain API keys/tokens from your chosen provider
3. **Create Backend API**: Set up server endpoints for sending/verifying OTP
4. **Update Frontend**: Replace demo code with actual API calls
5. **Add Environment Variables**: Store API keys securely
6. **Test with Real Numbers**: Test the flow with actual phone numbers

## Quick Setup for Testing:

1. **For immediate testing**, use the demo OTP: `123456`
2. **The app will show an alert** with this code when you click "Send"
3. **Enter 123456** in the verification field to test the complete flow

## Security Considerations:

- Store OTP with expiration time (5-10 minutes)
- Rate limit OTP requests (max 3 per number per hour)
- Use HTTPS for all API calls
- Validate phone number format
- Log failed attempts for security monitoring