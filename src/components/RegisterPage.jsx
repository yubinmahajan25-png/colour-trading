import React, { useState } from 'react';
import './RegisterPage.css';
import PrivacyModal from './PrivacyModal';

// Language translations
const translations = {
  en: {
    register: 'Register',
    registerDesc: 'Please register by phone number or email',
    registerPhone: 'Register your phone',
    phoneNumber: 'Phone number',
    phonePlaceholder: 'Please enter the phone number',
    verificationCode: 'Verification Code',
    verificationPlaceholder: 'Please enter the confirmation code',
    setPassword: 'Set password',
    passwordPlaceholder: 'Set password',
    confirmPassword: 'Confirm password',
    confirmPasswordPlaceholder: 'Confirm password',
    inviteCode: 'Invite code',
    agreeTerms: 'I have read and agree',
    privacyAgreement: '[Privacy Agreement]',
    registerButton: 'Register',
    loginLink: 'I have an account',
    loginText: 'Login',
    send: 'Send',
    verify: 'Verify',
    sending: 'Sending...',
    verifying: 'Verifying...',
    verified: '✓ Verified'
  },
  hi: {
    register: 'पंजीकरण',
    registerDesc: 'कृपया फोन नंबर या ईमेल से पंजीकरण करें',
    registerPhone: 'अपना फोन पंजीकृत करें',
    phoneNumber: 'फोन नंबर',
    phonePlaceholder: 'कृपया फोन नंबर दर्ज करें',
    verificationCode: 'सत्यापन कोड',
    verificationPlaceholder: 'कृपया पुष्टिकरण कोड दर्ज करें',
    setPassword: 'पासवर्ड सेट करें',
    passwordPlaceholder: 'पासवर्ड सेट करें',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    confirmPasswordPlaceholder: 'पासवर्ड की पुष्टि करें',
    inviteCode: 'आमंत्रण कोड',
    agreeTerms: 'मैंने पढ़ा है और सहमत हूं',
    privacyAgreement: '[गोपनीयता समझौता]',
    registerButton: 'पंजीकरण',
    loginLink: 'मेरा एक खाता है',
    loginText: 'लॉगिन',
    send: 'भेजें',
    verify: 'सत्यापित करें',
    sending: 'भेज रहे हैं...',
    verifying: 'सत्यापित कर रहे हैं...',
    verified: '✓ सत्यापित'
  }
};

// Available languages
const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' }
];

