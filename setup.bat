@echo off
REM Honey E-Commerce - Quick Start Script (Windows)
REM Run this to set up the project quickly

echo.
echo 🍯 Honey E-Commerce Platform - Quick Setup
echo ==========================================
echo.

REM Check if Node is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

echo ✅ Node.js is installed: & node --version
echo.

REM Setup Frontend
echo 📦 Setting up Frontend...
cd client
call npm install
if %errorlevel% neq 0 (
    echo ❌ Frontend setup failed
    exit /b 1
)
echo ✅ Frontend dependencies installed
cd ..
echo.

REM Setup Backend
echo 📦 Setting up Backend...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ❌ Backend setup failed
    exit /b 1
)
echo ✅ Backend dependencies installed
cd ..
echo.

echo ==========================================
echo ✅ Setup Complete!
echo.
echo 📋 Next Steps:
echo.
echo 1. Copy .env.example to .env in both client/ and server/
echo    - cd client ^& copy .env.example .env
echo    - cd ..\server ^& copy .env.example .env
echo.
echo 2. Update environment variables:
echo    - Add your MongoDB Atlas URI
echo    - Add your Razorpay API keys
echo    - Add your Stripe API keys
echo    - Add your Google OAuth credentials
echo.
echo 3. Start development servers:
echo    Terminal 1: cd server ^& npm run dev
echo    Terminal 2: cd client ^& npm run dev
echo.
echo 4. Open http://localhost:3000 in your browser
echo.
echo 📖 Documentation:
echo    - README.md - Project overview
echo    - DEVELOPMENT.md - Implementation guide
echo    - SETUP_CHECKLIST.md - Complete checklist
echo.
echo 🚀 Happy coding!
echo.
pause
