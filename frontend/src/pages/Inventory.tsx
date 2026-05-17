import React, { useEffect, useState } from 'react';
import CarCard from '../components/CarCard';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, LayoutGrid, List, AlertCircle, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

interface Car {
  id: number;
  brand: string;
  model: string;
  price: number;
  year: number;
  mileage?: number;
  category: string;
  images: { url: string }[];
}

const Inventory: React.FC = () => {
  const { t } = useTranslation();
  const [cars, setCars] = useState<Car[]>([]);
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const fetchCars = () => {
    setLoading(true);
    setError(false);
    api.get('/cars')
      .then(res => {
        setCars(res.data);
        setFilteredCars(res.data);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        toast.error(t('admin.loadCarsError'));
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    let result = cars.filter(car => 
      (car.brand.toLowerCase().includes(search.toLowerCase()) || 
       car.model.toLowerCase().includes(search.toLowerCase())) &&
      (category === 'all' || car.category === category)
    );

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') result.sort((a, b) => b.year - a.year);

    setFilteredCars(result);
  }, [search, category, sortBy, cars]);

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="inventory-header" style={{ background: 'var(--brand-primary)', padding: '6rem 4rem 10rem', color: 'white', textAlign: 'center' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-2px' }}
          >
            {t('inventory.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(1rem, 2vw, 1.25rem)', maxWidth: '700px', margin: '0 auto' }}
          >
            {t('inventory.subtitle')}
          </motion.p>
        </div>
      </div>

      <main className="container" style={{ marginTop: '-5rem', paddingBottom: '8rem' }}>
        {/* Filter Toolbar */}
        <section className="filter-toolbar" style={{ 
          padding: '1.25rem', 
          marginBottom: '3rem', 
          display: 'flex', 
          gap: '1rem', 
          flexWrap: 'wrap',
          alignItems: 'center',
          backgroundColor: 'white',
          borderRadius: '24px',
          boxShadow: 'var(--shadow-premium)',
          border: '1px solid var(--border-light)',
          position: 'relative',
          zIndex: 10
        }}>
          <div style={{ position: 'relative', flex: '1 1 300px', minWidth: '250px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--brand-primary)', opacity: 0.4 }} />
            <input 
              type="text" 
              placeholder={t('inventory.searchPlaceholder')} 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '1rem 1rem 1rem 3.5rem', 
                background: 'var(--bg-secondary)', 
                border: 'none', 
                borderRadius: '16px', 
                color: 'var(--brand-primary)',
                fontWeight: 600,
                outline: 'none',
                fontSize: '0.95rem'
              }} 
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flex: '1 1 auto', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              style={{ 
                flex: '1 1 auto',
                minWidth: '150px',
                padding: '1rem 1.5rem', 
                borderRadius: '16px', 
                border: '1px solid var(--border-light)',
                background: 'white',
                color: 'var(--brand-primary)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                outline: 'none',
                appearance: 'none',
                backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                backgroundSize: '1em'
              }}
            >
              <option value="all">{t('inventory.allCategories')}</option>
              <option value="new">{t('inventory.newArrivals')}</option>
              <option value="used">{t('inventory.preOwned')}</option>
            </select>

            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              style={{ 
                flex: '1 1 auto',
                minWidth: '150px',
                padding: '1rem 1.5rem', 
                borderRadius: '16px', 
                border: '1px solid var(--border-light)',
                background: 'white',
                color: 'var(--brand-primary)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                outline: 'none',
                appearance: 'none',
                backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                backgroundSize: '1em'
              }}
            >
              <option value="newest">{t('inventory.newest')}</option>
              <option value="price-low">{t('inventory.priceLowHigh')}</option>
              <option value="price-high">{t('inventory.priceHighLow')}</option>
            </select>
          </div>
        </section>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2.5rem' }}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="skeleton" style={{ height: '420px', borderRadius: '32px' }}></div>
            ))}
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '6rem 2rem', background: 'white', borderRadius: '40px', boxShadow: 'var(--shadow-premium)', border: '1px solid var(--border-light)' }}>
            <AlertCircle size={64} style={{ color: '#f87171', marginBottom: '1.5rem', opacity: 0.8 }} />
            <h2 style={{ fontSize: '2rem', color: 'var(--brand-primary)', marginBottom: '1rem', fontWeight: 900, letterSpacing: '-1px' }}>Unable to Load Collection</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>We're experiencing a temporary connection issue. Please try again.</p>
            <button 
              onClick={fetchCars}
              style={{ 
                padding: '1.1rem 2.8rem', 
                background: 'var(--brand-primary)', 
                color: 'var(--brand-accent)', 
                border: 'none', 
                borderRadius: '16px', 
                fontWeight: 800, 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(39, 71, 82, 0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <RefreshCw size={18} /> Retry Connection
            </button>
          </div>
        ) : (
          <>
            <motion.div 
              layout
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                gap: '2.5rem' 
              }}
            >
              <AnimatePresence>
                {filteredCars.map(car => (
                  <CarCard 
                    key={car.id}
                    id={car.id}
                    imageUrl={car.images[0]?.url}
                    brand={car.brand}
                    model={car.model}
                    price={car.price}
                    mileage={car.mileage}
                    year={car.year}
                    category={car.category}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredCars.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ 
                  textAlign: 'center', 
                  padding: '10rem 2rem', 
                  background: 'white', 
                  borderRadius: '40px', 
                  boxShadow: 'var(--shadow-premium)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div style={{ width: '100px', height: '100px', background: 'var(--bg-secondary)', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2.5rem', color: 'var(--brand-primary)', opacity: 0.3 }}>
                  <Search size={48} />
                </div>
                <h2 style={{ fontSize: '2.5rem', color: 'var(--brand-primary)', marginBottom: '1rem', fontWeight: 900, letterSpacing: '-1.5px' }}>{t('inventory.noResults')}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', fontWeight: 500 }}>{t('inventory.tryAdjusting')}</p>
                <button 
                  onClick={() => { setSearch(''); setCategory('all'); }}
                  style={{ marginTop: '3rem', background: 'transparent', border: 'none', color: 'var(--brand-primary)', fontWeight: 800, textDecoration: 'underline', cursor: 'pointer', fontSize: '1.1rem' }}
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </>
        )}
      </main>

      <style>{`
        @media (max-width: 768px) {
          main { margin-top: -3rem !important; padding-bottom: 6rem !important; }
          .inventory-header { padding: 4rem 1.5rem 8rem !important; }
          .filter-toolbar { padding: 1rem !important; border-radius: 20px !important; margin-bottom: 2rem !important; }
        }
        @media (max-width: 640px) {
          .filter-toolbar { flex-direction: column; align-items: stretch !important; }
          .filter-toolbar > div:last-child { justify-content: stretch !important; width: 100%; }
          .filter-toolbar select { flex: 1; }
        }
      `}</style>
    </div>
  );
};

export default Inventory;
