import React from 'react';
import './Footer.css';
import { MdOutlineEmail } from 'react-icons/md';
import { RiMessengerLine } from 'react-icons/ri';
import { BsWhatsapp } from 'react-icons/bs';
import { HiOutlineArrowNarrowUp, HiOutlineSparkles } from 'react-icons/hi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="cyber-footer">
      {/* Laser Divider Beam */}
      <div className="footer-laser-divider" aria-hidden="true">
        <div className="laser-divider-glow" />
      </div>

      <div className="container footer-container">
        <div className="footer-grid">

          {/* Brand Info */}
          <div className="footer-brand-col">
            <a href="#home" className="footer-brand-logo">
              Mina <span className="brand-laser-accent">Samir</span>
            </a>
            <p className="footer-tagline">
              Full Stack Architect &amp; Data Automation Specialist crafting high-velocity digital experiences.
            </p>
            <div className="footer-status-chip">
              <span className="chip-beacon" />
              <span>SYSTEMS_STATUS: 100% OPERATIONAL</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Index //</h4>
            <ul className="footer-nav-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Connect & Back-to-top */}
          <div className="footer-connect-col">
            <h4 className="footer-col-title">Connect //</h4>
            <div className="footer-social-rings">
              <a href="mailto:mina15g4y@gmail.com" aria-label="Direct Email" title="Email">
                <MdOutlineEmail />
              </a>
              <a href="https://m.me/houdareda.99" target="_blank" rel="noreferrer" aria-label="Messenger" title="Messenger">
                <RiMessengerLine />
              </a>
              <a href="https://api.whatsapp.com/send?phone=201279301263" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp">
                <BsWhatsapp />
              </a>
            </div>

            <button type="button" onClick={scrollToTop} className="scroll-top-btn" title="Back to top">
              <span>Ascend to Top</span>
              <HiOutlineArrowNarrowUp className="scroll-icon" />
            </button>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="footer-bottom-bar">
          <p>© {new Date().getFullYear()} Mina Samir. Engineered with React &amp; Cyber Precision.</p>
          <div className="footer-sub-tag">
            <HiOutlineSparkles className="sub-sparkle" />
            <span>High-End Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
}