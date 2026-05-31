# Honey E-Commerce Platform

A premium, production-ready e-commerce platform for selling authentic Himalayan honey. Built with modern technologies and designed for scalability.

## 🎯 Project Overview

<<<<<<< HEAD
**Status:** Phase 2 - Backend Implementation In Progress ✅

Recent progress:
- Backend controllers implemented: auth, products, cart, orders, payments, users, admin.
- Fixed backend dependency issue (`express-rate-limit`) and confirmed `npm install` success in `server/`.
- Added `server/utils/seedDatabase.js` and `npm run seed` script to populate sample data.
- Frontend wiring: `Shop`, `ProductDetail`, `Cart`, and `Auth` pages now call backend APIs; `ProductCard` component added.
- Client build fix: added `terser` dev dependency and verified `npm run build` completes successfully.
 - Checkout/payment flow wired: frontend `Checkout` page supports Razorpay and Stripe flows; backend payment controllers implemented.
 - Stripe webhook handler added on the server to finalize orders when Stripe payments succeed.
=======
**Status:** Phase 1 - UI Scaffolding Complete ✅
>>>>>>> 6c103037f8ec6b32df0b0b0e0295ab65228c548b

This is a full-stack honey e-commerce application featuring:
- Premium UI/UX with React + Tailwind CSS
- Backend API with Node.js + Express
- MongoDB database
- Payment integration (Razorpay + Stripe)
- User authentication (JWT + Google OAuth)
- Admin dashboard for management
- Responsive design for mobile and desktop

## 📋 Tech Stack

### Frontend
- **React.js** - UI library
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Axios** - HTTP client
- **Zustand** - State management

### Backend
- **Node.js** - Runtime
- **Express.js** - Server framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Razorpay & Stripe** - Payments

### Deployment
- Frontend: Vercel
- Backend: Render/Railway
- Database: MongoDB Atlas

## 📁 Project Structure

```
Honey/
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── assets/          # Images, fonts
│   │   ├── context/         # State management
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── utils/           # Utilities
│   │   ├── App.jsx          # Main app
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.example
│
├── server/                   # Backend (Node.js)
│   ├── models/              # Database schemas
│   ├── routes/              # API routes
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Custom middleware
│   ├── config/              # Configuration
│   ├── utils/               # Utilities
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env.example
│
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account
- Razorpay & Stripe accounts

### Installation

1. **Clone the repository**
```bash
cd e:\PROJECTS\E-Commerce\Honey
```

2. **Setup Frontend**
```bash
cd client
npm install
npm run dev
```

3. **Setup Backend**
```bash
cd ../server
npm install
npm run dev
<<<<<<< HEAD
# Optional: populate sample data (requires MONGODB_URI in .env)
npm run seed
=======
>>>>>>> 6c103037f8ec6b32df0b0b0e0295ab65228c548b
```

4. **Environment Variables**
Create `.env` files in both `client/` and `server/` folders using `.env.example` as reference.

## 📊 Development Phases

### ✅ Phase 1: UI Scaffolding (COMPLETE)
- [x] Project structure setup
- [x] React + Tailwind configuration
- [x] All page components created
- [x] Navigation and routing setup
- [x] Responsive design implementation

### 🔄 Phase 2: Backend Development (IN PROGRESS)
<<<<<<< HEAD
- [x] Database models implementation
- [x] API endpoint implementation (controllers for auth, products, cart, orders, payments, users, admin)
- [x] Authentication system (register/login/logout with JWT)
- [x] Product management API
- [x] Cart & order system

### 📦 Phase 3: Payment Integration
- [x] Razorpay integration (server endpoints created)
- [x] Stripe integration (server endpoints created)
- [x] Payment verification endpoints (server-side verification implemented)
- [x] Stripe webhook/order finalization (server webhook implemented)
- [ ] Invoice generation

### 👤 Phase 4: User Management
- [x] User authentication
- [x] Profile management (get/update, addresses)
- [x] Order history (user orders endpoints)
- [x] Wishlist functionality (backend)
- [x] Address management (backend)

### 🛠️ Phase 5: Admin Panel
- [x] Product management (backend endpoints)
- [x] Order management (backend endpoints)
- [x] User management (backend endpoints)
- [x] Coupon management (backend endpoints)
- [x] Analytics dashboard (backend endpoints)
=======
- [ ] Database models implementation
- [ ] API endpoint implementation
- [ ] Authentication system
- [ ] Product management API
- [ ] Cart & order system

### 📦 Phase 3: Payment Integration
- [ ] Razorpay integration
- [ ] Stripe integration
- [ ] Payment verification
- [ ] Invoice generation

### 👤 Phase 4: User Management
- [ ] User authentication
- [ ] Profile management
- [ ] Order history
- [ ] Wishlist functionality
- [ ] Address management

### 🛠️ Phase 5: Admin Panel
- [ ] Product management
- [ ] Order management
- [ ] User management
- [ ] Coupon management
- [ ] Analytics dashboard
>>>>>>> 6c103037f8ec6b32df0b0b0e0295ab65228c548b

### 🌐 Phase 6: Deployment
- [ ] Frontend deployment (Vercel)
- [ ] Backend deployment (Render/Railway)
- [ ] Database setup (MongoDB Atlas)
- [ ] CI/CD pipeline setup
- [ ] SEO optimization

## 🎨 Design System

### Color Palette
- **Dark Forest Green**: `#1D2B1F` - Primary
- **Honey Gold**: `#D9A441` - Accent
- **Cream**: `#F6F1E7` - Light background
- **Warm Brown**: `#5A3E2B` - Secondary

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: Poppins (text)

