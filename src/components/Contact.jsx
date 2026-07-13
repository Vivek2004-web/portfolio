import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, User, HelpCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <section id="contact" className="section container">
      <motion.div 
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <div className="contact-header">
          <span className="badge">
            <Mail size={16} />
            Get In Touch
          </span>
          <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginTop: '16px', fontWeight: 800 }}>
            Let's Collaborate
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
            Have a project in mind, want to talk code, or just say hello? Drop a line below!
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Info Cards */}
          <motion.div variants={itemVariants} className="contact-info-list" style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
              Connection <span className="accent-text">Channels</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Feel free to reach out directly through email, or fill out the details form. I typically respond within 24 hours.
            </p>

            <div className="glass-card contact-info-item">
              <div className="contact-icon-wrapper">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact-info-title">Email Address</div>
                <div className="contact-info-value accent-text">hello@example.com</div>
              </div>
            </div>

            <div className="glass-card contact-info-item">
              <div className="contact-icon-wrapper">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact-info-title">Location</div>
                <div className="contact-info-value">San Francisco, CA</div>
              </div>
            </div>

            <div className="glass-card contact-info-item">
              <div className="contact-icon-wrapper">
                <HelpCircle size={20} />
              </div>
              <div>
                <div className="contact-info-title">Current Status</div>
                <div className="contact-info-value" style={{ color: 'var(--accent-cyan)' }}>Available for Freelance</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div variants={itemVariants}>
            <div className="glass-card">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form 
                    key="contact-form"
                    onSubmit={handleSubmit} 
                    className="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Full Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Your Message</label>
                      <textarea 
                        id="message" 
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Describe your project or inquiry..."
                        className="form-textarea"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="btn-primary" 
                      style={{ alignSelf: 'flex-start', width: '100%', justifyContent: 'center' }}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          Send Message <Send size={18} />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success-message"
                    style={{ textAlign: 'center', padding: '30px 0' }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 100 }}
                  >
                    <CheckCircle2 size={64} style={{ color: '#10b981', margin: '0 auto 20px' }} />
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '12px' }}>Message Transmitted!</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '360px', marginInline: 'auto' }}>
                      Thank you for reaching out. Your message has been compiled and sent successfully. I will get in touch shortly.
                    </p>
                    <button 
                      onClick={() => setFormSubmitted(false)} 
                      className="btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
