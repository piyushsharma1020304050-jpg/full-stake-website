# BALVORA Website Architecture

## 🏗️ SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                              │
│                     (index.html Frontend)                        │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                                                            │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │   Header     │  │  Hero        │  │  Cart Icon   │    │ │
│  │  │  & Nav       │  │  Section     │  │  (Badge)     │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  │                                                            │ │
│  │  ┌────────────────────────────────────────────────────┐   │ │
│  │  │         PRODUCT GRID (4 columns)                   │   │ │
│  │  │  [Product 1] [Product 2] [Product 3] [Product 4]  │   │ │
│  │  │  [Product 5] [Product 6] [Product 7] [Product 8]  │   │ │
│  │  └────────────────────────────────────────────────────┘   │ │
│  │                                                            │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │   Cart       │  │  Product     │  │  Checkout    │    │ │
│  │  │   Modal      │  │  Detail      │  │  Modal       │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│         HTTP REQUESTS → http://localhost:5000/api               │
└─────────────────────────────────────────────────────────────────┘
                              ↓↑
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js/Express)                    │
│                      (server.js)                                │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                                                            │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │   Products   │  │   Orders     │  │   Cart       │    │ │
│  │  │   Routes     │  │   Routes     │  │   Routes     │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  │        ↓                 ↓                  ↓              │ │
│  │  GET /products    POST /orders       POST /cart           │ │
│  │  GET /products/:id GET /orders/:id   GET /cart/:userId    │ │
│  │                                                            │ │
│  │  ┌────────────────────────────────────────────────────┐   │ │
│  │  │          IN-MEMORY DATA STORAGE                    │   │ │
│  │  │  - 8 Products                                      │   │ │
│  │  │  - User Carts (by userId)                         │   │ │
│  │  │  - Orders (with unique IDs)                       │   │ │
│  │  └────────────────────────────────────────────────────┘   │ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Server: http://localhost:5000                                  │
│  Port: 5000 (configured in .env)                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 USER JOURNEY FLOWCHART

```
START
  ↓
┌─────────────────────┐
│  Load Homepage      │
│  (index.html)       │
└──────────┬──────────┘
           ↓
┌─────────────────────┐
│  Fetch Products     │
│  GET /api/products  │
└──────────┬──────────┘
           ↓
┌─────────────────────┐
│  Display Hero       │
│  & Product Grid     │
└──────────┬──────────┘
           ↓
    ┌──────┴──────┐
    ↓             ↓
┌────────┐    ┌───────────────┐
│ Browse │    │ Click Product │
└───┬────┘    └───────┬───────┘
    ↓                 ↓
    │          ┌─────────────────┐
    │          │ Show Detail     │
    │          │ Modal           │
    │          └────────┬────────┘
    │                   ↓
    │          ┌─────────────────┐
    │          │ Select Quantity │
    │          └────────┬────────┘
    │                   ↓
    │          ┌─────────────────┐
    │          │ Add to Cart     │
    │          │ (Update count)  │
    │          └────────┬────────┘
    │                   ↓
    └─────────┬─────────┘
              ↓
    ┌─────────────────────┐
    │ Click Cart Icon     │
    │ (View Shopping Cart)│
    └────────┬────────────┘
             ↓
    ┌─────────────────────┐
    │ Show Cart Items     │
    │ - View Items        │
    │ - See Total Price   │
    └────────┬────────────┘
             ↓
    ┌─────────────────────┐
    │ Click Checkout      │
    └────────┬────────────┘
             ↓
    ┌─────────────────────┐
    │ Checkout Modal      │
    │ - Fill Address      │
    │ - Select Payment    │
    └────────┬────────────┘
             ↓
    ┌─────────────────────┐
    │ Place Order         │
    │ POST /api/orders    │
    └────────┬────────────┘
             ↓
    ┌─────────────────────┐
    │ Show Confirmation   │
    │ - Order ID          │
    │ - Delivery Date     │
    │ - Amount            │
    └────────┬────────────┘
             ↓
    ┌─────────────────────┐
    │ Continue Shopping   │
    │ (Cart Reset)        │
    └────────┬────────────┘
             ↓
          END
```

---

## 🗄️ DATA STRUCTURE

### Product Object
```javascript
{
  id: "1",
  name: "Luxe Gold Face Serum",
  category: "Serums",
  price: 2999,
  image: "https://...",
  description: "Premium anti-aging...",
  rating: 4.8,
  reviews: 245
}
```

### Cart Item Object
```javascript
{
  id: "1",
  name: "Luxe Gold Face Serum",
  category: "Serums",
  price: 2999,
  image: "https://...",
  description: "Premium anti-aging...",
  rating: 4.8,
  reviews: 245,
  quantity: 2  // Added for cart
}
```

### Order Object
```javascript
{
  orderId: "uuid-1234-5678",
  userId: "user-1234567890",
  items: [
    {
      id: "1",
      name: "Product Name",
      price: 2999,
      quantity: 2
    }
  ],
  shippingAddress: {
    fullname: "John Doe",
    email: "john@email.com",
    phone: "+91 98765 43210",
    postal: "110001",
    address: "123 Main St",
    city: "New Delhi",
    state: "Delhi"
  },
  paymentMethod: "Cash on Delivery",
  status: "confirmed",
  createdAt: "2024-01-01T10:00:00Z",
  deliveryDate: "2024-01-08T10:00:00Z",  // +7 days
  totalAmount: 5998
}
```

