import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Sparkles } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import vivekPhoto from '../assets/vivek.png';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 14 },
    },
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  };

  const handleAboutClick = (e) => {
    e.preventDefault();
    const el = document.getElementById('about');
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Animated background orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="container hero-grid">
        {/* LEFT: Content */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge-row">
            <span className="hero-badge">
              <span className="live-dot" />
              Available for Collabs
            </span>
            <span className="hero-badge hero-badge-gold">
              <Star size={13} fill="currentColor" />
              50K+ Followers
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-name">
            Vivek
            <br />
            <span className="hero-name-gradient">Salaria</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="hero-roles">
            <span className="role-pill role-pill-1">✦ Influencer</span>
            <span className="role-pill role-pill-2">◈ Model</span>
            <span className="role-pill role-pill-3">⬡ CSE Student</span>
          </motion.div>

          <motion.p variants={itemVariants} className="hero-desc">
            Living life at the intersection of <em>technology</em> and <em>style</em>. 
            Pursuing <strong>B.Tech CSE in Cloud Computing</strong> · 3rd Year · 
            Creating content that inspires and connects with 50K+ amazing people.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta-row">
            <button onClick={handleContactClick} className="btn-primary hero-cta-main">
              Let's Connect
              <span className="btn-arrow">→</span>
            </button>
            <button onClick={handleAboutClick} className="btn-ghost">
              About Me
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">50K+</span>
              <span className="hero-stat-label">Followers</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">3rd</span>
              <span className="hero-stat-label">Year B.Tech</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">∞</span>
              <span className="hero-stat-label">Ambition</span>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT: Photo */}
        <motion.div
          className="hero-photo-side"
          initial={{ opacity: 0, x: 60, scale: 0.92 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <div className="hero-photo-glow" />
          <div className="hero-photo-ring hero-photo-ring-outer" />
          <div className="hero-photo-ring hero-photo-ring-inner" />
          <div className="hero-photo-wrapper">
            <img
              src={vivekPhoto}
              alt="Vivek Salaria – Influencer & Model"
              className="hero-photo-img"
            />
          </div>

          {/* Floating info chips */}
          <motion.div
            className="float-chip float-chip-top"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <InstagramIcon size={16} />
            <span>50K+ Followers</span>
          </motion.div>

          <motion.div
            className="float-chip float-chip-bottom"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          >
            <Sparkles size={16} />
            <span>Cloud Computing</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-dot" />
      </div>
    </section>
  );
}