const RegisterPage = ({ onNavigateToLogin, onSuccessfulRegister }) => {
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem('selectedLanguage') || 'en'
  );
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  
  // Get current translations
  const t = translations[currentLanguage];
  
  const [formData, setFormData] = useState({
    phoneNumber: '',
    verificationCode: '',
    password: '',
    confirmPassword: '',
    inviteCode: '762554653333'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  
  // OTP verification states
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);
  
  // Demo verification constants
  const DEMO_OTP = '123456';

  // Timer effect for OTP countdown
  React.useEffect(() => {
    let interval = null;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer(timer => timer - 1);
      }, 1000);
    } else if (otpTimer === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  // Close language dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (showLanguageDropdown && !event.target.closest('.language-selector')) {
        setShowLanguageDropdown(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showLanguageDropdown]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    setShowLanguageDropdown(false);
    localStorage.setItem('selectedLanguage', langCode);
    console.log('Language changed to:', langCode);
  };

  const handleSendVerification = async () => {
    console.log('🚀 Starting demo OTP send process...');
    
    // Validate phone number first
    if (!formData.phoneNumber || formData.phoneNumber.length < 10) {
      setOtpError('Please enter a valid phone number (minimum 10 digits)');
      return;
    }

    setSendingOtp(true);
    setOtpError('');
    
    try {
      // Format phone number for display
      let phoneNumber = formData.phoneNumber.trim();
      phoneNumber = phoneNumber.replace(/[\s\-()]/g, '');
      
      if (!phoneNumber.startsWith('+')) {
        phoneNumber = '+91' + phoneNumber; // Default to India (+91)
      }
      
      console.log('📞 Demo verification for phone number:', phoneNumber);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setOtpSent(true);
      setOtpTimer(60);
      setOtpError('');
      
      console.log('🎯 Demo OTP sent:', DEMO_OTP);
      
    } catch (error) {
      console.error('❌ Error in demo verification:', error);
      setOtpError('Failed to send demo verification. Please try again.');
    } finally {
      setSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!formData.verificationCode || formData.verificationCode.length !== 6) {
      setOtpError('Please enter a valid 6-digit OTP');
      return;
    }

    setIsVerifying(true);
    setOtpError('');
    
    try {
      console.log('🎮 Verifying demo OTP');
      
      // Simulate verification delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Accept the demo code
      if (formData.verificationCode === DEMO_OTP) {
        setOtpVerified(true);
        setOtpError('');
        console.log('✅ Demo OTP verified successfully');
      } else {
        setOtpError(`Invalid OTP. Please use the demo code: ${DEMO_OTP}`);
      }
      
    } catch (error) {
      console.error('❌ Error verifying demo OTP:', error);
      setOtpError('Verification failed. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleRegister = () => {
    // Validate all fields including OTP verification
    if (!otpVerified) {
      setOtpError('Please verify your phone number first');
      return;
    }
    
    if (!formData.password || formData.password.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    if (!agreeToTerms) {
      alert('Please accept the terms and conditions');
      return;
    }
    
    // Handle registration
    console.log('Registering user...', {
      ...formData,
      otpVerified: otpVerified
    });
    alert('Registration successful!');
    
    // Navigate to dashboard
    if (onSuccessfulRegister) {
      onSuccessfulRegister();
    }
  };

  const handleLogin = () => {
    if (onNavigateToLogin) {
      onNavigateToLogin();
    } else {
      console.log('Navigate to login...');
    }
  };

  const handleBack = () => {
    if (onNavigateToLogin) {
      onNavigateToLogin();
    }
  };

  return (
    <div className="register-container">
      {/* Header */}
      <div className="register-header">
        <div className="header-left">
          <button className="back-button" onClick={handleBack}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="header-center">
          <div className="logo">
            <span className="logo-number">GT</span>
            <span className="logo-text">GOLD TRADE</span>
          </div>
        </div>
        
        <div className="header-right">
          <div className="language-selector">
            <button 
              className="language-button"
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            >
              <span className="flag">{languages.find(lang => lang.code === currentLanguage)?.flag}</span>
              <span>{currentLanguage.toUpperCase()}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </button>
            
            {showLanguageDropdown && (
              <div className="language-dropdown">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className={`language-option ${currentLanguage === lang.code ? 'active' : ''}`}
                    onClick={() => handleLanguageChange(lang.code)}
                  >
                    <span className="flag">{lang.flag}</span>
                    <span className="name">{lang.name}</span>
                    <span className="code">{lang.code.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="register-content">
        <div className="register-title">
          <h1>{t.register}</h1>
          <p>{t.registerDesc}</p>
        </div>

        <div className="form-section">
          <div className="section-header">
            <div className="section-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#F1C40F">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
              </svg>
            </div>
            <h3>{t.registerPhone}</h3>
          </div>
          
          <div className="divider"></div>
          
          <div className="form-group">
            <label className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              {t.phoneNumber}
            </label>
            <div className="phone-input-group">
              <select className="country-code">
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
              </select>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder={t.phonePlaceholder}
                className="phone-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              {t.verificationCode}
            </label>
            <div className="verification-input-group">
              <input
                type="text"
                name="verificationCode"
                value={formData.verificationCode}
                onChange={handleInputChange}
                placeholder={t.verificationPlaceholder}
                className={`verification-input ${otpVerified ? 'verified' : ''} ${otpError ? 'error' : ''}`}
                maxLength="6"
                disabled={!otpSent || otpVerified}
              />
              {!otpVerified && (
                <button 
                  className="send-button" 
                  onClick={otpSent ? handleVerifyOtp : handleSendVerification}
                  disabled={sendingOtp || isVerifying || otpTimer > 0}
                >
                  {sendingOtp ? t.sending : 
                   isVerifying ? t.verifying : 
                   otpSent ? t.verify : t.send}
                  {otpTimer > 0 && ` (${otpTimer}s)`}
                </button>
              )}
              {otpVerified && (
                <div className="verified-badge">
                  {t.verified}
                </div>
              )}
            </div>
            {otpError && <div className="error-message">{otpError}</div>}
          </div>

          <div className="form-group">
            <label className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <circle cx="12" cy="16" r="1"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              {t.setPassword}
            </label>
            <div className="password-input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder={t.passwordPlaceholder}
                className="password-input"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#ccc">
                  <path d={showPassword ? "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" : "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}/>
                  <circle cx="12" cy="12" r="3"/>
                  {showPassword && <line x1="1" y1="1" x2="23" y2="23"/>}
                </svg>
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <circle cx="12" cy="16" r="1"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              {t.confirmPassword}
            </label>
            <div className="password-input-group">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder={t.confirmPasswordPlaceholder}
                className="password-input"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#ccc">
                  <path d={showConfirmPassword ? "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" : "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}/>
                  <circle cx="12" cy="12" r="3"/>
                  {showConfirmPassword && <line x1="1" y1="1" x2="23" y2="23"/>}
                </svg>
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
              {t.inviteCode}
            </label>
            <input
              type="text"
              name="inviteCode"
              value={formData.inviteCode}
              onChange={handleInputChange}
              className="invite-input"
              readOnly
            />
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="checkbox-input"
              />
              <span className="custom-checkbox">
                {agreeToTerms && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#F1C40F">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                )}
              </span>
              <span className="checkbox-text">
                {t.agreeTerms}{' '}
                <button 
                  type="button" 
                  className="privacy-link"
                  onClick={() => setShowPrivacyModal(true)}
                >
                  {t.privacyAgreement}
                </button>
              </span>
            </label>
          </div>

          <button 
            className="register-button"
            onClick={handleRegister}
            disabled={!agreeToTerms}
          >
            {t.registerButton}
          </button>

          <button className="login-link" onClick={handleLogin}>
            {t.loginLink} <span className="login-text">{t.loginText}</span>
          </button>
        </div>
      </div>
      
      <PrivacyModal 
        isOpen={showPrivacyModal} 
        onClose={() => setShowPrivacyModal(false)} 
      />
    </div>
  );
};

export default RegisterPage;
