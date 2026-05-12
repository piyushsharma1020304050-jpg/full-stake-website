import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database for demo
let products = [
  {
    id: '1',
    name: 'Luxe Gold Face Serum',
    category: 'Serums',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    description: 'Premium anti-aging gold serum with 24K gold particles for radiant skin',
    rating: 4.8,
    reviews: 245
  },
  {
    id: '2',
    name: 'Diamond Glow Moisturizer',
    category: 'Moisturizers',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1556229174-8d86f6cd81b3?w=500&h=500&fit=crop',
    description: 'Luxurious diamond-infused moisturizer for luminous complexion',
    rating: 4.9,
    reviews: 312
  },
  {
    id: '3',
    name: 'Pearl Essence Face Mask',
    category: 'Masks',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1596617055206-51e10b0f0937?w=500&h=500&fit=crop',
    description: 'Brightening pearl face mask for instant radiance',
    rating: 4.7,
    reviews: 189
  },
  {
    id: '4',
    name: 'Silk Touch Lip Gloss',
    category: 'Lips',
    price: 899,
    image: 'https://images.unsplash.com/photo-1596617055206-51e10b0f0937?w=500&h=500&fit=crop',
    description: 'Glossy silk finish lip gloss with long-lasting formula',
    rating: 4.6,
    reviews: 156
  },
  {
    id: '5',
    name: 'Velvet Matte Lipstick',
    category: 'Lips',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1586495077519-455cc987b726?w=500&h=500&fit=crop',
    description: 'Premium velvet matte lipstick with 12-hour wear',
    rating: 4.8,
    reviews: 278
  },
  {
    id: '6',
    name: 'Crystal Eye Shadow Palette',
    category: 'Eyes',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1597318911340-c17a84b5e8b9?w=500&h=500&fit=crop',
    description: 'Luxurious 12-shade crystal eyeshadow palette with shimmer and matte finishes',
    rating: 4.9,
    reviews: 401
  },
  {
    id: '7',
    name: 'Flawless Complexion Foundation',
    category: 'Foundation',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop',
    description: 'Full coverage foundation with natural finish for all skin types',
    rating: 4.7,
    reviews: 234
  },
  {
    id: '8',
    name: 'Royal Blush & Contour Duo',
    category: 'Face',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1631214174585-fe5582DF67c7?w=500&h=500&fit=crop',
    description: 'Premium blush and contour duo for sculpted, defined features',
    rating: 4.8,
    reviews: 267
  },
  {
    id: '9',
    name: 'Platinum Anti-Aging Cream',
    category: 'Creams',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    description: 'Advanced anti-aging cream with platinum peptides for youthful skin',
    rating: 4.9,
    reviews: 198
  },
  {
    id: '10',
    name: 'Rose Quartz Cleanser',
    category: 'Cleansers',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1556229174-8d86f6cd81b3?w=500&h=500&fit=crop',
    description: 'Gentle rose quartz infused cleanser for deep pore cleansing',
    rating: 4.6,
    reviews: 167
  },
  {
    id: '11',
    name: 'Emerald Green Concealer',
    category: 'Concealers',
    price: 1399,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop',
    description: 'High-coverage emerald green concealer for flawless complexion',
    rating: 4.7,
    reviews: 223
  },
  {
    id: '12',
    name: 'Sapphire Blue Mascara',
    category: 'Eyes',
    price: 999,
    image: 'https://images.unsplash.com/photo-1597318911340-c17a84b5e8b9?w=500&h=500&fit=crop',
    description: 'Volumizing sapphire blue mascara for dramatic lashes',
    rating: 4.8,
    reviews: 289
  },
  {
    id: '13',
    name: 'Midnight Recovery Face Oil',
    category: 'Serums',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop',
    description: 'Overnight repairing oil with botanical extracts for glowing morning skin',
    rating: 4.9,
    reviews: 124
  },
  {
    id: '14',
    name: 'Golden Shimmer Body Mist',
    category: 'Body',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop',
    description: 'Lightweight body mist with golden micro-pearls for a sun-kissed glow',
    rating: 4.7,
    reviews: 86
  },
  {
    id: '15',
    name: 'Diamond Exfoliating Scrub',
    category: 'Masks',
    price: 2199,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&h=500&fit=crop',
    description: 'Deep-cleansing face scrub with fine diamond particles for smooth texture',
    rating: 4.8,
    reviews: 142
  },
  {
    id: '16',
    name: 'Royal Jasmine Perfume',
    category: 'Fragrance',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop',
    description: 'Exquisite jasmine-infused fragrance with hints of sandalwood and musk',
    rating: 4.9,
    reviews: 312
  },
  {
    id: '17',
    name: 'Velvet Night Repair Cream',
    category: 'Creams',
    price: 2799,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop',
    description: 'Deeply nourishing night cream that restores skin elasticity overnight',
    rating: 4.8,
    reviews: 156
  },
  {
    id: '18',
    name: 'Pure Silver Revitalizing Eye Mask',
    category: 'Eyes',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1620917670397-dc71bce6d1f1?w=500&h=500&fit=crop',
    description: 'Cooling silver-infused eye patches to reduce puffiness and dark circles',
    rating: 4.7,
    reviews: 94
  },
  {
    id: '19',
    name: 'Lavender Dream Bath Salts',
    category: 'Body',
    price: 899,
    image: 'https://images.unsplash.com/photo-1563804447971-6e113ab80713?w=500&h=500&fit=crop',
    description: 'Relaxing Himalayan pink salt with organic lavender essential oil',
    rating: 4.9,
    reviews: 203
  },
  {
    id: '20',
    name: '24K Gold Infused Lip Mask',
    category: 'Lips',
    price: 699,
    image: 'https://images.unsplash.com/photo-1596617055206-51e10b0f0937?w=500&h=500&fit=crop',
    description: 'Ultra-hydrating gold lip patches for soft, plump lips',
    rating: 4.6,
    reviews: 178
  },
  {
    id: '21',
    name: 'Emerald Soothing Aloe Gel',
    category: 'Moisturizers',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1556229174-5e42a09e45af?w=500&h=500&fit=crop',
    description: 'Calming aloe vera gel with emerald extracts for sensitive skin',
    rating: 4.8,
    reviews: 122
  },
  {
    id: '22',
    name: 'Ruby Red Luxe Nail Lacquer',
    category: 'Nails',
    price: 599,
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=500&h=500&fit=crop',
    description: 'High-shine, chip-resistant nail polish in a classic ruby red shade',
    rating: 4.7,
    reviews: 89
  },
  {
    id: '23',
    name: 'Pearl Radiance Balancing Toner',
    category: 'Cleansers',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop',
    description: 'Alcohol-free toner with pearl extracts to brighten and balance skin',
    rating: 4.8,
    reviews: 165
  },
  {
    id: '24',
    name: 'Copper Peptide Firming Serum',
    category: 'Serums',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    description: 'Advanced firming serum that stimulates collagen and repairs skin',
    rating: 4.9,
    reviews: 147
  },
  {
    id: '25',
    name: 'Moonlit Silk Body Lotion',
    category: 'Body',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop',
    description: 'Silky smooth body lotion with a delicate lunar-inspired scent',
    rating: 4.8,
    reviews: 134
  }
];

