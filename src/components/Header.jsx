import React from 'react';
import logo1 from '../assets/logo1.png'; // NMIMS
import logoHeader from '../assets/orion_header.png';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header glass-panel animate-slide-up">
      <div className="header-container">
        {/* Empty left side for balance or potential future logo */}
        <div className="header-left"></div>

        <div className="header-center">
          <img src={logoHeader} alt="ORION Hackathon" className="main-logo-img" />
          <p className="sub-title">HACKATHON EVALUATION PORTAL</p>
        </div>

        <div className="header-right">
          <img src={logo1} alt="NMIMS Logo" className="logo nmims-logo" />
        </div>
      </div>
    </header>
  );
};

export default Header;
