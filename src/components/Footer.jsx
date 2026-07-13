import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ textAlign: 'left' }}>
          <a href="#home" onClick={handleBackToTop}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '6px', fontWeight: 800 }}>
              <span className="accent-text">Vivek</span>
              <span style={{ color: 'var(--accent-cyan)' }}>.</span>
            </h3>
          </a>
          <p className="footer-text">
            Made with <Heart size={13} style={{ display: 'inline', color: '#e1306c', verticalAlign: 'middle' }} /> by Vivek Salaria &copy; {currentYear}
          </p>
        </div>

        <div className="social-links">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Instagram"
            style={{ '--sl-hover': '#e1306c' }}
          >
          <InstagramIcon size={18} />
          </a>
          <a
            href="mailto:viveksalaria@example.com"
            className="social-link"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
