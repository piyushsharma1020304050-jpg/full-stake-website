# Quick Start Guide - BALVORA Website

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies (First Time Only)
```bash
npm install
```

### Step 2: Start Backend Server
```bash
npm start
```
✓ Server will run on http://localhost:5000

### Step 3: Open Website
Open `index.html` in your browser or use:
```bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
```

## 🎯 What You Get

✅ **Premium UI** - Luxury dark theme with gold accents  
✅ **8 Beauty Products** - Curated luxury items  
✅ **Full Shopping Cart** - Add/remove items  
✅ **Complete Checkout** - Address form + validation  
✅ **Order Confirmation** - With 7-day delivery date  
✅ **Cash on Delivery** - COD payment option  
✅ **Mobile Responsive** - Works on all devices  
✅ **Professional Design** - Ready to impress  

## 🛍️ Try It Out

1. Click "Explore Collection" on homepage
2. Browse the premium beauty products
3. Click any product to see details
4. Click "Add to Cart"
5. Click 🛒 cart icon
6. Click "Proceed to Checkout"
7. Fill in your address
8. Complete the order
9. See confirmation with delivery date!

## 📝 Important Files

- `server.js` - Backend API
- `index.html` - Full frontend (HTML + CSS + JS)
- `package.json` - Dependencies
- `README.md` - Full documentation
- `.env` - Configuration

## 🎨 Customization Tips

### Change Brand Name
Search for "BALVORA" and replace with your brand name

### Change Colors
Edit CSS variables at top of index.html:
```css
--primary: #8b6f47;      /* Main color */
--secondary: #d4af37;    /* Gold accent */
--dark: #2d2d2d;         /* Dark background */
--light: #f8f7f4;        /* Light background */
```

### Add More Products
Edit the products array in `server.js`

### Change Delivery Days
Edit in `server.js`:
```javascript
deliveryDate.setDate(deliveryDate.getDate() + 7); // Change 7 to your number
```

## 🔧 Troubleshooting

**Port 5000 already in use?**
```bash
# Change in .env
PORT=3000
```

**CORS errors?**
- Make sure backend is running on http://localhost:5000
- Check backend console for errors

**Styles not loading?**
- Refresh page (Ctrl+Shift+R or Cmd+Shift+R)
- Clear browser cache

## 📱 Test on Mobile

Open on your phone using:
- `http://your-computer-ip:8000` (if using local server)
- Or scan QR code if using modern local server with QR support

## ✨ Features Ready to Use

- Product display with images
- Shopping cart with quantity control
- Address collection form
- Order confirmation
- Delivery tracking information
- Mobile responsive design
- Premium luxury styling
- Smooth animations
- Toast notifications

## 🎯 Next Steps

1. **Customize** - Update brand name and colors
2. **Add Products** - Add your own beauty products
3. **Deploy** - Deploy backend to Heroku/Railway and frontend to Netlify/Vercel
4. **Integrate Payment** - Add Razorpay or Stripe
5. **Analytics** - Add Google Analytics

---

**Enjoy your premium e-commerce website! 🌟**
