import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ onLogout }) => {
  const [activeCategory, setActiveCategory] = useState('lottery');

  const handleGameClick = (gameName) => {
    alert(`${gameName} - Coming Soon!`);
  };

  const lotteryGames = [
    {
      name: 'WIN GO',
      image: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=400',
      brand: 'TC GAMES'
    },
    {
      name: 'K3',
      image: 'https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=400',
      brand: 'TC GAMES'
    },
    {
      name: '5D',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400',
      brand: 'TC GAMES'
    }
  ];

  const slotGames = [
    {
      name: 'Money Coming',
      image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c61a?w=400',
      brand: 'JILI',
      rtp: '96.00%'
    },
    {
      name: 'Fortune Gems',
      image: 'https://images.unsplash.com/photo-1541278107931-e006523892df?w=400',
      brand: 'PG',
      rtp: '96.68%'
    },
    {
      name: 'Sugar Rush',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400',
      brand: 'Pragmatic',
      rtp: '96.50%'
    },
    {
      name: 'Gates of Olympus',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      brand: 'Pragmatic',
      rtp: '96.50%'
    },
    {
      name: 'Sweet Bonanza',
      image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400',
      brand: 'Pragmatic',
      rtp: '96.51%'
    },
    {
      name: 'Wild West Gold',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      brand: 'Pragmatic',
      rtp: '96.51%'
    }
  ];

  const casinoGames = [
    {
      name: 'Monopoly Live',
      image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400'
    },
    {
      name: 'Super Sic Bo',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
    },
    {
      name: 'Lightning Roulette',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400'
    },
    {
      name: 'Dream Catcher',
      image: 'https://images.unsplash.com/photo-1541278107931-e006523892df?w=400'
    },
    {
      name: 'Crazy Time',
      image: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=400'
    },
    {
      name: 'Mega Sic Bo',
      image: 'https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=400'
    }
  ];

  const fishingGames = [
    {
      name: 'Bombing Fishing',
      image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400'
    },
    {
      name: 'Dinosaur Tycoon',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    },
    {
      name: 'Happy Fishing',
      image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c61a?w=400'
    },
    {
      name: 'Phoenix Realm',
      image: 'https://images.unsplash.com/photo-1541278107931-e006523892df?w=400'
    },
    {
      name: 'Ocean King',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400'
    },
    {
      name: 'Fish Hunter',
      image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400'
    }
  ];

  const recentWinners = [
    { name: 'Sarah', game: 'WIN GO', amount: '₹15,000' },
    { name: 'Mike', game: 'Money Coming', amount: '₹8,500' },
    { name: 'Priya', game: 'K3', amount: '₹12,300' },
    { name: 'Alex', game: 'Monopoly Live', amount: '₹25,000' },
    { name: 'Rita', game: 'Sweet Bonanza', amount: '₹7,800' }
  ];

  const topEarners = [
    { name: 'VIP_Master', rank: 'Diamond', amount: '₹125,000' },
    { name: 'Lucky_Star', rank: 'Platinum', amount: '₹98,500' },
    { name: 'King_Winner', rank: 'Gold', amount: '₹76,200' },
    { name: 'Fortune_Hunt', rank: 'Silver', amount: '₹54,800' },
    { name: 'Cash_Flow', rank: 'Bronze', amount: '₹42,100' }
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-text">91Club</div>
          </div>
          <div className="header-actions">
            <button className="header-btn">🎁</button>
            <button className="header-btn">🔔</button>
            <button className="header-btn" onClick={onLogout}>🚪</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-wrapper">
        {/* VIP Bonus Banner */}
        <section className="vip-banner">
          <div className="vip-decoration"></div>
          <div className="vip-header">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400" 
              alt="User Avatar" 
              className="vip-avatar"
            />
            <div className="vip-title">VIP BONUS</div>
          </div>
          
          <div className="vip-levels">
            <div className="vip-column">
              <div className="vip-row">
                <span className="level-label">VIP 1</span>
                <span className="level-amount">₹10K</span>
              </div>
              <div className="vip-row">
                <span className="level-label">VIP 3</span>
                <span className="level-amount">₹50K</span>
              </div>
              <div className="vip-row">
                <span className="level-label">VIP 5</span>
                <span className="level-amount">₹150K</span>
              </div>
              <div className="vip-row">
                <span className="level-label">VIP 7</span>
                <span className="level-amount">₹500K</span>
              </div>
            </div>
            <div className="vip-column">
              <div className="vip-row">
                <span className="level-label">VIP 2</span>
                <span className="level-amount">₹25K</span>
              </div>
              <div className="vip-row">
                <span className="level-label">VIP 4</span>
                <span className="level-amount">₹100K</span>
              </div>
              <div className="vip-row">
                <span className="level-label">VIP 6</span>
                <span className="level-amount">₹300K</span>
              </div>
              <div className="vip-row">
                <span className="level-label">VIP 8</span>
                <span className="level-amount">₹1M</span>
              </div>
            </div>
          </div>
        </section>

        {/* New Game Banner */}
        <section className="new-game-banner">
          <div className="new-game-content">
            <div className="new-game-info">
              <div className="game-title">WIN GO</div>
              <div className="popular-badge">Most Popular</div>
            </div>
            <div className="game-icon">🎯</div>
          </div>
        </section>

        {/* Warning Banner */}
        <section className="warning-banner">
          <div className="warning-content">
            <div className="warning-icon">⚠️</div>
            <div className="warning-text">Dear members, please do not believe any news...</div>
          </div>
          <button className="detail-button">Details</button>
        </section>

        {/* Categories */}
        <section className="categories-section">
          {[
            { id: 'lottery', icon: '🎱', text: 'Lottery', active: activeCategory === 'lottery' },
            { id: 'slots', icon: '🎰', text: 'Slots', active: activeCategory === 'slots' },
            { id: 'casino', icon: '🎲', text: 'Casino', active: activeCategory === 'casino' },
            { id: 'fishing', icon: '🐟', text: 'Fishing', active: activeCategory === 'fishing' },
            { id: 'sports', icon: '⚽', text: 'Sports', active: activeCategory === 'sports' }
          ].map(category => (
            <button
              key={category.id}
              className={`category-btn ${category.active ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <div className="category-icon">{category.icon}</div>
              <div className="category-text">{category.text}</div>
            </button>
          ))}
        </section>

        {/* Game Sections */}
        {activeCategory === 'lottery' && (
          <section className="game-section">
            <div className="section-header">
              <div className="section-info">
                <div className="section-icon">🎱</div>
                <div>
                  <div className="section-title">Lottery</div>
                  <div className="section-count">3 Games</div>
                </div>
              </div>
              <div className="section-nav">
                <button className="nav-arrow">←</button>
                <button className="nav-arrow">→</button>
              </div>
            </div>
            <div className="games-grid">
              {lotteryGames.map((game, index) => (
                <div key={index} className="game-card" onClick={() => handleGameClick(game.name)}>
                  <div className="game-image">
                    <img src={game.image} alt={game.name} />
                    <div className="game-overlay"></div>
                    <div className="game-name">{game.name}</div>
                    <div className="game-brand">{game.brand}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Dragons Strike Banner */}
        <section className="dragons-banner">
          <div className="dragons-content">
            <div className="dragon-visual">
              <div className="dragon-icon">🐲</div>
              <div className="dragon-info">
                <div className="strike-number">38</div>
                <div className="strike-text">Dragons Strike</div>
                <div className="strike-desc">Win Big Today!</div>
              </div>
            </div>
            <button className="dragons-btn">Play Now</button>
          </div>
        </section>

        {/* Hot Slots Section */}
        {activeCategory === 'slots' && (
          <section className="game-section">
            <div className="section-header">
              <div className="section-info">
                <div className="section-icon">🎰</div>
                <div>
                  <div className="section-title">Hot Slots</div>
                  <div className="section-count">6 Games</div>
                </div>
              </div>
              <div className="section-nav">
                <button className="nav-arrow">←</button>
                <button className="nav-arrow">→</button>
              </div>
            </div>
            <div className="games-grid">
              {slotGames.map((game, index) => (
                <div key={index} className="slot-card" onClick={() => handleGameClick(game.name)}>
                  <div className="slot-image">
                    <div className="rtp-badge">RTP {game.rtp}</div>
                    <img src={game.image} alt={game.name} />
                  </div>
                  <div className="slot-info">
                    <div className="slot-name">{game.name}</div>
                    <div className="slot-brand">{game.brand}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Casino Section */}
        {activeCategory === 'casino' && (
          <section className="game-section">
            <div className="section-header">
              <div className="section-info">
                <div className="section-icon">🎲</div>
                <div>
                  <div className="section-title">Casino</div>
                  <div className="section-count">6 Games</div>
                </div>
              </div>
              <div className="section-nav">
                <button className="nav-arrow">←</button>
                <button className="nav-arrow">→</button>
              </div>
            </div>
            <div className="games-grid">
              {casinoGames.map((game, index) => (
                <div key={index} className="casino-card" onClick={() => handleGameClick(game.name)}>
                  <div className="casino-image">
                    <img src={game.image} alt={game.name} />
                  </div>
                  <div className="casino-name">{game.name}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Fishing Section */}
        {activeCategory === 'fishing' && (
          <section className="game-section">
            <div className="section-header">
              <div className="section-info">
                <div className="section-icon">🐟</div>
                <div>
                  <div className="section-title">Fishing</div>
                  <div className="section-count">6 Games</div>
                </div>
              </div>
              <div className="section-nav">
                <button className="nav-arrow">←</button>
                <button className="nav-arrow">→</button>
              </div>
            </div>
            <div className="games-grid">
              {fishingGames.map((game, index) => (
                <div key={index} className="fishing-card" onClick={() => handleGameClick(game.name)}>
                  <div className="fishing-image">
                    <img src={game.image} alt={game.name} />
                  </div>
                  <div className="fishing-name">{game.name}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recent Winners Section */}
        <section className="winners-section">
          <div className="section-header">
            <div className="section-info">
              <div className="section-icon">🏆</div>
              <div className="section-title">Recent Winners</div>
            </div>
          </div>
          <div className="winners-list">
            {recentWinners.map((winner, index) => (
              <div key={index} className="winner-card">
                <div className="winner-info">
                  <div className="winner-avatar">👤</div>
                  <div className="winner-details">
                    <div className="winner-name">{winner.name}</div>
                    <div className="winner-game">{winner.game}</div>
                  </div>
                </div>
                <div className="winner-amount">
                  <div className="amount">{winner.amount}</div>
                  <div className="amount-label">Won</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top Earners Section */}
        <section className="earnings-section">
          <div className="section-header">
            <div className="section-info">
              <div className="section-icon">💎</div>
              <div className="section-title">Top Earners</div>
            </div>
          </div>
          <div className="earnings-list">
            {topEarners.map((earner, index) => (
              <div key={index} className="earner-card">
                <div className="earner-info">
                  <div className={`rank-badge rank-${index + 1}`}>{index + 1}</div>
                  <div className="earner-details">
                    <div className="earner-name">{earner.name}</div>
                    <div className="earner-rank">{earner.rank}</div>
                  </div>
                </div>
                <div className="earner-amount">{earner.amount}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-navigation">
        <div className="nav-content">
          <button className="nav-item active">
            <div className="nav-icon">🏠</div>
            <div className="nav-label">Home</div>
          </button>
          
          <button className="nav-item">
            <div className="nav-icon">🎯</div>
            <div className="nav-label">Activity</div>
          </button>
          
          <button className="nav-item special">
            <div className="bonus-icon">
              <div className="bonus-text">🎁</div>
            </div>
            <div className="nav-label">Bonus</div>
          </button>
          
          <button className="nav-item">
            <div className="nav-icon">📊</div>
            <div className="nav-label">Promotion</div>
          </button>
          
          <button className="nav-item" onClick={onLogout}>
            <div className="nav-icon">👤</div>
            <div className="nav-label">Mine</div>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Dashboard;