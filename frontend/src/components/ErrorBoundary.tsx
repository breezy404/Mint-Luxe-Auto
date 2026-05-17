import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div style={{ 
          height: '100vh', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          background: 'var(--bg-secondary)',
          color: 'var(--brand-primary)',
          textAlign: 'center',
          padding: '2rem'
        }}>
          <h1 style={{ color: 'var(--brand-primary)', fontSize: '3rem', marginBottom: '1rem', fontWeight: 900 }}>Something went wrong.</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontWeight: 500 }}>We apologize for the inconvenience. Our team has been notified.</p>
          <button 
            onClick={() => window.location.href = '/'}
            style={{ 
              padding: '1rem 2.5rem', 
              background: 'var(--brand-primary)', 
              color: 'var(--brand-accent)', 
              border: 'none', 
              borderRadius: '16px', 
              cursor: 'pointer',
              fontWeight: 800,
              fontSize: '1rem',
              boxShadow: '0 10px 30px rgba(39, 71, 82, 0.2)'
            }}
          >
            Return to Homepage
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
