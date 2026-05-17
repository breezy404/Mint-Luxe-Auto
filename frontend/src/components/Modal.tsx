import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 'var(--z-modal)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(0.5rem, 3vw, 1.5rem)' }}>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'absolute', inset: 0, background: 'rgba(39, 71, 82, 0.4)', backdropFilter: 'blur(12px)', zIndex: -1 }}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '540px', 
              padding: 'clamp(1.25rem, 5vw, 2.5rem)', 
              zIndex: 1,
              background: 'white',
              borderRadius: '32px',
              boxShadow: '0 50px 100px -20px rgba(39, 71, 82, 0.2)',
              border: '1px solid rgba(255,255,255,0.7)',
              maxHeight: 'min(90vh, 800px)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ color: 'var(--brand-primary)', margin: 0, fontSize: '1.6rem', fontWeight: 900, letterSpacing: '-1px' }}>{title}</h2>
              <button 
                onClick={onClose} 
                style={{ 
                  background: 'var(--bg-secondary)', 
                  border: 'none', 
                  color: 'var(--brand-primary)', 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(90deg)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(0)'}
              >
                <X size={22} />
              </button>
            </header>
            <div 
              style={{ 
                overflowY: 'auto', 
                paddingRight: '0.5rem',
                flex: 1
              }} 
              className="custom-scrollbar"
            >
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
