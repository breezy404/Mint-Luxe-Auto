import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import prisma from '../utils/prisma';

const router = Router();

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password } = req.body;
      console.log(`[AUTH] Login attempt for: ${email}`);

      let user;
      try {
        user = await prisma.user.findUnique({ where: { email } });
      } catch (dbError: any) {
        console.error('[AUTH] Database connection error during login:', dbError.message);
        return res.status(503).json({ 
          error: 'Database connection failed. Please ensure MySQL is running and credentials are correct.',
          details: process.env.NODE_ENV === 'development' ? dbError.message : undefined
        });
      }

      if (!user) {
        console.warn(`[AUTH] Login failed: User not found for ${email}`);
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        console.warn(`[AUTH] Login failed: Password mismatch for ${email}`);
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      console.log(`[AUTH] Login successful: ${email} (${user.role})`);
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'fallback-secret',
        { expiresIn: '24h' }
      );

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      });
    } catch (error: any) {
      console.error('[AUTH] Unexpected login error:', error);
      
      // Check for common Prisma connection errors
      if (error.code === 'P2024' || error.message.includes('Can\'t reach database')) {
        return res.status(503).json({ 
          error: 'Database connection failed. Please ensure MySQL is running.' 
        });
      }

      res.status(500).json({ 
        error: 'An unexpected authentication error occurred.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
);

// GET /api/auth/me - Get current user info
router.get('/me', async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token' });

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as any;
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, name: true, role: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch {
    res.status(403).json({ error: 'Invalid token' });
  }
});

export default router;
