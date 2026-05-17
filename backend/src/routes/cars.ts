import { Router, Request, Response } from 'express';
import { body, query, validationResult } from 'express-validator';
import multer from 'multer';
import path from 'path';
import prisma from '../utils/prisma';
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (jpeg, jpg, png, webp) are allowed'));
    }
  },
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// GET /api/cars - Public listing with filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const { brand, category, minPrice, maxPrice, search } = req.query;

    const where: any = {};
    if (brand) where.brand = String(brand);
    if (category) where.category = String(category);
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(String(minPrice));
      if (maxPrice) where.price.lte = parseFloat(String(maxPrice));
    }
    if (search) {
      where.OR = [
        { brand: { contains: String(search) } },
        { model: { contains: String(search) } },
        { description: { contains: String(search) } },
      ];
    }

    const cars = await prisma.car.findMany({
      where,
      include: { images: true },
      orderBy: { createdAt: 'desc' },
    });

    res.json(cars);
  } catch (error) {
    console.error('Error fetching cars:', error);
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// GET /api/cars/:id - Single car detail
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const car = await prisma.car.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { images: true },
    });
    if (!car) return res.status(404).json({ error: 'Car not found' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch car' });
  }
});

// POST /api/cars - Admin create car
router.post(
  '/',
  authMiddleware,
  adminMiddleware,
  upload.array('images', 10),
  [
    body('brand').notEmpty().withMessage('Brand is required'),
    body('model').notEmpty().withMessage('Model is required'),
    body('year').isInt({ min: 1900 }).withMessage('Valid year is required'),
    body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
    body('mileage').isInt({ min: 0 }).withMessage('Valid mileage is required'),
    body('engine').notEmpty().withMessage('Engine is required'),
    body('category').isIn(['new', 'used']).withMessage('Category must be new or used'),
    body('description').notEmpty().withMessage('Description is required'),
  ],
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { brand, model, year, price, mileage, engine, category, description } = req.body;
      const files = req.files as Express.Multer.File[];

      const car = await prisma.car.create({
        data: {
          brand,
          model,
          year: parseInt(year as string),
          price: parseFloat(price as string),
          mileage: parseInt(mileage as string),
          engine,
          category,
          description,
          images: {
            create: files && files.length > 0
              ? files.map((file) => ({
                  url: `/uploads/${file.filename}`,
                }))
              : [],
          },
        },
        include: { images: true },
      });

      res.status(201).json({
        success: true,
        message: 'Vehicle created successfully',
        data: car
      });
    } catch (error: any) {
      console.error('[CARS] Error creating car:', error.message);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to create car',
        code: 'CAR_CREATE_ERROR'
      });
    }
  }
);

// PUT /api/cars/:id - Admin update car
router.put(
  '/:id',
  authMiddleware,
  adminMiddleware,
  upload.array('images', 10),
  async (req: AuthRequest, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const { brand, model, year, price, mileage, engine, category, description } = req.body;
      const files = req.files as Express.Multer.File[];

      const updateData: any = {};
      if (brand) updateData.brand = brand;
      if (model) updateData.model = model;
      if (year) updateData.year = parseInt(year);
      if (price) updateData.price = parseFloat(price);
      if (mileage) updateData.mileage = parseInt(mileage);
      if (engine) updateData.engine = engine;
      if (category) updateData.category = category;
      if (description) updateData.description = description;

      const car = await prisma.car.update({
        where: { id },
        data: updateData,
        include: { images: true },
      });

      // Add new images if uploaded
      if (files && files.length > 0) {
        await prisma.carImage.createMany({
          data: files.map((file) => ({
            url: `/uploads/${file.filename}`,
            carId: id,
          })),
        });
      }

      const updatedCar = await prisma.car.findUnique({
        where: { id },
        include: { images: true },
      });

      res.json(updatedCar);
    } catch (error) {
      console.error('Error updating car:', error);
      res.status(500).json({ error: 'Failed to update car' });
    }
  }
);

// DELETE /api/cars/:id - Admin delete car
router.delete('/:id', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    // Check if car has active bookings to prevent foreign key constraint error
    const bookingsCount = await prisma.booking.count({
      where: { carId: id }
    });

    if (bookingsCount > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete car with existing bookings. Please cancel or delete bookings first.' 
      });
    }

    await prisma.car.delete({ where: { id } });
    res.json({ message: 'Car deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting car:', error.message);
    res.status(500).json({ error: 'Failed to delete car. It may be linked to other records.' });
  }
});

// DELETE /api/cars/images/:imageId - Admin delete a single car image
router.delete('/images/:imageId', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const imageId = parseInt(req.params.imageId);
    await prisma.carImage.delete({ where: { id: imageId } });
    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete image' });
  }
});

export default router;
