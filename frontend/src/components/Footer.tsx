import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, Linkedin, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="main-footer" style={{ 
      background: 'var(--brand-primary)', 
      color: 'white',
      padding: '8rem 4rem 4rem',
      position: 'relative'
    }}>
      {/* Scroll to top button */}
      <motion.button 
        whileHover={{ y: -5 }}
        onClick={scrollToTop}
        style={{ 
          position: 'absolute', 
          top: '-30px', 
          left: '50%', 
          transform: 'translateX(-50%)',
          width: '60px', 
          height: '60px', 
          borderRadius: '50%', 
          background: 'var(--brand-accent)', 
          color: 'var(--brand-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          border: '4px solid var(--bg-secondary)',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
        }}
      >
        <ArrowUp size={24} />
      </motion.button>

      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr', gap: '6rem' }}>
        {/* Brand Column */}
        <section>
          <Link to="/" style={{ color: 'white', fontSize: '1.8rem', fontWeight: 800, textDecoration: 'none', letterSpacing: '-1px' }}>
            MINT LUXE <span style={{ color: 'var(--brand-accent)', fontWeight: 400 }}>AUTO</span>
          </Link>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '2rem', lineHeight: 1.8, fontSize: '1rem' }}>
            {t('home.subtitle')}
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', marginTop: '2.5rem' }}>
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <motion.a 
                key={i}
                href="#" 
                whileHover={{ y: -5, color: 'var(--brand-accent)' }}
                style={{ color: 'rgba(255,255,255,0.8)', transition: '0.3s' }}
              >
                <Icon size={22} />
              </motion.a>
            ))}
          </div>
        </section>

        {/* Explore */}
        <section>
          <h4 style={{ color: 'var(--brand-accent)', marginBottom: '2.5rem', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>{t('footer.explore')}</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: t('nav.inventory'), path: '/inventory' },
              { label: t('inventory.newArrivals'), path: '/inventory' },
              { label: t('inventory.preOwned'), path: '/inventory' }
            ].map((link) => (
              <Link key={link.label} to={link.path} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', fontWeight: 500, transition: '0.3s' }}>{link.label}</Link>
            ))}
          </div>
        </section>

        {/* Company */}
        <section>
          <h4 style={{ color: 'var(--brand-accent)', marginBottom: '2.5rem', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>{t('footer.company')}</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: t('footer.story'), path: '/' },
              { label: t('footer.bespoke'), path: '/' },
              { label: t('nav.contact'), path: '/contact' },
              { label: t('nav.login'), path: '/login' }
            ].map((link) => (
              <Link key={link.label} to={link.path} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', fontWeight: 500 }}>{link.label}</Link>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section>
          <h4 style={{ color: 'var(--brand-accent)', marginBottom: '2.5rem', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>{t('footer.newsletter')}</h4>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{t('footer.newsletterSubtitle')}</p>
          <div style={{ position: 'relative' }}>
            <input 
              type="email" 
              placeholder={t('footer.newsletterPlaceholder')}
              style={{ 
                width: '100%', 
                background: 'rgba(255,255,255,0.05)', 
                border: '1px solid rgba(255,255,255,0.1)', 
                padding: '1rem 3rem 1rem 1.25rem', 
                borderRadius: '12px', 
                color: 'white',
                outline: 'none'
              }} 
            />
            <button style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--brand-accent)', background: 'transparent' }}>
              <Mail size={18} />
            </button>
          </div>
        </section>
      </div>

      <div style={{ maxWidth: '1400px', margin: '6rem auto 0', paddingTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} Mint Luxe Auto. All Rights Reserved.
        </p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{t('footer.privacy')}</a>
          <a href="#" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{t('footer.terms')}</a>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .main-footer { padding: 6rem 2rem 3rem !important; }
          div[style*="grid-template-columns: 1.5fr 1fr 1fr 1.2fr"] {
            grid-template-columns: 1fr 1fr !important;
            gap: 3rem !important;
          }
          div[style*="justify-content: space-between"] {
            flex-direction: column;
            gap: 1.5rem;
            text-align: center;
          }
        }
        @media (max-width: 640px) {
          .main-footer { padding: 5rem 1.5rem 3rem !important; }
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          div[style*="margin: 6rem auto 0"] {
            margin-top: 4rem !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
