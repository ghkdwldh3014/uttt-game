@echo off
REM UTTT Web Game Platform Setup Script for Windows

echo 🎮 UTTT Web Game Platform Setup
echo ================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    echo    Visit: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Check if MongoDB is installed
mongod --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  MongoDB is not installed. Please install MongoDB first.
    echo    Visit: https://docs.mongodb.com/manual/installation/
)

REM Install dependencies
echo 📦 Installing dependencies...
call npm run install-all

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

REM Create .env file if it doesn't exist
if not exist "server\.env" (
    echo 📝 Creating environment file...
    copy "server\env.example" "server\.env"
    echo ✅ Environment file created. Please edit server\.env with your settings.
)

REM Create uploads directory
if not exist "server\uploads" mkdir "server\uploads"

echo.
echo 🚀 Setup completed!
echo.
echo To start the development servers:
echo   npm run dev
echo.
echo To start MongoDB (if installed):
echo   mongod
echo.
echo To start Redis (optional):
echo   redis-server
echo.
echo The application will be available at:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo.
echo Happy gaming! 🎯
pause
