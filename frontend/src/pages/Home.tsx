import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Button from '../components/Button';
import heroImg from '../assets/showroom_bg.png';
import { ArrowRight, ShieldCheck, Zap, Award } from 'lucide-react';

const Home: React.FC = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <div style={{ background: 'var(--bg-secondary)' }}>
      {/* Hero Section */}
      <section style={{ 
        height: '100vh', 
        position: 'relative', 
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Background Image with Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${heroImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          zIndex: 0,
          transform: 'scale(1.05)',
          filter: 'brightness(0.9)'
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(39, 71, 82, 0.95) 0%, rgba(39, 71, 82, 0.6) 50%, rgba(39, 71, 82, 0.1) 100%)',
          backdropFilter: 'blur(1px)',
          zIndex: 1
        }} />

        <motion.div 
          className="container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ 
            position: 'relative', 
            zIndex: 2, 
            width: '100%'
          }}
        >
          <motion.div variants={itemVariants} style={{ marginBottom: '1.25rem' }}>
            <span style={{ 
              color: 'var(--brand-accent)', 
              fontWeight: 800, 
              fontSize: '0.8rem', 
              letterSpacing: '5px', 
              textTransform: 'uppercase',
              background: 'rgba(254, 234, 149, 0.1)',
              padding: '0.4rem 1rem',
              borderRadius: '6px',
              border: '1px solid rgba(254, 234, 149, 0.2)'
            }}>
              DEFINING THE STANDARD
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} style={{ 
            fontSize: 'clamp(3rem, 10vw, 6rem)', 
            color: 'white', 
            lineHeight: 0.95, 
            fontWeight: 900, 
            marginBottom: '2rem',
            letterSpacing: '-3px'
          }}>
            {t('home.title').split(' ').map((word, i) => (
              <span key={i} style={{ display: 'inline-block', marginRight: '0.3em' }}>{word}</span>
            ))}
          </motion.h1>

          <motion.p variants={itemVariants} style={{ 
            fontSize: 'clamp(1.1rem, 2vw, 1.35rem)', 
            color: 'rgba(255,255,255,0.85)', 
            maxWidth: '650px', 
            marginBottom: '3.5rem',
            lineHeight: 1.6,
            fontWeight: 500
          }}>
            {t('home.subtitle')}
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <Button primary href="/inventory" style={{ padding: '1.25rem 3rem' }}>
              <span style={{ fontSize: '1.05rem', fontWeight: 800 }}>{t('home.ctaView')}</span>
              <ArrowRight size={20} />
            </Button>
            <button 
              onClick={() => window.location.href='/contact'}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '1.25rem 3rem',
                borderRadius: '16px',
                fontSize: '1.05rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.color = 'var(--brand-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = 'white';
              }}
            >
              {t('home.ctaContact')}
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '8rem 0', background: 'white' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', 
            gap: 'clamp(2rem, 5vw, 4rem)' 
          }}>
            {[
              { icon: <Award />, title: 'Premium Selection', desc: 'Hand-picked luxury vehicles from the world\'s most prestigious manufacturers.' },
              { icon: <ShieldCheck />, title: 'Certified Security', desc: 'Every vehicle undergoes a rigorous 200-point inspection by master technicians.' },
              { icon: <Zap />, title: 'Performance First', desc: 'We specialize in vehicles that deliver an unparalleled driving experience.' }
            ].map((feat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{ 
                  width: '90px', 
                  height: '90px', 
                  borderRadius: '28px', 
                  background: 'var(--bg-secondary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 2.5rem',
                  color: 'var(--brand-primary)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.02)'
                }}>
                  {React.cloneElement(feat.icon as React.ReactElement, { size: 36 })}
                </div>
                <h3 style={{ fontSize: '1.6rem', color: 'var(--brand-primary)', marginBottom: '1.25rem', fontWeight: 900, letterSpacing: '-0.5px' }}>{feat.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem', fontWeight: 500 }}>{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          section[style*="height: 100vh"] { height: 85vh !important; }
        }
        @media (max-width: 768px) {
          section[style*="height: 100vh"] { 
            height: auto !important; 
            min-height: 80vh !important; 
            padding: 8rem 0 4rem !important;
          }
          h1 { margin-bottom: 1.5rem !important; }
          .container { padding: 0 1.5rem !important; }
          .hero-cta { flex-direction: column; width: 100%; gap: 1rem !important; }
          .hero-cta button, .hero-cta a { width: 100% !important; text-align: center; justify-content: center; }
        }
      `}</style>
    </div>
  );
};

export default Home;
