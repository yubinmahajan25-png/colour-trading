import React, { useState } from 'react'
import RegisterPage from './components/RegisterPage'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('login'); // Start with login page
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navigateToRegister = () => {
    setCurrentPage('register');
  };

  const navigateToLogin = () => {
    setCurrentPage('login');
  };

  const handleSuccessfulAuth = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  return (
    <div className="App">
      {currentPage === 'dashboard' ? (
        <Dashboard onLogout={handleLogout} />
      ) : currentPage === 'login' ? (
        <LoginPage 
          onNavigateToRegister={navigateToRegister}
          onSuccessfulLogin={handleSuccessfulAuth}
        />
      ) : (
        <RegisterPage 
          onNavigateToLogin={navigateToLogin}
          onSuccessfulRegister={handleSuccessfulAuth}
        />
      )}
    </div>
  )
}

export default App
