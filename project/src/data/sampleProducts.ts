import { Product } from '../types';

// Helper function to convert USD to INR
const toINR = (usd: number) => Math.round(usd * 83);

export const sampleProducts: Product[] = [
  // Smartphones
  {
    id: '1',
    title: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 12GB, 256GB)',
    description: 'Experience the future with Galaxy AI, 200MP camera, and S Pen functionality.',
    price: toINR(1299.99),
    imageUrl: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
    url: 'https://www.amazon.in/samsung-galaxy-s24-ultra',
    rating: 4.8,
    reviewCount: 2456,
    trustScore: 92,
    biasScore: 89,
    retailers: ['amazon', 'flipkart', 'samsung'],
    category: 'smartphone'
  },
  {
    id: '2',
    title: 'Apple iPhone 15 Pro Max (256GB, Natural Titanium)',
    description: 'A17 Pro chip, ProRAW photos, and Action button in a titanium design.',
    price: toINR(1399.99),
    imageUrl: 'https://images.pexels.com/photos/5741605/pexels-photo-5741605.jpeg',
    url: 'https://www.flipkart.com/apple-iphone-15-pro-max',
    rating: 4.9,
    reviewCount: 3254,
    trustScore: 94,
    biasScore: 91,
    retailers: ['amazon', 'flipkart', 'apple'],
    category: 'smartphone'
  },
  {
    id: '3',
    title: 'OnePlus 12 5G (12GB RAM, 256GB)',
    description: 'Snapdragon 8 Gen 3, 50MP Hasselblad camera, 100W charging.',
    price: toINR(799.99),
    imageUrl: 'https://images.pexels.com/photos/7974/pexels-photo.jpg',
    url: 'https://www.amazon.in/oneplus-12',
    rating: 4.7,
    reviewCount: 1872,
    trustScore: 88,
    biasScore: 85,
    retailers: ['amazon', 'flipkart', 'oneplus'],
    category: 'smartphone'
  },
  // Sports Shoes
  {
    id: '4',
    title: 'Nike Air Zoom GT Jump Basketball Shoes',
    description: 'Professional basketball shoes with Zoom Air cushioning.',
    price: toINR(179.99),
    imageUrl: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
    url: 'https://www.nike.com/in/air-zoom-gt-jump',
    rating: 4.6,
    reviewCount: 892,
    trustScore: 87,
    biasScore: 84,
    retailers: ['nike', 'amazon', 'flipkart'],
    category: 'shoes'
  },
  {
    id: '5',
    title: 'Adidas Predator Edge.1 FG Football Boots',
    description: 'Professional football boots with Zone Skin technology.',
    price: toINR(199.99),
    imageUrl: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg',
    url: 'https://www.adidas.co.in/predator-edge.1',
    rating: 4.7,
    reviewCount: 645,
    trustScore: 89,
    biasScore: 86,
    retailers: ['adidas', 'amazon', 'flipkart'],
    category: 'shoes'
  },
  // Electronics
  {
    id: '6',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    description: 'Industry-leading noise cancellation with exceptional sound quality.',
    price: toINR(349.99),
    imageUrl: 'https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg',
    url: 'https://www.amazon.in/sony-wh-1000xm5',
    rating: 4.9,
    reviewCount: 3254,
    trustScore: 95,
    biasScore: 92,
    retailers: ['amazon', 'flipkart', 'croma'],
    category: 'electronics'
  },
  {
    id: '7',
    title: 'MacBook Pro 16" M3 Max (32GB, 1TB)',
    description: 'Revolutionary Apple Silicon with stunning Liquid Retina XDR display.',
    price: toINR(2999.99),
    imageUrl: 'https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg',
    url: 'https://www.apple.com/in/macbook-pro',
    rating: 4.8,
    reviewCount: 1235,
    trustScore: 93,
    biasScore: 90,
    retailers: ['apple', 'amazon', 'flipkart'],
    category: 'electronics'
  },
  // Add 20 more products here covering various categories...
];