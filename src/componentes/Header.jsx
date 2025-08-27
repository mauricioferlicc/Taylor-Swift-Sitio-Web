import React, { useState } from 'react';
import '../estilos/header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleRedirect = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  
  return (
    <header className="header">
        <div className={`header-content ${isMenuOpen ? 'menu-open' : ''}`}>
          <button className="menu-toggle" onClick={handleMenuToggle}>
            <i className="fas fa-bars"></i>
          </button>
          <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            <a href="#home">Home</a>
            <a href="#merch">Merch</a>
            <a href="#discos">Albums</a>
            <a href="#tour">Tour</a>
          </nav>
          <a href='#home'>
          <img src='./logos/TaylorSwiftTTPDLogo.png' alt='The Eras Tour Logo' />
          </a>
          <div className={`social-buttons ${isMenuOpen ? 'open' : ''}`}>
            <button className="social-button facebook" onClick={() => handleRedirect('https://www.facebook.com/TaylorSwift/?locale=es_LA')}>
              <i className="fab fa-facebook-f"></i>
            </button>
            <button className="social-button instagram" onClick={() => handleRedirect('https://www.instagram.com/taylorswift/')}>
              <i className="fab fa-instagram"></i>
            </button>
            <button className="social-button twitter" onClick={() => handleRedirect('https://x.com/taylorswift13')}>
              <i className="fab fa-twitter"></i>
            </button>
            <button className="social-button tiktok" onClick={() => handleRedirect('https://www.tiktok.com/@taylorswift')}>
              <i className="fab fa-tiktok"></i>
            </button>
            <button className="social-button youtube" onClick={() => handleRedirect('https://www.youtube.com/channel/UCqECaJ8Gagnn7YCbPEzWH6g')}>
              <i className="fab fa-youtube"></i>
            </button>
            <button className="social-button spotify" onClick={() => handleRedirect('https://open.spotify.com/artist/06HL4z0CvFAxyc27GXpf02')}>
              <i className="fab fa-spotify"></i>
            </button>
          </div>
        </div>
      </header>
  );
}

export default Header;