let orders = [];
let carts = new Map();

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/products', (req, res) => {
  const product = {
    id: uuidv4(),
    ...req.body,
    rating: req.body.rating || 5.0,
    reviews: req.body.reviews || 0
  };
  products.push(product);
  res.status(201).json(product);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

app.post('/api/cart', (req, res) => {
  const { userId, items } = req.body;
  carts.set(userId, items);
  res.json({ success: true });
});

app.get('/api/cart/:userId', (req, res) => {
  const items = carts.get(req.params.userId) || [];
  res.json(items);
});

app.post('/api/orders', (req, res) => {
  const { userId, items, shippingAddress, paymentMethod } = req.body;
  
  const orderId = uuidv4();
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);
  
  const order = {
    orderId,
    userId,
    items,
    shippingAddress,
    paymentMethod,
    status: 'confirmed',
    createdAt: new Date(),
    deliveryDate,
    totalAmount: items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  };
  
  orders.push(order);
  carts.delete(userId);
  
  res.json({
    success: true,
    order
  });
});

app.get('/api/orders/:userId', (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json(userOrders);
});

app.get('/api/orders/detail/:orderId', (req, res) => {
  const order = orders.find(o => o.orderId === req.params.orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

// Admin endpoint - get all orders
app.get('/api/admin/orders', (req, res) => {
  res.json(orders);
});

// DELETE an order
app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = orders.length;
  orders = orders.filter(order => order.orderId !== id);
  
  if (orders.length < initialLength) {
    res.json({ message: 'Order removed successfully' });
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

app.listen(PORT, () => {
  console.log(`🌟 Balvora Backend running on http://localhost:${PORT}`);
});
