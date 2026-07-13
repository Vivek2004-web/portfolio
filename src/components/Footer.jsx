import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin, Twitter } from './Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Left Side: Meta Text */}
        <div style={{ textAlign: 'left' }}>
          <a href="#home" onClick={handleBackToTop}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', fontWeight: 800 }}>
              <span className="accent-text">Portfolio</span>
              <span style={{ color: 'var(--accent-cyan)' }}>.</span>
            </h3>
          </a>
          <p className="footer-text">
            Designed & Engineered with passion. &copy; {currentYear} All Rights Reserved.
          </p>
        </div>

        {/* Right Side: Social Grid */}
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
            <Twitter size={18} />
          </a>
          <a href="mailto:hello@example.com" className="social-link" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
