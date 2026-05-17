import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X, ChevronRight, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const { i18n, t } = useTranslation();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const toggleLang = () => {
    const newLang = i18n.language === 'en' ? 'fr' : 'en';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { name: t('nav.inventory'), path: '/inventory' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <nav 
      className={isScrolled ? 'glass' : ''}
      style={{
        position: 'fixed',
        top: '1.25rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: isScrolled ? 'calc(100% - 2.5rem)' : 'calc(100% - 4rem)',
        maxWidth: '1400px',
        zIndex: 'var(--z-nav)',
        padding: isScrolled ? '1rem 2.5rem' : '1.4rem 3.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        borderRadius: '100px',
        boxShadow: isScrolled ? '0 20px 40px rgba(39, 71, 82, 0.1)' : 'none',
        border: isScrolled ? '1px solid rgba(255, 255, 255, 0.4)' : '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <span style={{ 
            color: isScrolled ? 'var(--brand-primary)' : 'white', 
            fontSize: '1.25rem', 
            fontWeight: 900, 
            letterSpacing: '-1.5px',
            textTransform: 'uppercase',
            transition: 'color 0.4s ease'
          }}>
            MINT LUXE <span style={{ color: 'var(--brand-accent)', fontWeight: 500 }}>AUTO</span>
          </span>
        </motion.div>
      </Link>

      {/* Desktop Menu */}
      <div className="desktop-nav" style={{ display: 'flex', gap: '3.5rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '2.5rem' }}>
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              style={{ 
                color: isScrolled 
                  ? (location.pathname === link.path ? 'var(--brand-primary)' : 'var(--text-muted)')
                  : 'white',
                fontWeight: location.pathname === link.path ? 700 : 600,
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                position: 'relative',
                padding: '0.5rem 0',
                transition: 'all 0.3s ease',
                opacity: isScrolled && location.pathname !== link.path ? 0.8 : 1
              }}
            >
              <span className="nav-link-text">{link.name}</span>
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="nav-underline"
                  style={{ 
                    position: 'absolute', 
                    bottom: -2, 
                    left: 0, 
                    right: 0, 
                    height: '2px', 
                    background: 'var(--brand-accent)',
                    borderRadius: '2px'
                  }} 
                />
              )}
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            onClick={toggleLang}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'transparent',
              color: isScrolled ? 'var(--brand-primary)' : 'white',
              fontWeight: 800,
              fontSize: '0.7rem',
              letterSpacing: '1px',
              cursor: 'pointer',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '10px',
              transition: 'all 0.3s ease'
            }}
          >
            <Globe size={14} />
            {i18n.language.toUpperCase()}
          </button>
          
          <Link 
            to="/login"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.8rem 1.8rem',
              borderRadius: '100px',
              backgroundColor: isScrolled ? 'var(--brand-primary)' : 'rgba(255, 255, 255, 0.15)',
              color: isScrolled ? 'var(--brand-accent)' : 'white',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              textDecoration: 'none',
              transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
              boxShadow: isScrolled ? '0 10px 20px rgba(39, 71, 82, 0.2)' : 'none'
            }}
          >
            <User size={14} />
            {t('nav.login')}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="mobile-toggle"
        onClick={() => setIsMobileMenuOpen(true)}
        style={{ 
          display: 'none', 
          background: isScrolled ? 'var(--brand-primary)' : 'rgba(255,255,255,0.1)', 
          border: 'none', 
          color: isScrolled ? 'var(--brand-accent)' : 'white', 
          width: '45px',
          height: '45px',
          borderRadius: '14px',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
      >
        <Menu size={24} />
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100vh',
              background: 'var(--brand-primary)',
              zIndex: 2000,
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
              <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-1px' }}>MINT LUXE <span style={{ color: 'var(--brand-accent)', fontWeight: 400 }}>AUTO</span></span>
              <button onClick={() => setIsMobileMenuOpen(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', width: '45px', height: '45px', borderRadius: '12px' }}>
                <X size={24} />
              </button>
            </header>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ 
                    color: 'white', 
                    fontSize: '2.5rem', 
                    fontWeight: 800, 
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    letterSpacing: '-1.5px'
                  }}
                >
                  {link.name}
                  <ChevronRight size={32} color="var(--brand-accent)" />
                </Link>
              ))}
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />
              <button 
                onClick={toggleLang}
                style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '1rem', padding: 0 }}
              >
                <Globe size={20} /> {i18n.language === 'en' ? 'FRANÇAIS' : 'ENGLISH'}
              </button>
              <Link 
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ 
                  marginTop: '2rem',
                  padding: '1.25rem',
                  borderRadius: '20px',
                  background: 'var(--brand-accent)',
                  color: 'var(--brand-primary)',
                  textAlign: 'center',
                  fontWeight: 900,
                  fontSize: '1.1rem',
                  textDecoration: 'none',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}
              >
                {t('nav.login')}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link-text:hover { color: var(--brand-accent); }
        @media (max-width: 1024px) {
          nav { width: calc(100% - 3rem) !important; padding: 1rem 2rem !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; align-items: center; justify-content: center; }
          nav { 
            width: calc(100% - 2rem) !important; 
            padding: 0.8rem 1.25rem !important; 
            top: 0.75rem !important; 
            border-radius: 20px !important; 
            background: ${isScrolled ? 'rgba(255,255,255,0.95)' : 'rgba(39, 71, 82, 0.6)'} !important; 
            backdrop-filter: blur(20px) !important; 
          }
          span[style*="color: white"] { color: ${isScrolled ? 'var(--brand-primary)' : 'white'} !important; }
        }
        @media (max-width: 640px) {
          nav { 
            width: 94% !important;
            padding: 0.7rem 1rem !important;
          }
          span[style*="font-size: 1.25rem"] { font-size: 1.05rem !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
