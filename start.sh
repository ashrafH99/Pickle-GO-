#!/bin/bash

echo "🚀 Starting Pickleball GO Platform..."
echo ""

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm run install:all
fi

# Start both servers
echo "🔥 Starting backend and frontend servers..."
npm run dev 