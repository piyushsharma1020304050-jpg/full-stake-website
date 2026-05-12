# 🌟 BALVORA - Premium Beauty E-Commerce Website

A luxurious, full-stack e-commerce platform for premium beauty products built with React, Node.js, and Express.

## ✨ Features

### Frontend
- **Premium UI Design**: Luxury dark theme with gold accents
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Product Catalog**: Browse 8+ premium beauty products
- **Product Details**: Detailed view with ratings and reviews
- **Shopping Cart**: Add/remove items, quantity management
- **Checkout Flow**: Complete address form with validation
- **Order Confirmation**: Order ID, delivery date, and status tracking
- **COD Payment**: Cash on Delivery support
- **Estimated Delivery**: 7-day delivery timeline

### Backend
- **Express API**: RESTful endpoints for products, cart, and orders
- **Product Management**: 8 curated beauty products
- **Order Management**: Create and track orders
- **Cart System**: In-memory cart management
- **Order Status**: Confirmation with delivery date

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A modern web browser

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Backend Server
```bash
npm start
```
The backend will run on `http://localhost:5000`

### Step 3: Open Frontend
Simply open `index.html` in your web browser or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
```

Then visit: `http://localhost:8000`

## 📁 Project Structure

```
balvora-ecommerce/
├── server.js           # Backend Express server
├── index.html          # Frontend HTML/CSS/JS
├── package.json        # Dependencies
├── .env               # Environment variables
└── README.md          # This file
```

## 🎯 Key Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Cart
- `POST /api/cart` - Add items to cart
- `GET /api/cart/:userId` - Get user's cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:userId` - Get user's orders
- `GET /api/orders/detail/:orderId` - Get order details

## 💄 Products Included

1. **Luxe Gold Face Serum** - ₹2,999 - Anti-aging with 24K gold particles
2. **Diamond Glow Moisturizer** - ₹1,899 - Diamond-infused skincare
3. **Pearl Essence Face Mask** - ₹1,499 - Brightening treatment
4. **Silk Touch Lip Gloss** - ₹899 - Long-lasting glossy finish
5. **Velvet Matte Lipstick** - ₹1,299 - 12-hour wear
6. **Crystal Eye Shadow Palette** - ₹1,999 - 12 versatile shades
7. **Flawless Complexion Foundation** - ₹1,599 - Full coverage
8. **Royal Blush & Contour Duo** - ₹1,799 - Sculpting duo

## 🎨 Design Features

### Color Scheme
- Primary: `#8b6f47` (Bronze)
- Secondary: `#d4af37` (Gold)
- Dark: `#2d2d2d` (Charcoal)
- Light: `#f8f7f4` (Cream)

### Typography
- Modern, professional sans-serif
- Letter-spacing for luxury feel
- Gradient text effects

### Components
- Hero section with CTA
- Product cards with hover effects
- Shopping cart modal
- Checkout form
- Order confirmation page

## 🛒 User Flow

1. **Browse** → View products in premium grid
2. **Explore** → Click product for detailed view
3. **Add to Cart** → Select quantity and add items
4. **Checkout** → Fill shipping address
5. **Confirm** → See order confirmation with delivery date
6. **Track** → Estimated delivery in 7 days

## 💳 Payment & Delivery

- **Payment Method**: Cash on Delivery (COD)
- **Shipping**: Free shipping on all orders
- **Delivery Time**: 7 days from order placement
- **Returns**: 30-day hassle-free return policy

## 🚀 Customization

### Add More Products
Edit the `products` array in `server.js`:
```javascript
{
  id: '9',
  name: 'Your Product',
  category: 'Category',
  price: 9999,
  image: 'image-url',
  description: 'Product description',
  rating: 4.8,
  reviews: 100
}
```

### Change Colors
Update CSS variables in `index.html`:
```css
:root {
    --primary: #8b6f47;
    --secondary: #d4af37;
    --dark: #2d2d2d;
    --light: #f8f7f4;
    --gold: #d4af37;
}
```

### Customize Brand Name
Search for "BALVORA" in `index.html` and `server.js` to replace with your brand name.

## 📱 Mobile Responsive

- Fully optimized for mobile devices
- Touch-friendly buttons and interactions
- Responsive grid layout
- Optimized modal sizing

## 🔒 Security Notes

This is a demo/development version. For production:
- Add authentication (JWT, OAuth)
- Use MongoDB for persistent storage
- Implement payment gateway integration
- Add security headers and CORS policies
- Use environment variables for sensitive data
- Implement rate limiting
- Add input validation and sanitization

## 📧 Contact & Support

For questions or customization, reach out to the development team.

---

**Made with ❤️ by Copilot Developer | Built for BALVORA**
