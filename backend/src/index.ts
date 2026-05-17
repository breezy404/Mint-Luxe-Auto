import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import rateLimit from 'express-rate-limit';

import prisma from './utils/prisma';
import authRoutes from './routes/auth';
import carRoutes from './routes/cars';
import bookingRoutes from './routes/bookings';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Security Middleware
app.use(helmet({ 
  crossOriginResourcePolicy: false,
  contentSecurityPolicy: false // Allow loading fonts/images from external sources in dev
}));

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
}));

app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: { error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply limiter to auth and booking routes
app.use('/api/auth', limiter);
app.use('/api/bookings', limiter);

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes);

// Contact Route
import { sendContactEmail } from './utils/email';
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const result = await sendContactEmail({ name, email, subject, message });
    
    if (result.success) {
      res.json({ success: true, message: 'Message sent successfully' });
    } else {
      res.status(500).json({ error: 'Failed to send message. Please try again later.' });
    }
  } catch (error) {
    console.error('Contact route error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  
  if (process.env.NODE_ENV !== 'production') {
    console.error('API Error:', err);
  }
  
  res.status(status).json({ 
    error: message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

app.listen(PORT, async () => {
  console.log(`🚀 Mint Luxe Auto API [${process.env.NODE_ENV || 'dev'}] running on http://localhost:${PORT}`);
  
  // Test Database Connection
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
  } catch (err: any) {
    console.error('❌ Database connection FAILED:', err.message);
    console.warn('⚠️  Please check your DATABASE_URL in .env and ensure MySQL is running.');
  }
});
