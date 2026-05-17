import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import Button from '../components/Button';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import api from '../utils/api';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', formData);
      toast.success(t('contact.success'));
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="contact-header" style={{ background: 'var(--brand-primary)', padding: '6rem 2rem 10rem', textAlign: 'center', color: 'white' }}>
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <span style={{ color: 'var(--brand-accent)', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.85rem' }}>
            Get in Touch
          </span>
          <h1 style={{ fontSize: '4rem', fontWeight: 800, margin: '1rem 0', letterSpacing: '-2px' }}>{t('contact.title')}</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem' }}>{t('contact.subtitle')}</p>
        </motion.header>
      </div>

      <main className="container" style={{ margin: '-6rem auto 0', paddingBottom: '8rem' }}>
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '3rem' }}>
          {/* Left: Contact Info */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div style={{ background: 'white', padding: '3rem', borderRadius: '32px', boxShadow: 'var(--shadow-premium)', height: '100%' }}>
              <h2 style={{ fontSize: '1.8rem', color: 'var(--brand-primary)', marginBottom: '2.5rem', fontWeight: 700 }}>{t('contact.getInTouch')}</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                {[
                  { icon: <Phone />, label: t('contact.phone'), value: '+1 (555) 123-4567' },
                  { icon: <Mail />, label: t('contact.email'), value: 'concierge@mintluxeauto.com' },
                  { icon: <MapPin />, label: t('contact.showroom'), value: '123 Luxury Way, Beverly Hills, CA' },
                  { icon: <Clock />, label: 'Hours', value: 'Mon - Sat: 9am - 8pm' }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
                    <div style={{ 
                      width: '50px', 
                      height: '50px', 
                      borderRadius: '16px', 
                      background: 'rgba(39, 71, 82, 0.05)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: 'var(--brand-primary)'
                    }}>
                      {React.cloneElement(item.icon as React.ReactElement, { size: 22 })}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>{item.label}</div>
                      <div style={{ fontWeight: 600, color: 'var(--brand-primary)', fontSize: '1.1rem' }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '4rem' }}>
                <Button href="https://wa.me/15551234567" primary={false} className="w-full">
                  <MessageCircle size={20} />
                  {t('contact.chatWhatsApp')}
                </Button>
              </div>
            </div>
          </motion.section>

          {/* Right: Contact Form */}
          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            style={{ background: 'white', padding: '3rem', borderRadius: '32px', boxShadow: 'var(--shadow-premium)' }}
          >
            <h2 style={{ fontSize: '1.8rem', color: 'var(--brand-primary)', marginBottom: '2.5rem', fontWeight: 700 }}>{t('contact.sendMessage')}</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="contact-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--brand-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{t('contact.fullName')}</label>
                  <input 
                    required
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '12px', outline: 'none', color: 'var(--brand-primary)' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--brand-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{t('contact.email')}</label>
                  <input 
                    required
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '12px', outline: 'none', color: 'var(--brand-primary)' }} 
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--brand-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{t('contact.subject')}</label>
                <input 
                  required
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '12px', outline: 'none', color: 'var(--brand-primary)' }} 
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--brand-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{t('contact.message')}</label>
                <textarea 
                  required
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '12px', outline: 'none', color: 'var(--brand-primary)', resize: 'none' }} 
                />
              </div>
              <Button primary className="w-full">
                {loading ? 'Sending...' : (
                  <>
                    <Send size={18} />
                    {t('contact.sendButton')}
                  </>
                )}
              </Button>
            </form>
          </motion.section>
        </div>
      </main>
      
      <style>{`
        @media (max-width: 900px) {
          main { margin-top: -3rem !important; padding-bottom: 4rem !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .contact-form-row { grid-template-columns: 1fr !important; }
          h1 { font-size: 2.5rem !important; margin: 0.5rem 0 !important; }
          .contact-header { padding: 5rem 1rem 8rem !important; }
          section { padding: 2rem !important; border-radius: 24px !important; }
        }
      `}</style>
    </div>
  );
};

export default Contact;
