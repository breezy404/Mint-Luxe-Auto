import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Car as CarIcon, BookOpen, Settings, LogOut, Plus, Trash2, Edit3, CheckCircle, Clock, XCircle, ChevronRight, Upload, X, Menu } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';


// --- Sub-components ---

const AdminCars = () => {
  const { t } = useTranslation();
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    brand: '', model: '', year: new Date().getFullYear(), price: '', mileage: '', engine: '', category: 'new', description: ''
  });
  const [files, setFiles] = useState<File[]>([]);

  const fetchCars = async () => {
    setLoading(true);
    try {
      const res = await api.get('/cars');
      // Handle both old direct array and new structured { success, data } format
      const carData = res.data?.data || res.data;
      setCars(Array.isArray(carData) ? carData : []);
    } catch (err: any) {
      console.error('[ADMIN] Load cars error:', err.message);
      toast.error(t('admin.loadCarsError') || 'Failed to load cars');
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCars(); }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', color: 'var(--brand-primary)' }}>
        <div className="loader"></div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value.toString()));
    files.forEach(file => data.append('images', file));

    try {
      await api.post('/cars', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Vehicle added successfully');
      setIsModalOpen(false);
      setFormData({ brand: '', model: '', year: new Date().getFullYear(), price: '', mileage: '', engine: '', category: 'new', description: '' });
      setFiles([]);
      fetchCars();
    } catch (err) {
      toast.error('Failed to add vehicle');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm(t('admin.deleteConfirm'))) return;
    try {
      await api.delete(`/cars/${id}`);
      toast.success(t('admin.carDeleted'));
      fetchCars();
    } catch (err) {
      toast.error(t('admin.deleteCarError'));
    }
  };

  return (
    <>
    <div className="fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h2 style={{ color: 'var(--brand-primary)', margin: 0, fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-1px' }}>{t('admin.vehicleInventory')}</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>Manage your luxury collection</p>
        </div>
        <Button primary onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> {t('admin.addNew')}
        </Button>
      </header>

      <div style={{ 
        background: 'white', 
        borderRadius: '32px', 
        boxShadow: 'var(--shadow-premium)', 
        border: '1px solid var(--border-light)',
        overflow: 'hidden'
      }}>
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '850px' }}>
            <thead style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
              <tr>
                <th style={{ padding: '1.5rem 2rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tableVehicle')}</th>
                <th style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tableYear')}</th>
                <th style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tablePrice')}</th>
                <th style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Mileage</th>
                <th style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tableCategory')}</th>
                <th style={{ padding: '1.5rem 2rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'right' }}>{t('admin.tableActions')}</th>
              </tr>
            </thead>
            <tbody>
              {cars.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontWeight: 600 }}>No vehicles found in the collection.</td>
                </tr>
              ) : (
                cars.map(car => (
                  <motion.tr 
                    key={car.id} 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ borderBottom: '1px solid var(--border-light)', transition: '0.3s' }}
                  >
                    <td style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <img src={car.images?.[0]?.url || 'https://via.placeholder.com/80x50?text=No+Image'} alt="" style={{ width: '80px', height: '50px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--brand-primary)', fontSize: '1.1rem' }}>{car.brand || 'Unknown'}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>{car.model || 'Model'}</div>
                      </div>
                    </td>
                    <td style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 600 }}>{car.year || 'N/A'}</td>
                    <td style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 800, fontSize: '1.1rem' }}>${(car.price || 0).toLocaleString()}</td>
                    <td style={{ padding: '1.5rem', color: 'var(--text-muted)', fontWeight: 600 }}>{(car.mileage || 0).toLocaleString()} km</td>
                    <td style={{ padding: '1.5rem' }}>
                      <span style={{ 
                        padding: '0.4rem 1rem', 
                        borderRadius: '100px', 
                        fontSize: '0.75rem', 
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        background: car.category === 'new' ? 'rgba(39, 71, 82, 0.05)' : 'rgba(254, 234, 149, 0.2)', 
                        color: 'var(--brand-primary)' 
                      }}>
                        {car.category === 'new' ? t('carDetails.brandNew') : t('carDetails.certified')}
                      </span>
                    </td>
                    <td style={{ padding: '1.5rem 2rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <button onClick={() => toast('Edit functionality is coming soon')} style={{ background: 'var(--bg-secondary)', border: 'none', color: 'var(--brand-primary)', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Edit3 size={18} /></button>
                        <button onClick={() => handleDelete(car.id)} style={{ background: 'rgba(248, 113, 113, 0.1)', border: 'none', color: '#f87171', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Vehicle">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="admin-form-grid">
            <div className="form-group">
              <label>Brand</label>
              <input required type="text" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Model</label>
              <input required type="text" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label>Year</label>
              <input required type="number" min="1900" max={new Date().getFullYear() + 1} value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value) || new Date().getFullYear()})} />
            </div>
            <div className="form-group">
              <label>Price ($)</label>
              <input required type="number" min="0" placeholder="0.00" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Mileage (km)</label>
              <input required type="number" min="0" placeholder="0" value={formData.mileage} onChange={e => setFormData({...formData, mileage: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="new">New Arrival</option>
                <option value="used">Pre-Owned</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Engine / Specs</label>
            <input required type="text" placeholder="e.g. 6.5L V12" value={formData.engine} onChange={e => setFormData({...formData, engine: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          
          <div className="form-group">
            <label>Vehicle Images</label>
            <div style={{ border: '2px dashed var(--border-light)', borderRadius: '16px', padding: '2rem', textAlign: 'center', position: 'relative' }}>
              <input type="file" multiple onChange={e => setFiles(Array.from(e.target.files || []))} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
              <Upload size={32} style={{ color: 'var(--brand-primary)', opacity: 0.5, marginBottom: '1rem' }} />
              <p style={{ margin: 0, color: 'var(--text-muted)', fontWeight: 600 }}>Click or drag images to upload</p>
              {files.length > 0 && <p style={{ marginTop: '1rem', color: 'var(--brand-primary)', fontWeight: 700 }}>{files.length} images selected</p>}
            </div>
          </div>

          <Button primary className="w-full">Save Collection Entry</Button>
        </form>
      </Modal>

      <style>{`
        .form-group { display: flex; flex-direction: column; gap: 0.6rem; }
        .form-group label { font-size: 0.75rem; font-weight: 800; color: var(--brand-primary); text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.8; }
        .form-group input, .form-group select, .form-group textarea {
          padding: 1.1rem; border-radius: 16px; border: 1.5px solid var(--border-light); background: var(--bg-secondary); color: var(--brand-primary); font-weight: 600; font-size: 0.95rem; outline: none; transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { 
          border-color: var(--brand-primary); 
          background: white;
          box-shadow: 0 0 0 4px rgba(39, 71, 82, 0.05);
        }
        .form-group input::placeholder { color: var(--text-muted); opacity: 0.5; }

        .admin-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        
        @media (max-width: 640px) {
          .admin-form-grid { grid-template-columns: 1fr; }
          .fade-in header { flex-direction: column; align-items: flex-start !important; gap: 1rem; }
          .fade-in header button { width: 100%; }
        }
      `}</style>
    </>
  );
};

const AdminBookings = () => {
  const { t } = useTranslation();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings');
      const bookingData = res.data?.data || res.data;
      setBookings(Array.isArray(bookingData) ? bookingData : []);
    } catch (err: any) {
      console.error('[ADMIN] Load bookings error:', err.message);
      toast.error(t('admin.loadBookingsError') || 'Failed to load bookings');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', color: 'var(--brand-primary)' }}>
        <div className="loader"></div>
      </div>
    );
  }

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.put(`/bookings/${id}`, { status });
      toast.success(t('admin.statusUpdated'));
      fetchBookings();
    } catch (err) {
      toast.error(t('admin.updateStatusError'));
    }
  };

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '3rem' }}>
        <h2 style={{ color: 'var(--brand-primary)', margin: 0, fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-1px' }}>{t('admin.bookingRequests')}</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>Customer inquiries and test drive requests</p>
      </header>

      <div style={{ 
        background: 'white', 
        borderRadius: '32px', 
        boxShadow: 'var(--shadow-premium)', 
        border: '1px solid var(--border-light)',
        overflow: 'hidden'
      }}>
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '850px' }}>
          <thead style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
            <tr>
              <th style={{ padding: '1.5rem 2rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tableCustomer')}</th>
              <th style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tableVehicle')}</th>
              <th style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tableDate')}</th>
              <th style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('admin.tableStatus')}</th>
              <th style={{ padding: '1.5rem 2rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'right' }}>{t('admin.tableActions')}</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontWeight: 600 }}>No booking requests found.</td>
              </tr>
            ) : (
              bookings.map(b => (
                <tr key={b.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '1.5rem 2rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--brand-primary)', fontSize: '1.1rem' }}>{b.name || 'Anonymous'}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>{b.email || b.phone || 'No contact info'}</div>
                  </td>
                  <td style={{ padding: '1.5rem', color: 'var(--brand-primary)', fontWeight: 600 }}>{b.car?.brand || 'N/A'} {b.car?.model || ''}</td>
                  <td style={{ padding: '1.5rem', color: 'var(--text-muted)', fontWeight: 500 }}>{new Date(b.date || b.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</td>
                <td style={{ padding: '1.5rem' }}>
                  <div style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    padding: '0.4rem 1rem',
                    borderRadius: '100px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    textTransform: 'capitalize',
                    background: b.status === 'confirmed' ? 'rgba(74, 222, 128, 0.1)' : b.status === 'cancelled' ? 'rgba(248, 113, 113, 0.1)' : 'rgba(254, 234, 149, 0.2)',
                    color: b.status === 'confirmed' ? '#16a34a' : b.status === 'cancelled' ? '#dc2626' : 'var(--brand-primary)' 
                  }}>
                    {b.status === 'confirmed' ? <CheckCircle size={14} /> : b.status === 'cancelled' ? <XCircle size={14} /> : <Clock size={14} />}
                    {b.status === 'confirmed' ? t('admin.statusConfirmed') : b.status === 'cancelled' ? t('admin.statusCancelled') : t('admin.statusPending')}
                  </div>
                </td>
                <td style={{ padding: '1.5rem 2rem', textAlign: 'right' }}>
                  <select 
                    value={b.status} 
                    onChange={(e) => updateStatus(b.id, e.target.value)}
                    style={{ 
                      background: 'var(--bg-secondary)', 
                      color: 'var(--brand-primary)', 
                      border: '1px solid var(--border-light)', 
                      padding: '0.6rem 1rem', 
                      borderRadius: '12px', 
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      outline: 'none'
                    }}
                  >
                    <option value="pending">{t('admin.statusPending')}</option>
                    <option value="confirmed">{t('admin.statusConfirmed')}</option>
                    <option value="cancelled">{t('admin.statusCancelled')}</option>
                  </select>
                </td>
              </tr>
            )))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
};

