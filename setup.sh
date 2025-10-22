#!/bin/bash

# DriveBridge Pre-Launch Setup Script
echo "🚀 Setting up DriveBridge Pre-Launch Page..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp env.example .env.local
    echo "⚠️  Please edit .env.local and add your webhook URL"
fi

# Initialize git if not already initialized
if [ ! -d .git ]; then
    echo "🔧 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: DriveBridge pre-launch page"
    echo "✅ Git repository initialized"
    echo "📝 Next steps:"
    echo "   1. Create a GitHub repository"
    echo "   2. git remote add origin https://github.com/YOUR_USERNAME/drivebridge-prelaunch.git"
    echo "   3. git push -u origin main"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Edit .env.local with your webhook URL"
echo "   2. Add your logo to public/drivebridge-logo.png"
echo "   3. Run 'npm run dev' to start development server"
echo "   4. Deploy to Vercel (see DEPLOYMENT.md)"
echo ""
echo "🔗 Useful commands:"
echo "   npm run dev     - Start development server"
echo "   npm run build   - Build for production"
echo "   npm run preview - Preview production build"
echo ""
echo "📖 Documentation:"
echo "   README.md      - Full documentation"
echo "   DEPLOYMENT.md  - Deployment guide"
echo ""
