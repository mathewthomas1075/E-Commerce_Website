import Product from './models/Product.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const MOCK_PRODUCTS = [
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise canceling with two processors controlling 8 microphones.",
    price: 29990,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    stock: 45,
    rating: 4.8,
    reviews: 1240,
    features: [
      "Industry-leading noise cancellation",
      "30-hour battery life",
      "Ultra-clear hands-free calling",
      "Multi-point connection"
    ],
    discount: 15
  },
  {
    name: "Apple MacBook Air M2",
    description: "Strikingly thin design. Supercharged by M2. Up to 18 hours of battery life.",
    price: 104900,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80",
    stock: 12,
    rating: 4.9,
    reviews: 850,
    features: [
      "M2 Chip Performance",
      "13.6-inch Liquid Retina Display",
      "1080p FaceTime HD Camera",
      "MagSafe Charging"
    ],
    discount: 10
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Next-gen AI smartphone with stunning display and camera system.",
    price: 129999,
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1714571767860-5f0e90f4277b?w=800&q=80",
    stock: 28,
    rating: 4.7,
    reviews: 2150,
    features: [
      "6.8-inch Dynamic AMOLED 2X display",
      "Snapdragon 8 Gen 3 Leading Version",
      "50MP Main Camera",
      "99W Fast Charging"
    ],
    discount: 5
  },
  {
    name: "PlayStation 5",
    description: "Experience next-gen gaming with ultra-fast SSD and stunning graphics.",
    price: 49999,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1760999896198-b7e780e42500?w=800&q=80",
    stock: 35,
    rating: 4.8,
    reviews: 3200,
    features: [
      "4K Gaming at 120fps",
      "Ultra HD Blu-ray Player",
      "1TB SSD Storage",
      "DualSense Controller"
    ],
    discount: 0
  },
  {
    name: "Canon EOS R5 Camera",
    description: "Professional mirrorless camera with 45MP full-frame sensor.",
    price: 389999,
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1733218430878-902cc0cff502?w=800&q=80",
    stock: 8,
    rating: 4.9,
    reviews: 450,
    features: [
      "45.0 Megapixel CMOS Sensor",
      "8K Video Recording",
      "In-Body Image Stabilization",
      "Dual SD/CF Express Card Slots"
    ],
    discount: 12
  },
  {
    name: "Apple Watch Series 9",
    description: "Advanced health and fitness tracker with always-on display.",
    price: 39999,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1758577515333-e71b713059f1?w=800&q=80",
    stock: 52,
    rating: 4.6,
    reviews: 1850,
    features: [
      "Always-On Retina Display",
      "ECG & Blood Oxygen Features",
      "24-hour Battery Life",
      "50m Water Resistance"
    ],
    discount: 8
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');
    
    // Insert mock products
    const result = await Product.insertMany(MOCK_PRODUCTS);
    console.log(`✅ Seeded ${result.length} products into MongoDB`);
    
    // Display inserted products
    console.log('\n📦 Inserted Products:');
    result.forEach((product) => {
      console.log(`  - ${product.name} (₹${product.price}) - ${product.stock} in stock`);
    });
    
    console.log('\n🎉 Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
