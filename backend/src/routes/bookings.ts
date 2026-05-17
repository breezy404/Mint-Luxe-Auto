import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import prisma from '../utils/prisma';
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth';
import { sendBookingEmail } from '../utils/email';

const router = Router();

// Public endpoint: create a booking request
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('phone').notEmpty().withMessage('Phone is required'),
    body('carId').isInt().withMessage('Valid carId required'),
    body('message').optional().isString(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
      const { name, phone, carId, message } = req.body;
      const booking = await prisma.booking.create({
        data: {
          name,
          phone,
          message: message ?? '',
          car: { connect: { id: Number(carId) } },
          status: 'pending',
        },
        include: { car: true },
      });

      // Send email notification to admin
      try {
        const emailResult = await sendBookingEmail(booking);
        if (!emailResult || !emailResult.success) {
          console.warn('[BOOKING] Booking saved, but email notification failed:', emailResult?.error);
        }
      } catch (emailError: any) {
        console.error('[BOOKING] Critical email sending failure:', emailError.message);
      }

      return res.status(201).json({
        success: true,
        message: 'Booking created successfully',
        data: booking
      });
    } catch (error: any) {
      console.error('[BOOKING] Error creating booking:', error.message);
      res.status(500).json({ 
        success: false,
        message: 'Failed to create booking',
        code: 'BOOKING_CREATE_ERROR'
      });
    }
  }
);

// Admin: list all bookings
router.get('/', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await prisma.booking.findMany({ 
      include: { car: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json({
      success: true,
      data: bookings
    });
  } catch (error: any) {
    console.error('[BOOKING] Error fetching bookings:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch bookings',
      code: 'BOOKING_FETCH_ERROR'
    });
  }
});

// Admin: update booking status
router.put(
  '/:id',
  authMiddleware,
  adminMiddleware,
  [body('status').isIn(['pending', 'confirmed', 'cancelled']).withMessage('Invalid status')],
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
      const id = Number(req.params.id);
      const { status } = req.body;
      const booking = await prisma.booking.update({
        where: { id },
        data: { status },
        include: { car: true },
      });
      res.json({
        success: true,
        message: 'Booking status updated',
        data: booking
      });
    } catch (error: any) {
      console.error('[BOOKING] Error updating booking:', error.message);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update booking',
        code: 'BOOKING_UPDATE_ERROR'
      });
    }
  }
);

export default router;
