# FAQ & Troubleshooting - BALVORA Website

## ❓ FREQUENTLY ASKED QUESTIONS

### Getting Started

**Q: How do I start the website?**
A: Three steps:
1. Run `npm install`
2. Run `npm start` (backend)
3. Open `index.html` in your browser

**Q: What port does it run on?**
A: Backend runs on `http://localhost:5000`. Frontend runs on whatever port your local server uses (usually 8000).

**Q: Do I need Python or any other software?**
A: No, just Node.js and npm. Everything else is included.

**Q: Can I use this commercially?**
A: Yes! This is a complete, production-ready website for your BALVORA beauty business.

**Q: How many products can I add?**
A: Unlimited! Just add them to the products array in server.js.

---

### Products & Catalog

**Q: How do I add more products?**
A: Edit the `products` array in `server.js`:
```javascript
{
  id: '9',
  name: 'Your Product Name',
  category: 'Category',
  price: 9999,
  image: 'image-url',
  description: 'Product description',
  rating: 4.8,
  reviews: 150
}
```

**Q: Can I use my own product images?**
A: Yes! Replace the image URLs with your own. Use any hosting service (imgur, cloudinary, aws s3, etc).

**Q: How do product ratings work?**
A: The rating and review count are just display values. You can update them from your database or update manually in server.js.

**Q: Can I add more categories?**
A: Yes! Just use different category names in the products array.

---

### Shopping & Cart

**Q: How does the shopping cart work?**
A: It's stored locally in the browser (JavaScript array). When user places order, it's sent to backend.

**Q: Can I save carts permanently?**
A: Yes, but it requires a database (MongoDB). For now, carts reset on page refresh.

**Q: Does it support multiple users?**
A: Yes! Each user gets a unique ID (based on timestamp). Multiple users can browse simultaneously.

**Q: Is the cart secure?**
A: In development mode, no. For production, implement proper authentication and encryption.

---

### Checkout & Orders

**Q: How is the 7-day delivery date calculated?**
A: Automatically! When an order is placed, it adds 7 days to today's date:
```javascript
deliveryDate.setDate(deliveryDate.getDate() + 7);
```

**Q: Can I change the delivery time?**
A: Yes! Edit the number `7` in server.js to whatever you want (e.g., 3, 5, 14).

**Q: How do I change the payment method?**
A: Edit the payment section in the checkout form in index.html. You can add Razorpay, Stripe, etc.

**Q: Where are orders stored?**
A: In memory (JavaScript array) during the session. For persistence, use MongoDB (see DEPLOYMENT.md).

**Q: Can customers track their orders?**
A: Currently, orders show status as "In Transit". You can add real tracking by integrating with shipping APIs.

---

### Design & Customization

**Q: How do I change the brand name?**
A: Search for "BALVORA" in:
- `index.html` (multiple places)
- `server.js` (footer message)
- `README.md` (documentation)

Replace with your brand name.

**Q: How do I change the colors?**
A: Edit the CSS variables at the top of index.html:
```css
:root {
    --primary: #8b6f47;    /* Main color */
    --secondary: #d4af37;  /* Gold accent */
    --dark: #2d2d2d;       /* Dark background */
    --light: #f8f7f4;      /* Light background */
    --gold: #d4af37;       /* Gold color */
}
```

**Q: Can I add a different logo?**
A: Replace the "✨ BALVORA ✨" in the header with:
```html
<img src="your-logo.png" class="logo" alt="BALVORA">
```

Then style it with CSS.

**Q: Is the design mobile-friendly?**
A: Yes! It's fully responsive for all devices (320px to 2560px).

---

### Technical Questions

**Q: What technology is this built with?**
A: Frontend: HTML5, CSS3, Vanilla JavaScript
   Backend: Node.js, Express.js

**Q: Do I need a database?**
A: Not immediately. It works with in-memory storage. For production, integrate MongoDB or PostgreSQL.

**Q: How do I deploy this?**
A: See DEPLOYMENT.md for full guide. Options:
- Railway (all-in-one)
- Vercel (frontend) + Heroku (backend)
- Netlify (frontend) + Railway (backend)
- AWS, DigitalOcean, etc.

**Q: Can I add authentication (login/signup)?**
A: Yes! You'll need to:
1. Add authentication routes in server.js
2. Implement JWT tokens
3. Add login/signup forms in index.html
4. Store user data in database

**Q: Can I integrate a real payment gateway?**
A: Yes! Popular options:
- Razorpay (recommended for India)
- Stripe
- PayPal
- See DEPLOYMENT.md for integration examples

**Q: Is there an admin panel?**
A: Not included. You can create one to manage products and orders.

---

## 🐛 TROUBLESHOOTING

### Common Issues

**Problem: "Cannot GET /api/products"**
- ✓ Make sure backend is running (`npm start`)
- ✓ Check if http://localhost:5000 is accessible
- ✓ Check browser console for CORS errors

**Problem: Images not loading**
- ✓ The URLs might be blocked by browser
- ✓ Try uploading images to Imgur or Cloudinary
- ✓ Use HTTPS image URLs