## 📖 Pages

### Public Pages
- **Home** - Landing page with hero, features, products
- **Shop** - Product catalog with filtering
- **Product Detail** - Individual product page
- **About** - Company story and timeline
- **Contact** - Contact form and info

### User Pages
- **Cart** - Shopping cart
- **Checkout** - Payment page
- **Authentication** - Login/Register
- **User Dashboard** - Orders, profile, addresses

### Admin Pages
- **Admin Dashboard** - Overview and management
- **Product Management** - CRUD operations
- **Order Management** - Order tracking
- **User Management** - User details
- **Coupon Management** - Discount codes

## 🔐 Features

### Authentication
- JWT token-based auth
- Google OAuth integration
- Password reset functionality
- Email verification

### E-Commerce
- Product catalog with search & filters
- Shopping cart management
- Wishlist feature
- Product reviews & ratings
- Inventory tracking

### Payment
- Razorpay (India focus)
- Stripe (International)
- COD option
- Multiple payment methods

### Admin
- Product CRUD
- Order management
- User management
- Coupon/discount management
- Analytics dashboard

## 📝 API Documentation

### Authentication Endpoints
```
POST /api/auth/register       - Register new user
POST /api/auth/login          - User login
POST /api/auth/logout         - User logout
POST /api/auth/forgot-password - Password reset
```

### Product Endpoints
```
GET /api/products             - Get all products
GET /api/products/:id         - Get product details
POST /api/products/:id/review - Add review
```

### Cart Endpoints
```
GET /api/cart                 - Get cart
POST /api/cart/add            - Add to cart
PUT /api/cart/update/:itemId  - Update quantity
DELETE /api/cart/remove/:itemId - Remove item
POST /api/cart/apply-coupon   - Apply coupon
```

### Order Endpoints
```
POST /api/orders              - Create order
GET /api/orders               - Get user orders
GET /api/orders/:id           - Get order details
```

### Payment Endpoints
```
POST /api/payments/razorpay/create-order  - Create Razorpay order
POST /api/payments/razorpay/verify        - Verify Razorpay payment
POST /api/payments/stripe/create-intent   - Create Stripe intent
```

## 🧪 Testing

```bash
# Frontend tests
cd client
npm test

# Backend tests
cd server
npm test
```

## 📱 Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔄 SEO Features
- Meta tags and descriptions
- OpenGraph tags
- Schema.org markup
- Sitemap generation
- Fast page load times
- Mobile optimization

## 🚢 Deployment

### Frontend (Vercel)
```bash
npm run build
vercel deploy
```

### Backend (Render/Railway)
```bash
git push
# Auto-deploy from git
```

## 📞 Support & Contribution

For issues or contributions, please:
1. Create an issue with detailed description
2. Submit pull requests with clear commit messages
3. Follow the code style guidelines

## 📄 License

Private - For authorized use only

## 👥 Team

- **Design & Product**: Premium Himalayan Honey
- **Development**: Full-stack team

---

<<<<<<< HEAD
**Last Updated**: May 31, 2026
**Current Phase**: Phase 2 - Backend Implementation In Progress ✅

For next steps, refer to the Phase 2 implementation guide.
=======
**Last Updated**: May 28, 2026
**Current Phase**: Phase 1 UI Scaffolding ✅

For next steps, refer to the Phase 2 implementation guide.
>>>>>>> 6c103037f8ec6b32df0b0b0e0295ab65228c548b
