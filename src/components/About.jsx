import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Layout, Calendar, GraduationCap, Briefcase } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'React', category: 'frontend', icon: <Code size={16} /> },
    { name: 'JavaScript', category: 'frontend', icon: <Code size={16} /> },
    { name: 'HTML5/CSS3', category: 'frontend', icon: <Code size={16} /> },
    { name: 'Framer Motion', category: 'frontend', icon: <Layout size={16} /> },
    { name: 'Node.js', category: 'backend', icon: <Server size={16} /> },
    { name: 'Express.js', category: 'backend', icon: <Server size={16} /> },
    { name: 'PostgreSQL', category: 'backend', icon: <Server size={16} /> },
    { name: 'MongoDB', category: 'backend', icon: <Server size={16} /> },
    { name: 'Git & GitHub', category: 'tools', icon: <Briefcase size={16} /> },
    { name: 'Docker', category: 'tools', icon: <Briefcase size={16} /> },
    { name: 'AWS', category: 'tools', icon: <Briefcase size={16} /> },
    { name: 'UI/UX Design', category: 'design', icon: <Layout size={16} /> }
  ];

  const timeline = [
    {
      year: '2024 - Present',
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovations Studio',
      desc: 'Lead a team of frontend engineers to build micro-frontends with high performance. Implemented modern CSS systems and animation structures.'
    },
    {
      year: '2022 - 2024',
      role: 'Software Engineer',
      company: 'Digital Solutions Co.',
      desc: 'Developed backend API frameworks and React single page applications. Optimized database queries which reduced server loading times by 30%.'
    },
    {
      year: '2019 - 2022',
      role: 'Computer Science B.S.',
      company: 'State University',
      desc: 'Acquired foundational knowledge in algorithms, software architecture, databases, and user experience design.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80 }
    }
  };

  return (
    <section id="about" className="section container">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <motion.span variants={itemVariants} className="badge">
            <GraduationCap size={16} />
            My Journey
          </motion.span>
          <motion.h2 
            variants={itemVariants} 
            className="gradient-text" 
            style={{ fontSize: '2.5rem', marginTop: '16px', fontWeight: 800 }}
          >
            About Me & Skills
          </motion.h2>
        </div>

        <div className="about-grid">
          {/* Left Column: Intro and Metrics */}
          <motion.div variants={itemVariants} className="about-intro" style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '20px' }}>
              Solving Complex Problems with <span className="accent-text">Elegant Code</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              I am a passionate developer with a strong foundation in modern web technologies. I enjoy bridging the gap between engineering and design—making sure the code is as clean as the interfaces are beautiful.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
              Whether designing custom CSS architectures or building scalable RESTful APIs, my focus is always on creating user-centric systems that provide flawless, premium experiences.
            </p>

            {/* Metrics Dashboard */}
            <div className="about-metrics">
              <div className="glass-card metric-card">
                <div className="metric-num accent-text">3+</div>
                <div className="metric-label">Years of Experience</div>
              </div>
              <div className="glass-card metric-card">
                <div className="metric-num accent-text">20+</div>
                <div className="metric-label">Completed Projects</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Skills & Experience Timeline */}
          <motion.div variants={itemVariants} className="about-skills-experience" style={{ textAlign: 'left' }}>
            {/* Tech Stack Dashboard */}
            <div className="glass-card" style={{ marginBottom: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', marginBottom: '20px' }}>
                <Code size={20} className="accent-text" /> Core Technologies
              </h3>
              <div className="skills-list">
                {skills.map((skill) => (
                  <span key={skill.name} className="skill-tag">
                    {skill.icon}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Career Timeline */}
            <div className="glass-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', marginBottom: '24px' }}>
                <Briefcase size={20} className="accent-text" /> Experience Timeline
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {timeline.map((item, index) => (
                  <div key={index} style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '20px', position: 'relative' }}>
                    <div style={{
                      position: 'absolute',
                      left: '-7px',
                      top: '6px',
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-purple)',
                      border: '2px solid var(--bg-color)'
                    }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{item.role}</h4>
                      <span className="badge" style={{ fontSize: '0.75rem', padding: '2px 8px' }}>
                        <Calendar size={12} /> {item.year}
                      </span>
                    </div>
                    <h5 style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', fontWeight: 500, marginBottom: '8px' }}>{item.company}</h5>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
