const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD || 'password123', salt);

    await User.create({
      name: 'Admin User',
      email: 'admin@shopnest.com',
      password: hashedPassword,
      role: 'admin'
    });

    const products = [
      // ── Electronics ──
      {
        name: 'Sony WH-1000XM5 Headphones',
        description: 'Industry-leading noise cancellation with 30-hour battery life, crystal clear hands-free calling, and multipoint Bluetooth connection. Foldable design for easy portability.',
        price: 24990,
        category: 'Electronics',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=90&fit=crop&auto=format',
        ratings: 4.9,
        numReviews: 312
      },
      {
        name: 'Apple iPhone 15 Pro',
        description: 'Titanium design with A17 Pro chip, 48MP main camera with 5x Telephoto, Dynamic Island, and USB-C with USB 3 speeds. The most powerful iPhone ever made.',
        price: 134900,
        category: 'Electronics',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=90&fit=crop&auto=format',
        ratings: 4.8,
        numReviews: 540
      },
      {
        name: 'MacBook Air M2',
        description: '13.6-inch Liquid Retina display, Apple M2 chip, 18-hour battery life, and completely fanless silent design. Thin, light and incredibly powerful.',
        price: 114900,
        category: 'Electronics',
        stock: 10,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=90&fit=crop&auto=format',
        ratings: 4.9,
        numReviews: 421
      },
      {
        name: 'Samsung 55" 4K QLED TV',
        description: 'Quantum Dot technology with HDR10+, ultra-slim bezel, built-in Alexa, and Object Tracking Sound for a truly immersive cinematic experience.',
        price: 79999,
        category: 'Electronics',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&q=90&fit=crop&auto=format',
        ratings: 4.7,
        numReviews: 198
      },
      {
        name: 'Canon EOS R50 Camera',
        description: '24.2MP APS-C mirrorless camera with 4K video, Dual Pixel CMOS AF II, compact lightweight body, and Wi-Fi/Bluetooth for instant sharing.',
        price: 69990,
        category: 'Electronics',
        stock: 7,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=90&fit=crop&auto=format',
        ratings: 4.7,
        numReviews: 156
      },
      {
        name: 'RGB Mechanical Keyboard',
        description: 'TKL layout with tactile mechanical switches, per-key RGB backlight, aircraft-grade aluminum frame, and 3-mode connectivity — USB, Bluetooth, 2.4G wireless.',
        price: 5999,
        category: 'Electronics',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=90&fit=crop&auto=format',
        ratings: 4.6,
        numReviews: 412
      },

      // ── Clothing ──
      {
        name: 'Nike Air Force 1 \'07',
        description: 'The iconic AF1 silhouette with premium leather upper, perforations for breathability, and legendary Air-Sole cushioning. A streetwear classic for every outfit.',
        price: 7495,
        category: 'Clothing',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=90&fit=crop&auto=format',
        ratings: 4.8,
        numReviews: 892
      },
      {
        name: 'Premium Leather Biker Jacket',
        description: 'Full-grain genuine leather jacket with asymmetric zip, quilted satin lining, multiple cargo zip pockets, and adjustable waist belt. A timeless moto staple.',
        price: 8999,
        category: 'Clothing',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=90&fit=crop&auto=format',
        ratings: 4.6,
        numReviews: 231
      },
      {
        name: 'Adidas Ultraboost 23',
        description: 'High-performance running shoes with responsive Boost midsole, adaptive Primeknit+ upper, Continental rubber outsole, and Torsion System for stability.',
        price: 14999,
        category: 'Clothing',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=90&fit=crop&auto=format',
        ratings: 4.7,
        numReviews: 378
      },
      {
        name: 'Levi\'s 511 Slim Fit Jeans',
        description: 'Classic slim fit denim with a touch of stretch for all-day comfort. Sits below the waist, slim through the hip and thigh with a narrow leg opening.',
        price: 3299,
        category: 'Clothing',
        stock: 80,
        imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=90&fit=crop&auto=format',
        ratings: 4.5,
        numReviews: 643
      },

      // ── Furniture ──
      {
        name: 'Ergonomic Pro Office Chair',
        description: 'Fully adjustable lumbar support, breathable mesh back, synchronized tilt mechanism, 4D armrests, and smooth-roll casters for all-day seated comfort.',
        price: 18999,
        category: 'Furniture',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=90&fit=crop&auto=format',
        ratings: 4.6,
        numReviews: 287
      },
      {
        name: 'Solid Wood Dining Table',
        description: '6-seater solid sheesham wood dining table with natural honey finish. Traditional mortise-and-tenon joinery, tapered legs, and a smooth lacquered surface.',
        price: 24500,
        category: 'Furniture',
        stock: 6,
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=90&fit=crop&auto=format',
        ratings: 4.5,
        numReviews: 94
      },
      {
        name: '5-Tier Walnut Bookshelf',
        description: 'Open-concept 5-tier wall bookshelf in rich walnut finish. Perfect for books, plants, and décor. Sturdy metal frame with all mounting hardware included.',
        price: 6499,
        category: 'Furniture',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=90&fit=crop&auto=format',
        ratings: 4.4,
        numReviews: 163
      },

      // ── Beauty ──
      {
        name: 'Dyson Airwrap Complete Styler',
        description: 'Multi-styler using the Coanda effect to curl, wave, smooth and dry simultaneously. Includes 6 attachments. No extreme heat — healthier, shinier hair every day.',
        price: 44900,
        category: 'Beauty',
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800&q=90&fit=crop&auto=format',
        ratings: 4.8,
        numReviews: 521
      },
      {
        name: 'The Ordinary Skincare Set',
        description: 'Complete routine set: Niacinamide 10% + Zinc, Hyaluronic Acid 2% + B5, Natural Moisturizing Factors, and AHA 30% + BHA 2% Peeling Solution.',
        price: 2499,
        category: 'Beauty',
        stock: 100,
        imageUrl: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&q=90&fit=crop&auto=format',
        ratings: 4.7,
        numReviews: 1240
      },

      // ── Sports ──
      {
        name: 'Adjustable Dumbbell Set',
        description: 'Replaces 15 sets of weights with quick-dial adjustment from 2.5 to 52.5 lbs. Compact tray storage, durable resin construction, and 2-year warranty included.',
        price: 21999,
        category: 'Sports',
        stock: 22,
        imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=90&fit=crop&auto=format',
        ratings: 4.8,
        numReviews: 347
      },
      {
        name: 'Premium Yoga Mat',
        description: '6mm thick eco-friendly TPE yoga mat with body alignment lines, double-layer non-slip surface, sweat-resistant, and includes a carrying strap + bag.',
        price: 1299,
        category: 'Sports',
        stock: 120,
        imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=90&fit=crop&auto=format',
        ratings: 4.5,
        numReviews: 876
      },

      // ── Kitchen ──
      {
        name: 'Instant Pot Duo 7-in-1',
        description: 'Pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker & warmer in one appliance. 14 smart programs. 6-quart stainless steel inner pot.',
        price: 8999,
        category: 'Kitchen',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=90&fit=crop&auto=format',
        ratings: 4.8,
        numReviews: 2341
      },
      {
        name: 'Nespresso Vertuo Coffee Machine',
        description: 'Brew 5 cup sizes at the touch of a button using Centrifusion technology. Auto capsule recognition, 30-second heat-up, and WiFi connected via the Nespresso app.',
        price: 14990,
        category: 'Kitchen',
        stock: 28,
        imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=90&fit=crop&auto=format',
        ratings: 4.7,
        numReviews: 689
      },

      // ── Books ──
      {
        name: 'Atomic Habits — James Clear',
        description: 'The #1 NY Times bestseller with over 15 million copies sold. A proven framework for building good habits, breaking bad ones, and mastering tiny daily behaviours.',
        price: 499,
        category: 'Books',
        stock: 200,
        imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=90&fit=crop&auto=format',
        ratings: 4.9,
        numReviews: 5621
      }
    ];

    await Product.insertMany(products);
    console.log('✅ 20 products seeded with sharp images!');
    process.exit();
  } catch (error) {
    console.error(`❌ Seed error: ${error.message}`);
    process.exit(1);
  }
};

importData();
