# Development Implementation Guide

## 🎯 Quick Start Commands

### Install Dependencies
```bash
# Frontend
cd client && npm install

# Backend
cd server && npm install
```

### Run Development Servers
```bash
# Terminal 1 - Backend (runs on port 5000)
cd server && npm run dev

# Terminal 2 - Frontend (runs on port 3000)
cd client && npm run dev
```

### Build for Production
```bash
# Frontend
cd client && npm run build

# Backend
cd server && npm start
```

## 📋 Implementation Checklist

### ✅ Completed
- [x] Project structure setup
- [x] React + Tailwind CSS configuration
- [x] All page components and routing
- [x] Backend server setup with Express
- [x] Database models (User, Product, Order, Cart, Coupon)
- [x] API middleware (auth, error handling)
- [x] Route skeleton files
- [x] State management (Zustand)
- [x] API service layer

### 🔄 Next Steps - Phase 2: Backend Implementation

#### Step 1: Implement Authentication Controller
**File**: `server/controllers/authController.js`
```javascript
- register: Create user with hashed password
- login: Validate credentials and return JWT
- logout: Invalidate token
- forgotPassword: Generate reset token and send email
- resetPassword: Update password
- googleAuth: Handle Google OAuth
```

#### Step 2: Implement Product Controller
**File**: `server/controllers/productController.js`
```javascript
- getAll: Query with filters, pagination, search
- getById: Get product with reviews
- create: Add new product (admin)
- update: Update product (admin)
- delete: Delete product (admin)
- addReview: Add and store reviews
```

#### Step 3: Implement Cart Controller
**File**: `server/controllers/cartController.js`
```javascript
- getCart: Fetch user's cart
- addItem: Add product to cart
- updateItem: Update quantity
- removeItem: Remove from cart
- applyCoupon: Validate and apply coupon
```

#### Step 4: Implement Order Controller
**File**: `server/controllers/orderController.js`
```javascript
- create: Create order from cart
- getAll: Get user's orders
- getById: Get order details
- updateStatus: Update order status (admin)
- cancel: Cancel order
```

#### Step 5: Implement Payment Controller
**File**: `server/controllers/paymentController.js`
```javascript
- razorpay.createOrder: Initialize Razorpay order
- razorpay.verify: Verify Razorpay signature
- stripe.createIntent: Create payment intent
- stripe.webhook: Handle Stripe events
```

### 🚀 Phase 3: Frontend Integration

#### Components to Create
```
components/
├── ProductCard.jsx
├── ProductGrid.jsx
├── CartItem.jsx
├── CheckoutForm.jsx
├── ReviewForm.jsx
└── ProductFilter.jsx
```

#### Hooks to Create
```
hooks/
├── useAuth.js
├── useCart.js
├── useProducts.js
└── useFetch.js
```

### 📦 Phase 4: Payment Integration

#### Razorpay Setup
1. Create account at razorpay.com
2. Get Key ID and Key Secret
3. Install `razorpay` npm package
4. Implement payment flow in checkout

#### Stripe Setup
1. Create account at stripe.com
2. Get API keys
3. Install `@stripe/react-stripe-js`
4. Implement payment flow in checkout

### 👥 Phase 5: Admin Features

#### Admin Components
```
admin/
├── ProductManager.jsx
├── OrderManager.jsx
├── UserManager.jsx
├── AnalyticsDashboard.jsx
└── CouponManager.jsx
```

#### Admin Routes
```javascript
POST /api/admin/products
PUT /api/admin/products/:id
DELETE /api/admin/products/:id
GET /api/admin/orders
PUT /api/admin/orders/:id
GET /api/admin/users
POST /api/admin/coupons
GET /api/admin/analytics
```

### 🌐 Phase 6: Deployment Preparation

#### Before Deployment
- [ ] Environment variables configured
- [ ] Database connections tested
- [ ] Payment gateways tested
- [ ] Email service working
- [ ] Error handling complete
- [ ] SEO meta tags added
- [ ] Performance optimized

#### Deployment Steps
1. **Frontend to Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Backend to Render**
   - Connect GitHub repo
   - Set environment variables
   - Deploy

3. **Database Setup**
   - Create MongoDB Atlas cluster
   - Add connection string to .env

## 🛠️ Development Workflow

### Adding a New Feature

1. **Create the database model** (if needed)
   - Add to `server/models/`

2. **Create API routes**
   - Add to `server/routes/`

3. **Create controller logic**
   - Add to `server/controllers/`

4. **Create API service**
   - Add to `client/src/services/`

5. **Create React component**
   - Add to `client/src/components/`

6. **Test the flow**
   - Use Postman for API
   - Test in browser for UI

### Code Style Guidelines

**Backend (JavaScript/Node.js)**
```javascript
// Use ES6+ syntax
// Arrow functions
// Async/await
// Template literals
// Destructuring
// Modules (import/export)
```

**Frontend (React/JSX)**
```javascript
// Functional components
// Hooks for state
// Props destructuring
// Conditional rendering with &&
// Array methods for mapping
```

## 🧪 Testing

### API Testing with Postman

**Test Endpoints**:
1. GET /api/health - Should return 200
2. POST /api/auth/register - Test user creation
3. POST /api/auth/login - Test authentication
4. GET /api/products - Test product listing

### Frontend Testing

```bash
cd client
npm test                    # Run tests
npm run build              # Check build
npm run preview            # Preview production build
```

## 📊 Database Schema Examples

### User
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password",
  phone: "+91 9876543210",
  role: "user",
  addresses: [...]
}
```

### Product
```javascript
{
  name: "Wild Forest Honey",
  price: 599,
  category: "Raw Honey",
  stock: 50,
  rating: 4.8,
  images: [...]
}
```

### Order
```javascript
{
  orderNumber: "HN1234567890",
  user: "userId",
  items: [...],
  totalAmount: 1200,
  paymentStatus: "completed",
  orderStatus: "shipped"
}
```

## 🔍 Debugging Tips

### Backend Issues
```bash
# Check server logs
npm run dev

# Use debugger
node --inspect server.js
# Then open chrome://inspect
```

### Frontend Issues
```bash
# Check console errors
# Press F12 in browser

# Use React DevTools
# Install Chrome extension
```

### Database Issues
```bash
# Check MongoDB connection
# Verify .env MONGODB_URI
# Test connection in MongoDB Atlas dashboard
```

## 📚 Useful Resources

### Documentation
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Express.js: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Razorpay: https://razorpay.com/docs
- Stripe: https://stripe.com/docs

### Tools
- Postman - API testing
- MongoDB Compass - Database management
- VS Code - Code editor
- Git - Version control

## ⚡ Performance Tips

### Frontend
- Code splitting with React.lazy()
- Image optimization with next/image
- Lazy loading components
- Minify CSS and JavaScript
- Use production build

### Backend
- Database indexing
- Caching with Redis
- Pagination for large datasets
- Compression middleware
- Rate limiting

## 🔐 Security Checklist

- [ ] Environment variables not exposed
- [ ] Passwords hashed (bcryptjs)
- [ ] JWT secrets secure
- [ ] HTTPS enabled in production
- [ ] CORS properly configured
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] Rate limiting enabled
- [ ] Input validation
- [ ] Error messages don't leak info

## 📞 Support

For issues:
1. Check the error message carefully
2. Search existing issues
3. Check documentation
4. Ask for help with specific error details

---

**Status**: Ready for Phase 2 Implementation
**Next Update**: After backend API completion
