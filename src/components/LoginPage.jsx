import React, { useState } from 'react';
import './LoginPage.css';

// Language translations
const translations = {
  en: {
    login: 'Log in',
    loginDesc: 'Please log in with your phone number or email',
    forgotPasswordDesc: 'If you forgot your password, please contact customer service',
    phoneNumber: 'phone number',
    emailLogin: 'Email Login',
    phoneLabel: 'Phone number',
    phonePlaceholder: 'Phone number',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Password',
    rememberPassword: 'Remember password',
    loginButton: 'Log in',
    registerButton: 'Register',
    forgotPassword: 'Forgot password',
    customerService: 'Customer Service'
  },
  hi: {
    login: 'लॉग इन',
    loginDesc: 'कृपया अपने फोन नंबर या ईमेल से लॉग इन करें',
    forgotPasswordDesc: 'यदि आप अपना पासवर्ड भूल गए हैं, तो कृपया ग्राहक सेवा से संपर्क करें',
    phoneNumber: 'फोन नंबर',
    emailLogin: 'ईमेल लॉगिन',
    phoneLabel: 'फोन नंबर',
    phonePlaceholder: 'फोन नंबर',
    passwordLabel: 'पासवर्ड',
    passwordPlaceholder: 'पासवर्ड',
    rememberPassword: 'पासवर्ड याद रखें',
    loginButton: 'लॉग इन',
    registerButton: 'पंजीकरण',
    forgotPassword: 'पासवर्ड भूल गए',
    customerService: 'ग्राहक सेवा'
  }
};

// Available languages
const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' }
];

const LoginPage = ({ onNavigateToRegister, onSuccessfulLogin }) => {
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem('selectedLanguage') || 'en'
  );
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [loginMethod, setLoginMethod] = useState('phone'); // 'phone' or 'email'
  const [showPassword, setShowPassword] = useState(false);
  const [rememberPassword, setRememberPassword] = useState(false);
  
  // Get current translations
  const t = translations[currentLanguage];
  
  const [formData, setFormData] = useState({
    phoneNumber: '7888717578',
    email: '',
    password: ''
  });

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

  const handleLogin = () => {
    // Validate form
    if (loginMethod === 'phone' && !formData.phoneNumber) {
      alert('Please enter your phone number');
      return;
    }
    if (loginMethod === 'email' && !formData.email) {
      alert('Please enter your email');
      return;
    }
    if (!formData.password) {
      alert('Please enter your password');
      return;
    }

    // Handle login logic
    console.log('Login attempt:', {
      method: loginMethod,
      data: formData,
      remember: rememberPassword
    });
    alert('Login successful!');
    
    // Navigate to dashboard
    if (onSuccessfulLogin) {
      onSuccessfulLogin();
    }
  };

  const handleRegister = () => {
    if (onNavigateToRegister) {
      onNavigateToRegister();
    } else {
      console.log('Navigate to register page');
    }
  };

  const handleForgotPassword = () => {
    alert('Please contact customer service for password recovery');
  };

  const handleCustomerService = () => {
    alert('Customer service: Contact us at support@goldtrade.com');
  };

  const handleBack = () => {
    if (onNavigateToRegister) {
      onNavigateToRegister();
    }
  };

  return (
    <div className="login-container">
      {/* Header */}
      <div className="login-header">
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
      <div className="login-content">
        <div className="login-title">
          <h1>{t.login}</h1>
          <p>{t.loginDesc}</p>
          <small>{t.forgotPasswordDesc}</small>
        </div>

        <div className="form-section">
          {/* Login Method Tabs */}
          <div className="login-method-tabs">
            <button 
              className={`method-tab ${loginMethod === 'phone' ? 'active' : ''}`}
              onClick={() => setLoginMethod('phone')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              {t.phoneNumber}
            </button>
            
            <button 
              className={`method-tab ${loginMethod === 'email' ? 'active' : ''}`}
              onClick={() => setLoginMethod('email')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              {t.emailLogin}
            </button>
          </div>

          <div className="divider"></div>

          {/* Phone Number Input */}
          {loginMethod === 'phone' && (
            <div className="form-group">
              <label className="input-label">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                {t.phoneLabel}
              </label>
              <div className="phone-input-group">
                <select className="country-code">
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                  <option value="+86">+86</option>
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
          )}

          {/* Email Input */}
          {loginMethod === 'email' && (
            <div className="form-group">
              <label className="input-label">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email"
                className="email-input"
              />
            </div>
          )}

          {/* Password Input */}
          <div className="form-group">
            <label className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F1C40F">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <circle cx="12" cy="16" r="1"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              {t.passwordLabel}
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

          {/* Remember Password */}
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberPassword}
                onChange={(e) => setRememberPassword(e.target.checked)}
                className="checkbox-input"
              />
              <span className="custom-checkbox">
                {rememberPassword && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#F1C40F">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                )}
              </span>
              <span className="checkbox-text">{t.rememberPassword}</span>
            </label>
          </div>

          {/* Login Button */}
          <button className="login-button" onClick={handleLogin}>
            {t.loginButton}
          </button>

          {/* Register Button */}
          <button className="register-link-button" onClick={handleRegister}>
            {t.registerButton}
          </button>
        </div>

        {/* Bottom Links */}
        <div className="bottom-links">
          <button className="bottom-link" onClick={handleForgotPassword}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#F1C40F">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <circle cx="12" cy="16" r="1"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            {t.forgotPassword}
          </button>
          
          <button className="bottom-link" onClick={handleCustomerService}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#F1C40F">
              <circle cx="12" cy="12" r="10"/>
              <path d="M8.5 14.5A2.5 2.5 0 0011 12H9a2 2 0 104 0v1a2 2 0 004 0V9a4 4 0 00-8 0v2.5z"/>
            </svg>
            {t.customerService}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;