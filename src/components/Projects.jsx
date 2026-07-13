import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, Server, Layout, ShieldAlert } from 'lucide-react';
import { Github } from './Icons';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { label: 'All', value: 'all' },
    { label: 'Frontend', value: 'frontend' },
    { label: 'Backend', value: 'backend' },
    { label: 'Fullstack', value: 'fullstack' }
  ];

  const projectsData = [
    {
      id: 1,
      title: 'Nova Cloud Dashboard',
      category: 'fullstack',
      tags: ['React', 'Node.js', 'Express', 'AWS'],
      desc: 'A premium multi-tenant cloud monitoring dashboard with real-time resource visualization and server load logs.',
      icon: <Sparkles size={32} />,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    },
    {
      id: 2,
      title: 'Aether UI Design System',
      category: 'frontend',
      tags: ['React', 'CSS Variables', 'Framer Motion'],
      desc: 'An award-winning glassmorphism React UI kit designed for creating premium and interactive desktop dashboards.',
      icon: <Layout size={32} />,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    },
    {
      id: 3,
      title: 'Helios Gateway Server',
      category: 'backend',
      tags: ['Node.js', 'Docker', 'Redis', 'gRPC'],
      desc: 'A low-latency API gateway server managing auth checks, request throttling, and service mesh orchestration.',
      icon: <Server size={32} />,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    },
    {
      id: 4,
      title: 'Vortex Shopping Platform',
      category: 'fullstack',
      tags: ['Next.js', 'Stripe', 'PostgreSQL'],
      desc: 'A high-end e-commerce interface featuring smooth product transitions, automated invoicing, and a secure cart checkout flow.',
      icon: <Sparkles size={32} />,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    },
    {
      id: 5,
      title: 'Apex Analytical Engine',
      category: 'backend',
      tags: ['Python', 'FastAPI', 'MongoDB'],
      desc: 'High-throughput analysis engine with automated markdown reporting, scheduled cron runs, and direct webhook integrations.',
      icon: <Server size={32} />,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    }
  ];

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === filter);

  return (
    <section id="projects" className="section container">
      <div className="projects-header">
        <span className="badge">
          <Sparkles size={16} />
          My Portfolio
        </span>
        <h2 className="gradient-text projects-title" style={{ marginTop: '16px', fontWeight: 800 }}>
          Featured Creations
        </h2>
        <p className="projects-subtitle">
          Explore a selection of recent projects highlighting web engineering, UI systems, and backend services.
        </p>
      </div>

      {/* Filter Navigation */}
      <div className="filter-tabs">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter(cat.value)}
            className={`filter-tab ${filter === cat.value ? 'active' : ''}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        className="projects-grid"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="glass-card project-card"
            >
              {/* Card visual showcase */}
              <div className="project-image-wrapper">
                <div className="project-img-placeholder" />
                <div className="project-visual-overlay">
                  {project.icon}
                </div>
              </div>

              {/* Card details */}
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>

              <div className="project-links">
                <a 
                  href={project.githubLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-link"
                  style={{ color: 'var(--fg-color)' }}
                >
                  <Github size={18} /> Code
                </a>
                <a 
                  href={project.liveLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-link accent-text"
                >
                  <ExternalLink size={18} /> Demo
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
