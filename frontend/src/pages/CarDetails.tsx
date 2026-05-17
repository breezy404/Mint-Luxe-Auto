import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Calendar, Gauge, Fuel, Shield, MessageSquare, ArrowRight, Share2, Info } from 'lucide-react';
import api from '../utils/api';
import Button from '../components/Button';
import Modal from '../components/Modal';
import BookingForm from '../components/BookingForm';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage?: number;
  engine: string;
  category: string;
  description: string;
  images: { url: string }[];
}

const CarDetails: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get(`/cars/${id}`)
      .then(res => setCar(res.data))
      .catch(err => {
        console.error(err);
        toast.error(t('carDetails.notFound'));
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${car?.brand} ${car?.model}`,
        text: `Check out this ${car?.year} ${car?.brand} ${car?.model} at Mint Luxe Auto.`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  if (loading) return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: '100vh', padding: '10rem 2rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
        <div className="skeleton" style={{ height: '500px', borderRadius: '32px' }}></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="skeleton" style={{ height: '40px', width: '40%' }}></div>
          <div className="skeleton" style={{ height: '80px', width: '80%' }}></div>
          <div className="skeleton" style={{ height: '200px' }}></div>
        </div>
      </div>
    </div>
  );

  if (!car) return (
    <div style={{ textAlign: 'center', padding: '12rem 2rem', background: 'var(--bg-secondary)', minHeight: '100vh' }}>
      <div style={{ width: '100px', height: '100px', background: 'rgba(39, 71, 82, 0.05)', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2.5rem', color: 'var(--brand-primary)' }}>
        <Info size={48} />
      </div>
      <h2 style={{ fontSize: '2.5rem', color: 'var(--brand-primary)', marginBottom: '1.5rem', fontWeight: 900, letterSpacing: '-1.5px' }}>{t('carDetails.notFound')}</h2>
      <Button primary href="/inventory">{t('carDetails.back')}</Button>
    </div>
  );

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Top Bar */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--border-light)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/inventory" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--brand-primary)', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
            <ChevronLeft size={18} /> {t('carDetails.back')}
          </Link>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
             <button 
              onClick={handleShare}
              style={{ background: 'var(--bg-secondary)', border: 'none', color: 'var(--brand-primary)', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
             >
              <Share2 size={18} />
             </button>
          </div>
        </div>
      </div>

      <main className="container" style={{ paddingTop: '3rem' }}>
        <div className="car-details-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '5rem', alignItems: 'start' }}>
          {/* Left: Interactive Gallery */}
          <section style={{ width: '100%', minWidth: 0 }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ 
                height: 'clamp(300px, 60vh, 650px)', 
                borderRadius: '32px', 
                overflow: 'hidden', 
                marginBottom: '1.25rem', 
                position: 'relative',
                boxShadow: 'var(--shadow-premium)',
                border: '1px solid var(--border-light)',
                background: 'white'
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  src={car.images[activeImage]?.url || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop'} 
                  alt={car.model} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </AnimatePresence>
              
              {car.images.length > 1 && (
                <div 
                  className="glass"
                  style={{ 
                    position: 'absolute', 
                    bottom: '1.5rem', 
                    right: '1.5rem', 
                    padding: '0.6rem 1.2rem', 
                    borderRadius: '100px', 
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: 'var(--brand-primary)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(255,255,255,0.4)'
                  }}
                >
                  {activeImage + 1} <span style={{ opacity: 0.2, margin: '0 0.4rem' }}>/</span> {car.images.length}
                </div>
              )}
            </motion.div>

            <div className="thumb-container custom-scrollbar" style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.75rem' }}>
              {car.images.map((img, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveImage(idx)}
                  style={{ 
                    flex: '0 0 120px',
                    height: '80px', 
                    cursor: 'pointer', 
                    borderRadius: '16px', 
                    overflow: 'hidden',
                    border: activeImage === idx ? '3px solid var(--brand-accent)' : '3px solid white',
                    boxShadow: activeImage === idx ? '0 10px 20px rgba(39, 71, 82, 0.1)' : 'none',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <img src={img.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>
              ))}
            </div>
          </section>

          {/* Right: Premium Specs & Action */}
          <section className="car-info-section">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <header style={{ marginBottom: '2.5rem' }}>
                <span style={{ 
                  color: 'var(--brand-accent)', 
                  background: 'var(--brand-primary)',
                  fontWeight: 800, 
                  letterSpacing: '2px', 
                  textTransform: 'uppercase', 
                  fontSize: '0.7rem',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '6px',
                  display: 'inline-block',
                  marginBottom: '1rem'
                }}>
                  {car.brand}
                </span>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--brand-primary)', fontWeight: 900, marginBottom: '0.75rem', letterSpacing: '-2px', lineHeight: 1.1 }}>
                  {car.model}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--brand-primary)' }}>
                    ${car.price.toLocaleString()}
                  </span>
                  <div style={{ height: '30px', width: '1px', background: 'var(--border-light)' }} />
                  <span style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>{t('carDetails.msrp')}</span>
                </div>
              </header>

              {/* Spec Grid */}
              <div className="spec-grid" style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(2, 1fr)', 
                gap: '1rem', 
                marginBottom: '3rem'
              }}>
                {[
                  { icon: <Calendar />, label: t('carDetails.year'), value: car.year },
                  { icon: <Gauge />, label: t('carDetails.mileage'), value: `${(car.mileage || 0).toLocaleString()} km` },
                  { icon: <Fuel />, label: t('carDetails.engine'), value: car.engine },
                  { icon: <Shield />, label: t('carDetails.category'), value: car.category === 'new' ? t('carDetails.brandNew') : t('carDetails.certified') }
                ].map((spec, i) => (
                  <div key={i} style={{ 
                    background: 'white', 
                    padding: '1.25rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem',
                    borderRadius: '20px',
                    border: '1px solid var(--border-light)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{ 
                      width: '40px', 
                      height: '40px', 
                      background: 'var(--bg-secondary)', 
                      borderRadius: '10px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      color: 'var(--brand-primary)' 
                    }}>
                      {React.cloneElement(spec.icon as React.ReactElement, { size: 18 })}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{spec.label}</div>
                      <div style={{ fontWeight: 800, color: 'var(--brand-primary)', fontSize: '0.95rem' }}>{spec.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '3.5rem' }}>
                <h3 style={{ color: 'var(--brand-primary)', marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.5px' }}>{t('carDetails.description')}</h3>
                <p style={{ color: 'var(--brand-primary)', opacity: 0.8, lineHeight: 1.7, fontSize: '1.05rem', fontWeight: 500 }}>{car.description}</p>
              </div>

              <div className="action-buttons" style={{ display: 'flex', gap: '1rem' }}>
                <Button primary className="flex-1" onClick={() => setIsModalOpen(true)}>
                  <span style={{ fontSize: '1rem', fontWeight: 800 }}>{t('carDetails.bookTestDrive')}</span>
                  <ArrowRight size={20} />
                </Button>
                <button 
                  onClick={() => window.location.href='/contact'}
                  style={{ 
                    width: '60px', 
                    height: '60px', 
                    borderRadius: '18px', 
                    border: '2.5px solid var(--brand-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-primary)',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: '0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-secondary)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <MessageSquare size={24} />
                </button>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={t('booking.modalTitle')}
      >
        <BookingForm 
          carId={car.id} 
          carName={`${car.brand} ${car.model}`} 
          onSuccess={() => setIsModalOpen(false)} 
        />
      </Modal>

      <style>{`
        .thumb-container::-webkit-scrollbar { display: none; }
        @media (max-width: 1024px) {
          .car-details-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          main.container { padding-top: 1.5rem !important; }
        }
        @media (max-width: 768px) {
          .car-info-section { padding-top: 0.5rem; }
          .spec-grid { grid-template-columns: 1fr 1fr !important; gap: 0.75rem !important; }
          h1 { font-size: 2.2rem !important; margin-bottom: 0.5rem !important; }
          .action-buttons {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            padding: 1rem 1.25rem 1.5rem;
            z-index: var(--z-nav);
            box-shadow: 0 -10px 40px rgba(0,0,0,0.08);
            border-top: 1px solid var(--border-light);
            border-radius: 24px 24px 0 0;
          }
        }
        @media (max-width: 480px) {
          .spec-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default CarDetails;
