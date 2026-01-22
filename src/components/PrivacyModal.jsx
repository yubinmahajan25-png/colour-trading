import React from 'react';
import './PrivacyModal.css';

const PrivacyModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="privacy-modal-overlay" onClick={onClose}>
      <div className="privacy-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="privacy-modal-header">
          <button className="back-button-modal" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h2>Risk Disclosure Agreement</h2>
          <div></div>
        </div>
        
        <div className="privacy-modal-body">
          <div className="user-agreement-section">
            <h3>User Agreement</h3>
            
            <div className="agreement-content">
              <div className="agreement-item">
                <span className="item-number">1.</span>
                <div className="item-text">
                  <strong>To avoid betting disputes, members must read the company's 
                  rules carefully before the game.</strong> Once the player "I agree" By entering 
                  this company to bet, you will be considered to be in agreement with 
                  the company's User Agreement.
                </div>
              </div>

              <div className="agreement-item">
                <span className="item-number">2.</span>
                <div className="item-text">
                  It is the member's responsibility to ensure the confidentiality of 
                  their account and login information. Any online bets placed using 
                  your account number and member password will be considered 
                  valid. Please change your password from time to time. The company 
                  is not responsible for any compensation for bets made with a stolen 
                  account and password.
                </div>
              </div>

              <div className="agreement-item">
                <span className="item-number">3.</span>
                <div className="item-text">
                  The company reserves the right to change this agreement or the 
                  game rules or confidentiality rules from time to time. The modified 
                  terms will take effect on the date specified after the change occurs, 
                  and the right to make final decisions on all disputes is reserved by 
                  the company.
                </div>
              </div>

              <div className="agreement-item">
                <span className="item-number">4.</span>
                <div className="item-text">
                  Users must be of legal age according to the laws of the country of 
                  registration to use an online casino or application. Online bets that 
                  have not been successfully submitted will be considered void.
                </div>
              </div>

              <div className="agreement-item">
                <span className="item-number">5.</span>
                <div className="item-text">
                  When a player is automatically or forcibly disconnected from the 
                  game before the game result is announced, it will not affect the game 
                  result.
                </div>
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button className="accept-button" onClick={onClose}>
              I Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyModal;