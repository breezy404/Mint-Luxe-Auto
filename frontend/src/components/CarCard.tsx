import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Gauge, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface CarCardProps {
  id: number;
  imageUrl: string;
  brand: string;
  model: string;
  price: number;
  mileage?: number;
  year: number;
  category?: string;
}

const CarCard: React.FC<CarCardProps> = ({ id, imageUrl, brand, model, price, mileage = 0, year, category }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.5, cubicBezier: [0.19, 1, 0.22, 1] }}
      style={{ 
        background: 'white', 
        borderRadius: '32px', 
        overflow: 'hidden', 
        boxShadow: 'var(--shadow-premium)',
        border: '1px solid var(--border-light)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Link to={`/cars/${id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            src={imageUrl || 'https://via.placeholder.com/600x400?text=Mint+Luxe+Auto'} 
            alt={`${brand} ${model}`} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div 
            className="glass"
            style={{
              position: 'absolute',
              top: '1.25rem',
              left: '1.25rem',
              color: 'var(--brand-primary)',
              padding: '0.4rem 1rem',
              borderRadius: '100px',
              fontSize: '0.7rem',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              boxShadow: '0 8px 32px rgba(39, 71, 82, 0.1)',
              border: '1px solid rgba(255,255,255,0.4)'
            }}
          >
            {category === 'new' ? t('carDetails.brandNew') : t('carDetails.certified')}
          </div>
        </div>

        <div style={{ padding: '2.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
            <div style={{ flex: 1 }}>
              <p style={{ color: 'var(--brand-accent)', background: 'var(--brand-primary)', display: 'inline-block', padding: '0.1rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.5rem' }}>
                {brand}
              </p>
              <h3 style={{ margin: 0, color: 'var(--brand-primary)', fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
                {model}
              </h3>
            </div>
            <div style={{ 
              width: '45px', 
              height: '45px', 
              borderRadius: '14px', 
              background: 'var(--bg-secondary)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'var(--brand-primary)',
              transition: '0.3s'
            }}>
              <ArrowUpRight size={22} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', margin: '1.5rem 0', padding: '1rem 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600 }}>
              <Calendar size={16} />
              {year}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600 }}>
              <Gauge size={16} />
              {mileage.toLocaleString()} km
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Starting at</span>
              <span style={{ color: 'var(--brand-primary)', fontWeight: 900, fontSize: '1.75rem', lineHeight: 1 }}>
                ${price.toLocaleString()}
              </span>
            </div>
            <span style={{ 
              color: 'var(--brand-primary)', 
              fontSize: '0.75rem', 
              fontWeight: 800, 
              letterSpacing: '1px', 
              textTransform: 'uppercase',
              paddingBottom: '2px',
              borderBottom: '2px solid var(--brand-accent)'
            }}>
              {t('common.viewDetails')}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CarCard;
