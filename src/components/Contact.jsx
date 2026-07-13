import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';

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
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 80 } }
  };

  return (
    <section id="contact" className="section container">
      <motion.div
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.div variants={itemVariants} className="section-header">
          <span className="badge">
            <Mail size={14} />
            Get In Touch
          </span>
          <h2 className="section-title gradient-text">Let's Connect</h2>
          <p className="section-subtitle">
            Whether it's a collab, brand deal, or just a conversation — I'm always open!
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Info */}
          <motion.div variants={itemVariants} className="contact-info-list">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
              Reach Out <span className="accent-text">Anytime</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
              I respond within 24 hours. For brand collaborations or modelling enquiries, drop me a message below!
            </p>

            <div className="glass-card contact-info-item">
              <div className="contact-icon-wrapper">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact-info-title">Email</div>
                <div className="contact-info-value accent-text">viveksalaria@example.com</div>
              </div>
            </div>

            <div className="glass-card contact-info-item">
              <div className="contact-icon-wrapper" style={{ color: '#e1306c', background: 'rgba(225,48,108,0.1)', borderColor: 'rgba(225,48,108,0.2)' }}>
                <InstagramIcon size={20} />
              </div>
              <div>
                <div className="contact-info-title">Instagram</div>
                <div className="contact-info-value" style={{ color: '#e1306c' }}>@viveksalaria</div>
              </div>
            </div>

            <div className="glass-card contact-info-item">
              <div className="contact-icon-wrapper">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact-info-title">Location</div>
                <div className="contact-info-value">India 🇮🇳</div>
              </div>
            </div>

            <div className="glass-card contact-info-item">
              <div className="contact-icon-wrapper" style={{ color: '#f59e0b', background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.2)' }}>
                <Sparkles size={20} />
              </div>
              <div>
                <div className="contact-info-title">Status</div>
                <div className="contact-info-value" style={{ color: '#f59e0b' }}>Open to Collaborations ✨</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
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
                      <label htmlFor="contact-name" className="form-label">Your Name</label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">Email Address</label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-message" className="form-label">Message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Hi Vivek! I'd love to collaborate on..."
                        className="form-textarea"
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-primary"
                      style={{ alignSelf: 'flex-start', width: '100%', justifyContent: 'center' }}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : <><Send size={17} /> Send Message</>}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    style={{ textAlign: 'center', padding: '40px 0' }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 100 }}
                  >
                    <CheckCircle2 size={64} style={{ color: '#10b981', margin: '0 auto 20px' }} />
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '12px' }}>Message Sent! 🎉</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                      Thanks for reaching out. I'll get back to you super soon!
                    </p>
                    <button onClick={() => setFormSubmitted(false)} className="btn-secondary">
                      Send Another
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
