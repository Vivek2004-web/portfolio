import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap, Camera, Cloud, Star, Zap, Heart, Users
} from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 70, damping: 14 } }
  };

  const highlights = [
    { icon: <InstagramIcon size={22} />, label: 'Influencer', desc: '50K+ followers across platforms, creating engaging lifestyle & fashion content.', color: '#e1306c' },
    { icon: <Camera size={22} />, label: 'Model', desc: 'Brand collaborations, editorial shoots, and fashion campaigns.', color: '#8b5cf6' },
    { icon: <GraduationCap size={22} />, label: 'B.Tech CSE', desc: 'Cloud Computing specialization · 3rd Year · Passionate about tech & the future.', color: '#06b6d4' },
    { icon: <Cloud size={22} />, label: 'Cloud Tech', desc: 'Learning AWS, DevOps, and modern cloud infrastructure hands-on.', color: '#10b981' },
  ];

  const traits = [
    { icon: <Zap size={16} />, text: 'Creative' },
    { icon: <Star size={16} />, text: 'Ambitious' },
    { icon: <Heart size={16} />, text: 'Authentic' },
    { icon: <Users size={16} />, text: 'Community-driven' },
  ];

  return (
    <section id="about" className="section container">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="section-header">
          <span className="badge">
            <Star size={14} fill="currentColor" />
            Who I Am
          </span>
          <h2 className="section-title gradient-text">About Vivek</h2>
          <p className="section-subtitle">
            A multifaceted creator blending digital influence, modelling, and cutting-edge cloud tech.
          </p>
        </motion.div>

        {/* Bio block */}
        <motion.div variants={itemVariants} className="about-bio glass-card">
          <div className="about-bio-inner">
            <div className="about-bio-text">
              <h3 className="about-bio-heading">
                Hey, I'm <span className="accent-text">Vivek Salaria</span> 👋
              </h3>
              <p>
                I'm a 3rd-year <strong>B.Tech CSE (Cloud Computing)</strong> student who lives life with passion—
                whether it's in front of the camera, crafting content that resonates, or diving deep into 
                cloud infrastructure and DevOps.
              </p>
              <p style={{ marginTop: '14px' }}>
                With <strong>50,000+ followers</strong> and growing, I've turned my love for authentic storytelling 
                into a thriving digital presence. I believe in being <em>unapologetically real</em>—
                mixing fashion, lifestyle, tech, and ambition into one vibrant journey.
              </p>
              <p style={{ marginTop: '14px' }}>
                As a <strong>model</strong>, I've collaborated with multiple brands and photographers, 
                constantly exploring the visual side of creativity. And as a <strong>tech enthusiast</strong>, 
                I'm building toward a future in cloud computing and software engineering.
              </p>
              <div className="about-traits">
                {traits.map((t, i) => (
                  <span key={i} className="trait-chip">
                    {t.icon} {t.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Highlights Grid */}
        <div className="about-highlights-grid">
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="about-highlight-card glass-card"
              style={{ '--hl-color': h.color }}
            >
              <div className="hl-icon-wrap">{h.icon}</div>
              <h4 className="hl-title">{h.label}</h4>
              <p className="hl-desc">{h.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div variants={itemVariants} className="about-stats-bar glass-card">
          <div className="about-stat-item">
            <span className="about-stat-num accent-text">50K+</span>
            <span className="about-stat-label">Social Followers</span>
          </div>
          <div className="about-stat-divider" />
          <div className="about-stat-item">
            <span className="about-stat-num accent-text">3rd</span>
            <span className="about-stat-label">Year B.Tech</span>
          </div>
          <div className="about-stat-divider" />
          <div className="about-stat-item">
            <span className="about-stat-num accent-text">CSE</span>
            <span className="about-stat-label">Cloud Computing</span>
          </div>
          <div className="about-stat-divider" />
          <div className="about-stat-item">
            <span className="about-stat-num accent-text">∞</span>
            <span className="about-stat-label">Possibilities</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
