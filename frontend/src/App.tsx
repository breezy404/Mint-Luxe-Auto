import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import './i18n';
import { Toaster } from 'react-hot-toast';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Inventory = lazy(() => import('./pages/Inventory'));
const CarDetails = lazy(() => import('./pages/CarDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

const LoadingFallback = () => (
  <div style={{ height: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-secondary)' }}>
    <div className="loader"></div>
  </div>
);

function AppContent() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  const isLoginPage = location.pathname === '/login';
  const hideNavFooter = isAdminPath || isLoginPage;

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      {!hideNavFooter && <Navbar />}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/cars/:id" element={<CarDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute adminOnly>
                <ErrorBoundary fallback={
                  <div style={{ padding: '4rem', textAlign: 'center', background: 'var(--bg-secondary)', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                    <h2 style={{ color: 'var(--brand-primary)', fontSize: '2rem', fontWeight: 900 }}>Admin Portal Error</h2>
                    <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>A localized error occurred in the management portal.</p>
                    <button onClick={() => window.location.reload()} style={{ padding: '0.8rem 2rem', background: 'var(--brand-primary)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 700 }}>Reload Portal</button>
                  </div>
                }>
                  <AdminDashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } 
          />

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!hideNavFooter && <Footer />}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'var(--brand-primary)',
            color: 'white',
            borderRadius: '16px',
            padding: '1rem 1.5rem',
            fontSize: '0.95rem',
            fontWeight: 600,
            boxShadow: 'var(--shadow-premium)',
            border: '1px solid rgba(255,255,255,0.1)'
          },
          success: {
            iconTheme: {
              primary: 'var(--brand-accent)',
              secondary: 'var(--brand-primary)',
            },
          },
        }}
      />
    </div>
  );
}

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Suspense fallback={<LoadingFallback />}>
            <AppContent />
          </Suspense>
        </Router>
      </AuthProvider>
      <style>{`
        .loader { 
          border: 4px solid rgba(39, 71, 82, 0.1); 
          border-top: 4px solid var(--brand-primary); 
          border-radius: 50%; 
          width: 50px; 
          height: 50px; 
          animation: spin 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite; 
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: var(--bg-secondary); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-light); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: var(--brand-primary); }
      `}</style>
    </ErrorBoundary>
  );
}

export default App;

