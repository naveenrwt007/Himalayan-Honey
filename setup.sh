#!/bin/bash

# Honey E-Commerce - Quick Start Script
# Run this to set up the project quickly

echo "🍯 Honey E-Commerce Platform - Quick Setup"
echo "=========================================="
echo ""

# Check if Node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js is installed: $(node --version)"
echo ""

# Setup Frontend
echo "📦 Setting up Frontend..."
cd client
npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Frontend setup failed"
    exit 1
fi
cd ..
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd server
npm install
if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed"
else
    echo "❌ Backend setup failed"
    exit 1
fi
cd ..
echo ""

echo "=========================================="
echo "✅ Setup Complete!"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Copy .env.example to .env in both client/ and server/"
echo "   - cd client && cp .env.example .env"
echo "   - cd ../server && cp .env.example .env"
echo ""
echo "2. Update environment variables:"
echo "   - Add your MongoDB Atlas URI"
echo "   - Add your Razorpay API keys"
echo "   - Add your Stripe API keys"
echo "   - Add your Google OAuth credentials"
echo ""
echo "3. Start development servers:"
echo "   Terminal 1: cd server && npm run dev"
echo "   Terminal 2: cd client && npm run dev"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📖 Documentation:"
echo "   - README.md - Project overview"
echo "   - DEVELOPMENT.md - Implementation guide"
echo "   - SETUP_CHECKLIST.md - Complete checklist"
echo ""
echo "🚀 Happy coding!"
