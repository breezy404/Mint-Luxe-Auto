import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Eye, EyeOff, ShieldCheck, ArrowLeft } from 'lucide-react';
import api from '../utils/api';
import Button from '../components/Button';
import toast from 'react-hot-toast';

import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already logged in
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      login(response.data.token, response.data.user);
      toast.success('Welcome back, ' + response.data.user.name);
      navigate('/admin');
    } catch (error: any) {
      console.error(error);
      const errorMessage = error.response?.data?.error || 'Login failed. Please check your credentials.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      padding: '1.5rem',
      background: 'var(--bg-secondary)',
      position: 'relative',
      overflow: 'hidden',
      zIndex: 10,
      pointerEvents: 'auto'
    }}>
      {/* Background Motifs */}
      <div style={{ position: 'absolute', top: '-15%', left: '-10%', width: '50%', height: '50%', background: 'radial-gradient(circle, rgba(39, 71, 82, 0.08) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-15%', right: '-10%', width: '50%', height: '50%', background: 'radial-gradient(circle, rgba(254, 234, 149, 0.08) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ width: '100%', maxWidth: '460px', position: 'relative', zIndex: 2 }}
      >
        <div style={{ 
          background: 'white', 
          padding: 'clamp(2rem, 5vw, 4rem)', 
          borderRadius: '40px', 
          boxShadow: '0 40px 100px -20px rgba(39, 71, 82, 0.15)', 
          border: '1px solid rgba(255,255,255,0.8)' 
        }}>
          <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              style={{ 
                background: 'var(--brand-primary)', 
                width: '70px', 
                height: '70px', 
                borderRadius: '22px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                color: 'var(--brand-accent)',
                boxShadow: '0 15px 30px rgba(39, 71, 82, 0.2)'
              }}
            >
              <ShieldCheck size={36} />
            </motion.div>
            <h1 style={{ color: 'var(--brand-primary)', margin: 0, fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-1px' }}>Admin Portal</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 600, letterSpacing: '0.5px' }}>AUTHENTICATED ACCESS ONLY</p>
          </header>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.6rem', color: 'var(--brand-primary)', fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--brand-primary)', opacity: 0.4 }} />
                <input 
                  required
                  type="email" 
                  placeholder="admin@mintluxe.auto"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '14px', color: 'var(--brand-primary)', outline: 'none', fontWeight: 600, fontSize: '0.95rem' }} 
                />
              </div>
            </div>
            
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.6rem', color: 'var(--brand-primary)', fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Secret Key</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--brand-primary)', opacity: 0.4 }} />
                <input 
                  required
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '1rem 3.5rem 1rem 3.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '14px', color: 'var(--brand-primary)', outline: 'none', fontWeight: 600, fontSize: '0.95rem' }} 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: 'var(--brand-primary)', opacity: 0.4, cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <Button primary className="w-full">
                {loading ? 'Authorizing...' : 'Enter Dashboard'}
              </Button>
            </div>
          </form>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link to="/" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: '0.3s', textDecoration: 'none' }}>
              <ArrowLeft size={16} /> Back to Website
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
