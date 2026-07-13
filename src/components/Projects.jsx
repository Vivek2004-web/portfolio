import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Cloud, ExternalLink, Heart } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';

const collaborations = [
  {
    icon: <InstagramIcon size={28} />,
    title: 'Instagram Content',
    category: 'Social Media',
    desc: 'Lifestyle, fashion & travel reels that hit 50K+ impressions consistently with authentic storytelling.',
    tags: ['Lifestyle', 'Fashion', 'Reels'],
    color: '#e1306c',
  },
  {
    icon: <Camera size={28} />,
    title: 'Brand Modelling',
    category: 'Modelling',
    desc: 'Editorial campaigns, lookbooks, and brand ambassador roles across clothing & lifestyle brands.',
    tags: ['Editorial', 'Fashion', 'Brand Deals'],
    color: '#8b5cf6',
  },
  {
    icon: <Cloud size={28} />,
    title: 'Cloud Projects',
    category: 'Tech & CSE',
    desc: 'Academic cloud architecture projects covering AWS, containerization, and serverless deployments.',
    tags: ['AWS', 'DevOps', 'Cloud'],
    color: '#06b6d4',
  },
  {
    icon: <Heart size={28} />,
    title: 'Community Building',
    category: 'Creator',
    desc: 'Building an engaged, positive community of 50K+ followers who love real, unfiltered content.',
    tags: ['Community', 'Growth', 'Engagement'],
    color: '#f59e0b',
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 70, damping: 15 } }
  };

  return (
    <section id="projects" className="section container">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.div variants={cardVariants} className="section-header">
          <span className="badge">
            <ExternalLink size={14} />
            What I Do
          </span>
          <h2 className="section-title gradient-text">My World</h2>
          <p className="section-subtitle">
            From content creation to cloud computing — here's a look at my passions and pursuits.
          </p>
        </motion.div>

        <div className="projects-showcase-grid">
          {collaborations.map((item, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="showcase-card glass-card"
              style={{ '--card-accent': item.color }}
            >
              <div className="showcase-icon-wrap">{item.icon}</div>
              <div className="showcase-category">{item.category}</div>
              <h3 className="showcase-title">{item.title}</h3>
              <p className="showcase-desc">{item.desc}</p>
              <div className="showcase-tags">
                {item.tags.map((tag, ti) => (
                  <span key={ti} className="project-tag">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
