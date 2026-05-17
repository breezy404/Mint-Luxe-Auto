import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  primary?: boolean;
  href?: string;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, primary = true, href, className = '' }) => {
  const baseStyle: React.CSSProperties = {
    padding: '0.9rem 2.2rem',
    borderRadius: '100px',
    fontWeight: 600,
    fontSize: '0.95rem',
    letterSpacing: '0.5px',
    background: primary ? 'var(--brand-primary)' : 'white',
    color: primary ? 'var(--brand-accent)' : 'var(--brand-primary)',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    boxShadow: primary ? '0 10px 20px -5px rgba(39, 71, 82, 0.2)' : '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
    border: primary ? 'none' : '1px solid var(--border-light)',
  };

  const buttonContent = (
    <motion.button
      whileHover={{ y: -4, scale: 1.02, boxShadow: '0 20px 40px -10px rgba(39, 71, 82, 0.3)' }}
      whileTap={{ scale: 0.98 }}
      style={baseStyle}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return (
      <Link to={href} style={{ textDecoration: 'none' }}>
        {buttonContent}
      </Link>
    );
  }
  return buttonContent;
};

export default Button;
