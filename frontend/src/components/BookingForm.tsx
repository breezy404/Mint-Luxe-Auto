import React, { useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Button from './Button';
import { useTranslation } from 'react-i18next';

interface BookingFormProps {
  carId: number;
  carName: string;
  onSuccess?: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ carId, carName, onSuccess }) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/bookings', {
        carId,
        ...formData
      });
      toast.success(t('booking.success', { carName }));
      if (onSuccess) onSuccess();
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || t('booking.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '1rem',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-light)',
    borderRadius: '12px',
    color: 'var(--brand-primary)',
    outline: 'none',
    fontWeight: 500,
    fontSize: '0.95rem'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '0.6rem',
    color: 'var(--brand-primary)',
    fontSize: '0.85rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '1px'
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '1rem 0' }}>
      <div>
        <label style={labelStyle}>{t('contact.fullName')}</label>
        <input 
          required
          type="text" 
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          style={inputStyle} 
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div>
          <label style={labelStyle}>{t('contact.email')}</label>
          <input 
            required
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            style={inputStyle} 
          />
        </div>
        <div>
          <label style={labelStyle}>{t('contact.phone')}</label>
          <input 
            required
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            style={inputStyle} 
          />
        </div>
      </div>
      <div>
        <label style={labelStyle}>{t('booking.preferredDate')}</label>
        <input 
          required
          type="date" 
          name="date"
          value={formData.date}
          onChange={handleChange}
          style={inputStyle} 
        />
      </div>
      <div>
        <label style={labelStyle}>{t('contact.message')} ({t('common.optional')})</label>
        <textarea 
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Special requirements or questions..."
          style={{ ...inputStyle, resize: 'none' }} 
        />
      </div>
      <div style={{ marginTop: '1rem' }}>
        <Button primary className="w-full">
          {loading ? t('booking.sending') : t('booking.confirmButton')}
        </Button>
      </div>
    </form>
  );
};

export default BookingForm;
