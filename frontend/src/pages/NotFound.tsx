import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';
import { useTranslation } from 'react-i18next';

const NotFound: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '80vh', 
      textAlign: 'center',
      padding: '2rem',
      background: 'var(--bg-secondary)'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ 
          background: 'white', 
          padding: '4rem', 
          borderRadius: '40px', 
          boxShadow: 'var(--shadow-premium)',
          maxWidth: '500px',
          width: '100%'
        }}
      >
        <div style={{ 
          width: '100px', 
          height: '100px', 
          background: 'rgba(39, 71, 82, 0.05)', 
          borderRadius: '30px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          margin: '0 auto 2rem',
          color: 'var(--brand-primary)'
        }}>
          <Search size={48} />
        </div>
        
        <h1 style={{ color: 'var(--brand-primary)', fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-2px' }}>404</h1>
        <h2 style={{ color: 'var(--brand-primary)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          The exclusive content you are looking for does not exist or has been moved to a new collection.
        </p>
        
        <Button primary href="/">
          <ArrowLeft size={18} />
          Back to Collection
        </Button>
      </motion.div>
    </div>
  );
};

export default NotFound;