**Problem: Cart not working**
- ✓ Open browser DevTools (F12)
- ✓ Check Console tab for JavaScript errors
- ✓ Make sure backend is running
- ✓ Try refreshing the page

**Problem: Checkout form not submitting**
- ✓ Fill all required fields
- ✓ Check browser console for errors
- ✓ Make sure backend is running
- ✓ Check CORS settings

**Problem: Order confirmation not showing**
- ✓ Make sure order was successfully created
- ✓ Check browser console for errors
- ✓ Check backend server console for error logs

**Problem: Port 5000 already in use**
- ✓ Change PORT in .env file
- ✓ Or kill the process using that port
- ✓ Windows: `netstat -ano | findstr :5000`
- ✓ Then: `taskkill /PID <PID> /F`

**Problem: "npm command not found"**
- ✓ Install Node.js from nodejs.org
- ✓ Restart your terminal after installation
- ✓ Run `node --version` to verify

**Problem: Page shows "Cannot find module"**
- ✓ Run `npm install` in the project folder
- ✓ Delete node_modules and package-lock.json
- ✓ Run `npm install` again

---

### Browser Console Errors

**CORS Error**
```
Access to XMLHttpRequest at 'http://localhost:5000/api/products' 
from origin 'http://localhost:8000' has been blocked by CORS policy
```
- ✓ Backend needs CORS enabled (it already is in server.js)
- ✓ Make sure you're accessing from correct URL
- ✓ Check if backend is running on port 5000

**Cannot read property 'map' of undefined**
- ✓ Products haven't loaded yet
- ✓ Backend might not be running
- ✓ API URL might be incorrect

**localStorage is full**
- ✓ Clear browser cache
- ✓ Clear localStorage: Open DevTools > Application > Storage > Clear All

---

### Performance Issues

**Website is slow**
- ✓ Check internet connection
- ✓ Clear browser cache (Ctrl+Shift+Delete)
- ✓ Restart backend server
- ✓ Check if backend is on local machine (should be fast)

**Images loading slowly**
- ✓ Use a CDN (Cloudinary, Imgur)
- ✓ Optimize image sizes
- ✓ Use WebP format

**Too many API requests**
- ✓ Products load once on page load
- ✓ Add caching if deploying
- ✓ Implement rate limiting for production

---

### Testing

**How do I test the website?**

1. **Browse Products**
   - Open homepage
   - Scroll to products
   - Verify 8 products show

2. **Click Product**
   - Click any product card
   - Verify detail modal opens
   - Check all details display

3. **Add to Cart**
   - Click "Add to Cart"
   - Check cart count increases
   - Click cart again to verify item is there

4. **Modify Cart**
   - Change quantity with +/- buttons
   - Remove items with "Remove" button
   - Verify prices update

5. **Checkout**
   - Fill all form fields
   - Click "Place Order"
   - Verify confirmation page shows

6. **Order Details**
   - Check Order ID is unique (UUID format)
   - Check delivery date is 7 days from today
   - Check amount matches order total

7. **Mobile Test**
   - Resize browser (F12)
   - Test on phone (QR code or IP)
   - Verify buttons are clickable
   - Verify text is readable

---

## ✅ TESTING CHECKLIST

- [ ] Homepage loads with hero section
- [ ] Products display correctly in grid
- [ ] Product images load
- [ ] Product ratings show
- [ ] Click product opens detail modal
- [ ] Can adjust quantity in detail
- [ ] Add to cart updates badge count
- [ ] Click cart shows modal
- [ ] Cart displays correct items
- [ ] Cart total calculates correctly
- [ ] Remove item removes it from cart
- [ ] Checkout form validates required fields
- [ ] Address form accepts all inputs
- [ ] COD payment option selects
- [ ] Place order creates order
- [ ] Confirmation shows order ID
- [ ] Confirmation shows delivery date
- [ ] Confirmation shows correct amount
- [ ] Continue shopping resets cart
- [ ] Cart badge resets to 0
- [ ] Website works on mobile
- [ ] Website works on tablet
- [ ] Website works on desktop
- [ ] All buttons are clickable
- [ ] All links work
- [ ] No console errors

---

## 🔧 DEBUGGING TIPS

**Enable Debug Mode:**
Add this to index.html to see detailed logs:
```javascript
const DEBUG = true;

function log(message, data) {
  if (DEBUG) {
    console.log(`[BALVORA] ${message}`, data);
  }
}
```

**Check Backend Logs:**
When `npm start` is running, watch for logs:
```
🌟 Balvora Backend running on http://localhost:5000
GET /api/products
POST /api/orders
etc.
```

**Use Browser DevTools:**
- Press F12 to open
- Check Console tab for errors
- Check Network tab to see API requests
- Check Application tab for localStorage

---

## 📞 STILL STUCK?

Check these resources:

1. **README.md** - Full documentation
2. **QUICKSTART.md** - Quick setup
3. **FEATURES.md** - Feature details
4. **ARCHITECTURE.md** - System design
5. **DEPLOYMENT.md** - Deployment help

If issues persist:
- Check backend console for errors
- Check browser console for errors
- Verify all files are created
- Verify npm packages installed
- Try restarting backend server

---

**Good luck with your BALVORA website! 🌟**
