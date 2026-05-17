-- Mint Luxe Auto - Database Schema
-- Compatible with WAMP (MySQL / MariaDB)

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- --------------------------------------------------------
-- 1. Table structure for table `User`
-- --------------------------------------------------------

CREATE TABLE `User` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `role` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'admin',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 2. Table structure for table `Car`
-- --------------------------------------------------------

CREATE TABLE `Car` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `brand` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `model` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` int(11) NOT NULL,
  `price` double NOT NULL,
  `mileage` int(11) NOT NULL,
  `engine` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 3. Table structure for table `CarImage`
-- --------------------------------------------------------

CREATE TABLE `CarImage` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `url` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `carId` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `CarImage_carId_fkey` (`carId`),
  CONSTRAINT `CarImage_carId_fkey` FOREIGN KEY (`carId`) REFERENCES `Car` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 4. Table structure for table `Booking`
-- --------------------------------------------------------

CREATE TABLE `Booking` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `carId` int(11) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `Booking_carId_fkey` (`carId`),
  CONSTRAINT `Booking_carId_fkey` FOREIGN KEY (`carId`) REFERENCES `Car` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 5. INITIAL DATA (Optional)
-- --------------------------------------------------------

-- Default Admin (Password: admin123)
INSERT INTO `User` (`email`, `password`, `name`, `role`) VALUES
('admin@mintluxe.auto', '$2b$10$5sS7L2vzlTRY5zUZg1LPpu1KA7IoVy3881rlkzSdO1htXbUENZtWu', 'Mint Luxe Admin', 'admin');

-- Sample Cars
INSERT INTO `Car` (`id`, `brand`, `model`, `year`, `price`, `mileage`, `engine`, `category`, `description`) VALUES
(1, 'Lamborghini', 'Aventador SVJ', 2023, 750000, 500, '6.5L V12', 'new', 'The pinnacle of naturally aspirated V12 performance.'),
(2, 'Ferrari', '812 Competizione', 2024, 820000, 100, '6.5L V12', 'new', 'Extremely limited production masterpiece.'),
(3, 'Porsche', '911 GT3 RS', 2023, 310000, 1200, '4.0L Flat-6', 'used', 'The ultimate precision driving machine.');

-- Sample Images
INSERT INTO `CarImage` (`url`, `carId`) VALUES
('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200', 1),
('https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200', 2),
('https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200', 3);

COMMIT;
