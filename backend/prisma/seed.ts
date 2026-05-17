import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@mintluxe.ma' },
    update: {},
    create: {
      email: 'admin@mintluxe.ma',
      password: hashedPassword,
      name: 'Admin',
      role: 'admin',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create sample cars
  const cars = [
    {
      brand: 'Mercedes-Benz',
      model: 'S-Class S500',
      year: 2024,
      price: 1200000,
      mileage: 0,
      engine: 'V8 4.0L Twin-Turbo',
      category: 'new',
      description: 'The pinnacle of luxury sedans. This 2024 Mercedes-Benz S-Class features cutting-edge technology, supreme comfort, and unmatched elegance. Perfect for those who demand the very best.',
    },
    {
      brand: 'BMW',
      model: 'M8 Competition',
      year: 2024,
      price: 950000,
      mileage: 500,
      engine: 'V8 4.4L Twin-Turbo 625hp',
      category: 'new',
      description: 'Raw power meets refined luxury. The BMW M8 Competition delivers breathtaking performance with 625 horsepower while wrapping you in premium materials and advanced technology.',
    },
    {
      brand: 'Porsche',
      model: '911 Turbo S',
      year: 2023,
      price: 1800000,
      mileage: 3200,
      engine: 'Flat-6 3.8L Twin-Turbo 650hp',
      category: 'used',
      description: 'An icon reborn. This Porsche 911 Turbo S combines legendary performance with daily drivability. Low mileage, immaculate condition, full Porsche service history.',
    },
    {
      brand: 'Range Rover',
      model: 'Autobiography LWB',
      year: 2024,
      price: 1500000,
      mileage: 0,
      engine: 'V8 4.4L Twin-Turbo 530hp',
      category: 'new',
      description: 'The ultimate luxury SUV. This Range Rover Autobiography Long Wheelbase offers unparalleled comfort, commanding presence, and go-anywhere capability.',
    },
    {
      brand: 'Lamborghini',
      model: 'Huracán EVO',
      year: 2023,
      price: 2800000,
      mileage: 8500,
      engine: 'V10 5.2L 640hp',
      category: 'used',
      description: 'Pure Italian passion. The Lamborghini Huracán EVO delivers an extraordinary driving experience with its naturally-aspirated V10 engine and razor-sharp handling.',
    },
    {
      brand: 'Audi',
      model: 'RS7 Sportback',
      year: 2024,
      price: 880000,
      mileage: 1200,
      engine: 'V8 4.0L Twin-Turbo 621hp',
      category: 'used',
      description: 'A wolf in luxury clothing. The Audi RS7 combines the practicality of a sportback with supercar-rivalling performance. Stunning design with cutting-edge quattro technology.',
    },
    {
      brand: 'Bentley',
      model: 'Continental GT Speed',
      year: 2024,
      price: 2200000,
      mileage: 0,
      engine: 'W12 6.0L Twin-Turbo 659hp',
      category: 'new',
      description: 'Handcrafted British grand touring at its finest. The Continental GT Speed is the most dynamic Bentley ever, combining breathtaking speed with absolute luxury.',
    },
    {
      brand: 'Ferrari',
      model: 'Roma',
      year: 2023,
      price: 2500000,
      mileage: 4800,
      engine: 'V8 3.9L Twin-Turbo 620hp',
      category: 'used',
      description: 'La Nuova Dolce Vita. The Ferrari Roma captures the carefree spirit of 1960s Rome with timeless elegance and thrilling performance from its award-winning twin-turbo V8.',
    },
  ];

  for (const carData of cars) {
    const car = await prisma.car.create({
      data: {
        ...carData,
        images: {
          create: [
            { url: `https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800` },
            { url: `https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800` }
          ]
        }
      },
    });
    console.log(`✅ Car created: ${car.brand} ${car.model}`);
  }

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
