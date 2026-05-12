# Deployment Guide - BALVORA E-Commerce

## 🚀 Local Development

### Quick Setup
```bash
# 1. Navigate to project folder
cd eccomerse\ website

# 2. Install dependencies
npm install

# 3. Start backend
npm start

# 4. Open in browser
open index.html
```

Backend runs on: `http://localhost:5000`
Frontend opens in: `http://localhost:PORT` (depends on your local server)

---

## 🌐 Deploy to Production

### Option 1: Deploy on Railway (Recommended - Free & Easy)

#### Backend Deployment (Railway)
1. Go to railway.app
2. Login with GitHub
3. Create New Project → Deploy from GitHub
4. Select your repository
5. Set environment variables:
   - `PORT=5000`
   - `NODE_ENV=production`
6. Deploy
7. Copy the Railway URL (e.g., https://balvora-api.railway.app)

#### Frontend Deployment (Vercel/Netlify)

**Option A: Vercel**
1. Go to vercel.com
2. Login with GitHub
3. Import your project
4. Set Environment Variable:
   - `REACT_APP_API_URL=https://your-railway-url.railway.app`
5. Deploy
6. Update `API_URL` in index.html

**Option B: Netlify**
1. Go to netlify.com
2. Login
3. Drag & drop your project folder OR connect GitHub
4. Set build command: None (already built)
5. Set publish directory: . (root)
6. Deploy
7. Update `API_URL` in index.html

### Option 2: Deploy on Heroku (Backend only)

```bash
# 1. Install Heroku CLI
npm install -g heroku

# 2. Login
heroku login

# 3. Create app
heroku create balvora-api

# 4. Deploy
git push heroku main

# 5. Check logs
heroku logs --tail
```

### Option 3: Docker Deployment

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

```bash
# Build & run
docker build -t balvora-api .
docker run -p 5000:5000 balvora-api
```

---

## 🔧 Environment Variables

Create `.env` file:
```
PORT=5000
NODE_ENV=production
DATABASE_URL=your_database_url_here
API_KEY=your_api_key_here
```

---

## 📊 Database Setup (Optional - For Production)

### MongoDB Connection
1. Create MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Update in backend:

```javascript
import mongoose from 'mongoose';

mongoose.connect(process.env.DATABASE_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});
```

### Create Collections

```javascript
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
  category: String,
  rating: Number,
  reviews: Number
});

const orderSchema = new mongoose.Schema({
  orderId: String,
  userId: String,
  items: Array,
  shippingAddress: Object,
  paymentMethod: String,
  status: String,
  createdAt: Date,
  deliveryDate: Date,
  totalAmount: Number
});
```

---

## 💳 Add Payment Gateway (Optional)

### Razorpay Integration

```bash
npm install razorpay
```

```javascript
// server.js
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

app.post('/api/payment/create', async (req, res) => {
  try {
    const payment = await razorpay.orders.create({
      amount: req.body.amount * 100,
      currency: 'INR',
      receipt: 'balvora-' + Date.now()
    });
    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## 🔒 Security Checklist

- [ ] Update CORS policy to production domain
- [ ] Add input validation
- [ ] Use HTTPS only
- [ ] Store secrets in environment variables
- [ ] Add rate limiting
- [ ] Implement authentication/JWT
- [ ] Add request logging
- [ ] Enable CSRF protection
- [ ] Use helmet.js for security headers
- [ ] Sanitize user inputs

---

## 📈 Performance Optimization

### Frontend
- Minify CSS/JS
- Optimize images
- Lazy load images
- Cache static assets
- Enable gzip compression

### Backend
- Add caching
- Optimize database queries
- Use pagination
- Implement logging
- Monitor performance

---

## 🐛 Troubleshooting

**CORS Error**
```javascript
// Add to server.js
app.use(cors({
  origin: 'https://your-frontend-url.com',
  credentials: true
}));
```

**API Not Responding**
- Check if backend is running
- Verify URL in frontend
- Check firewall settings
- Review error logs

**Images Not Loading**
- Use absolute URLs
- Check image hosting service
- Verify image paths
- Test in different browsers

---

## 📊 Monitoring & Analytics

### Backend Monitoring
- Use LogRocket
- Add Sentry for error tracking
- Monitor uptime with UptimeRobot

### Frontend Monitoring
- Google Analytics
- Hotjar for user behavior
- Sentry for frontend errors

---

## 🚀 CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm start
      - name: Deploy to Railway
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
        run: railway deploy
```

---

## 📞 Support & Maintenance

### Regular Maintenance
- Update dependencies monthly
- Monitor security alerts
- Backup database
- Check error logs
- Review performance metrics

### Feature Updates
- Add new products
- Update payment methods
- Improve UI/UX
- Add new features
- Fix bugs

---

## ✅ Deployment Checklist

- [ ] Backend deployed and running
- [ ] Frontend deployed
- [ ] Database connected (if using)
- [ ] Environment variables set
- [ ] CORS configured
- [ ] SSL certificate installed
- [ ] Email notifications set up
- [ ] Payment gateway configured
- [ ] Error monitoring enabled
- [ ] Analytics integrated
- [ ] Performance optimized
- [ ] Security measures implemented
- [ ] Backup system in place
- [ ] Documentation updated
- [ ] Team trained

---

## 📞 Deployment Support Services

**Recommended Platforms:**
- Railway.app (All-in-one)
- Vercel (Frontend)
- Heroku (Backend)
- Netlify (Frontend)
- AWS (Production scale)
- DigitalOcean (VPS)

---

**Your BALVORA website is production-ready!** 🎉

For more help, check the README.md and QUICKSTART.md files.