---

## 🌐 API FLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (index.html)                        │
└────────────┬────────────────────────────────────────────────────┘
             │
             ├─ REQUEST 1: GET /api/products
             │  ↓
             ├─ Response: Array of 8 products
             │
             ├─ REQUEST 2: POST /api/cart
             │  (User adds items)
             │  ↓
             ├─ Response: { success: true }
             │
             ├─ REQUEST 3: POST /api/orders
             │  (User places order)
             │  ↓
             ├─ Response: { order: {...}, success: true }
             │
             └─ REQUEST 4: GET /api/orders/:userId
                (Fetch user's orders)
                ↓
             Response: Array of orders

┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (server.js)                          │
│                                                                 │
│  ┌── GET /api/products                                         │
│  │   └─ Return all products array                              │
│  │                                                              │
│  ├── GET /api/products/:id                                     │
│  │   └─ Return single product                                  │
│  │                                                              │
│  ├── POST /api/cart                                            │
│  │   ├─ Save to Map(userId, items)                            │
│  │   └─ Return success                                         │
│  │                                                              │
│  ├── GET /api/cart/:userId                                     │
│  │   └─ Return items from Map                                  │
│  │                                                              │
│  ├── POST /api/orders                                          │
│  │   ├─ Generate UUID for orderId                             │
│  │   ├─ Calculate deliveryDate (+7 days)                      │
│  │   ├─ Save to orders array                                  │
│  │   ├─ Clear user's cart                                     │
│  │   └─ Return order object                                   │
│  │                                                              │
│  ├── GET /api/orders/:userId                                   │
│  │   └─ Return filtered orders                                 │
│  │                                                              │
│  └── GET /api/orders/detail/:orderId                           │
│      └─ Return specific order                                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 FRONTEND COMPONENT STRUCTURE

```
index.html
├── <header>
│   ├── Logo "BALVORA"
│   ├── Brand tagline
│   └── 🛒 Cart icon (with count badge)
│
├── <section class="hero">
│   ├── Title: "ELEVATE YOUR BEAUTY"
│   ├── Tagline
│   └── CTA Button: "Explore Collection"
│
├── <main>
│   ├── About Section
│   │   └── Brand description
│   │
│   └── Products Section
│       └── Product Grid (8 products)
│           ├── Product 1
│           ├── Product 2
│           ├── ...
│           └── Product 8
│
├── <modals>
│   ├── Cart Modal
│   │   ├── Cart items list
│   │   ├── Cart summary
│   │   └── Checkout button
│   │
│   ├── Product Detail Modal
│   │   ├── Product image
│   │   ├── Details
│   │   ├── Quantity selector
│   │   └── Add to cart button
│   │
│   ├── Checkout Modal
│   │   ├── Address form
│   │   ├── Payment method
│   │   ├── Order summary
│   │   └── Place order button
│   │
│   └── Confirmation Modal
│       ├── Success icon
│       ├── Order details
│       ├── Delivery date
│       └── Continue shopping button
│
└── <footer>
    └── Copyright info
```

---

## 📦 FILE PURPOSES

| File | Purpose |
|------|---------|
| `server.js` | Express backend with all API routes |
| `index.html` | Complete frontend (HTML + CSS + JS) |
| `package.json` | Node.js dependencies |
| `.env` | Environment configuration |
| `README.md` | Complete documentation |
| `QUICKSTART.md` | Quick setup guide |
| `FEATURES.md` | Detailed features list |
| `DEPLOYMENT.md` | Production deployment |
| `PROJECT_SUMMARY.md` | Project overview |

---

## 🔄 STATE MANAGEMENT (Frontend)

```javascript
// Global Variables in index.html
const API_URL = 'http://localhost:5000/api';
let products = [];           // All products
let cart = [];               // Current user's cart
let currentOrder = null;     // Last placed order
const userId = 'user-' + Date.now();  // Unique user ID
```

---

## 💾 DATA STORAGE

### Frontend
- `products`: Fetched from API
- `cart`: Local JavaScript array
- `currentOrder`: Last placed order

### Backend
- `products`: Hardcoded array in server.js
- `orders`: Array of order objects
- `carts`: Map(userId → cart items)

---

## 🔐 DELIVERY CALCULATION

```javascript
// When order is placed
const deliveryDate = new Date();
deliveryDate.setDate(deliveryDate.getDate() + 7);
// Automatically calculates 7 days from today
```

---

## ✨ KEY INTERACTIONS

1. **Add to Cart**: Increases cart quantity, updates badge
2. **Remove from Cart**: Decreases items, updates display
3. **Place Order**: Creates order with unique ID + delivery date
4. **Cart Reset**: After order, cart becomes empty
5. **User ID**: Generated on first visit, persists in session

---

This architecture makes BALVORA a **complete, functional e-commerce platform**! 🎉