const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close sidebar on route change
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  // Lock scroll when mobile sidebar is open
  useEffect(() => {
    if (isSidebarOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isSidebarOpen]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navItems = [
    { label: t('admin.cars'), path: '/admin/cars', icon: <CarIcon size={20} /> },
    { label: t('admin.bookings'), path: '/admin/bookings', icon: <BookOpen size={20} /> },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-secondary)', position: 'relative' }}>
      {/* Mobile Header */}
      <div className="admin-mobile-header" style={{ 
        display: 'none',
        background: 'white',
        padding: '1rem 1.5rem',
        borderBottom: '1px solid var(--border-light)',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 'var(--z-admin-header)'
      }}>
        <div style={{ color: 'var(--brand-primary)', fontWeight: 900, fontSize: '1rem', letterSpacing: '-0.5px' }}>
          MINT LUXE <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>PORTAL</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          style={{ background: 'var(--brand-primary)', color: 'white', border: 'none', padding: '0.6rem', borderRadius: '10px', display: 'flex' }}
        >
          <Menu size={20} />
        </button>
      </div>

      <div style={{ display: 'flex' }}>
        {/* Sidebar Backdrop */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              style={{ 
                position: 'fixed', 
                inset: 0, 
                background: 'rgba(39, 71, 82, 0.4)', 
                backdropFilter: 'blur(8px)', 
                zIndex: 'var(--z-backdrop)' 
              }}
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside 
          className="glass-dark admin-sidebar"
          style={{ 
            width: '300px', 
            padding: '2.5rem 1.5rem', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '3rem',
            position: 'sticky',
            top: 0,
            height: '100vh',
            zIndex: 'var(--z-admin-sidebar)',
            border: 'none',
            borderRadius: 0
          }}
        >
        <div style={{ padding: '0 1rem' }}>
          <div style={{ color: 'white', fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-1px' }}>
            MINT LUXE <span style={{ color: 'var(--brand-accent)', fontWeight: 400 }}>PORTAL</span>
          </div>
          <div style={{ height: '2px', width: '30px', background: 'var(--brand-accent)', marginTop: '0.5rem' }} />
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map(item => {
            const isActive = location.pathname.includes(item.path);
            return (
              <Link 
                key={item.path}
                to={item.path} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '1rem 1.25rem', 
                  borderRadius: '14px', 
                  color: isActive ? 'var(--brand-primary)' : 'rgba(255,255,255,0.6)',
                  background: isActive ? 'var(--brand-accent)' : 'transparent',
                  textDecoration: 'none',
                  transition: 'all 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  boxShadow: isActive ? '0 10px 20px rgba(0,0,0,0.1)' : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ opacity: isActive ? 1 : 0.7 }}>{item.icon}</div>
                  {item.label}
                </div>
                {isActive && <motion.div layoutId="active-indicator"><ChevronRight size={16} /></motion.div>}
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: 'auto', padding: '0 0.5rem' }}>
          <button 
            onClick={handleLogout}
            style={{ 
              width: '100%',
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem', 
              padding: '1.1rem 1.25rem', 
              borderRadius: '14px', 
              color: '#f87171',
              background: 'rgba(248, 113, 113, 0.1)',
              border: '1px solid rgba(248, 113, 113, 0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontWeight: 800,
              fontSize: '0.9rem'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(248, 113, 113, 0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(248, 113, 113, 0.1)'}
          >
            <LogOut size={18} />
            {t('admin.logout')}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: 'clamp(2rem, 5vw, 4rem)', overflowX: 'hidden' }}>
        <Routes>
          <Route path="/" element={<Navigate to="cars" replace />} />
          <Route path="cars" element={<AdminCars />} />
          <Route path="bookings" element={<AdminBookings />} />
        </Routes>
      </main>

      <style>{`
        .admin-sidebar { transition: transform 0.4s cubic-bezier(0.19, 1, 0.22, 1); }
        
        @media (max-width: 1024px) {
          .admin-sidebar { width: 80px !important; padding: 2.5rem 0.75rem !important; align-items: center; }
          .admin-sidebar span, .admin-sidebar div[style*="PORTAL"] span, .admin-sidebar div[style*="active-indicator"] { display: none !important; }
          .admin-sidebar div[style*="PORTAL"] { font-size: 0.8rem !important; text-align: center; }
          .admin-sidebar nav a { justify-content: center !important; padding: 1.25rem !important; }
          .admin-sidebar nav a div div { margin: 0 !important; }
          .admin-sidebar button { justify-content: center !important; padding: 1.25rem !important; }
          .admin-sidebar button span { display: none !important; }
        }

        @media (max-width: 768px) {
          .admin-mobile-header { display: flex !important; }
          .admin-sidebar {
            position: fixed !important;
            left: 0;
            top: 0;
            bottom: 0;
            width: 280px !important;
            transform: ${isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)'};
            z-index: var(--z-admin-sidebar);
            align-items: stretch !important;
            padding: 2.5rem 1.5rem !important;
          }
          .admin-sidebar span, .admin-sidebar div[style*="PORTAL"] span { display: inline !important; }
          .admin-sidebar div[style*="PORTAL"] { font-size: 1.25rem !important; text-align: left !important; }
          .admin-sidebar nav a { justify-content: space-between !important; padding: 1rem 1.25rem !important; }
          .admin-sidebar button { justify-content: flex-start !important; padding: 1.1rem 1.25rem !important; }
          .admin-sidebar button span { display: inline !important; }
          
          main { padding: 1.5rem !important; }
        }

        @media (max-width: 640px) {
          main { padding: 1rem !important; }
          header h2 { font-size: 1.6rem !important; }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
