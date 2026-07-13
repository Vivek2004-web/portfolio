import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { Github, Linkedin, Twitter } from './Icons';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleProjectsClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="section container" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
      <div className="hero-grid">
        {/* Left Side Content */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-tagline">
            <span className="badge">
              <span className="animate-pulse-slow" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-cyan)', display: 'inline-block' }} />
              Open to new opportunities
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="hero-title">
            Crafting Digital <br />
            <span className="gradient-text">Experiences</span> That Matter
          </motion.h1>
          
          <motion.p variants={itemVariants} className="hero-desc">
            Hi, I'm a creative Full Stack Developer focused on building high-performance, visually stunning web applications with modern design systems and smooth user interactions.
          </motion.p>
          
          <motion.div variants={itemVariants} className="hero-buttons">
            <button onClick={handleProjectsClick} className="btn-primary">
              View Work <ArrowRight size={18} />
            </button>
            <button onClick={handleContactClick} className="btn-secondary">
              Contact Me
            </button>
          </motion.div>
          
          {/* Social Links */}
          <motion.div 
            variants={itemVariants} 
            style={{ display: 'flex', gap: '16px', marginTop: '40px' }}
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <Twitter size={20} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side Visual Animation */}
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <div className="hero-circle-glow" />
          <div className="hero-mesh">
            <div className="hero-mesh-inner">
              {/* Abstract spinning React logo or custom code-like aesthetic */}
              <span className="accent-text" style={{ fontStyle: 'italic', fontWeight: '900' }}>&lt;/&gt;</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
