#!/bin/bash

echo "==================================================="
echo "Tote-Mart Development Environment Setup"
echo "==================================================="

# Check if .env file exists, create from example if not
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "Please update the .env file with your actual configuration values."
else
    echo ".env file already exists."
fi

# Install dependencies
echo "Installing dependencies..."
npm install

# Generate Prisma client
echo "Generating Prisma client..."
npx prisma generate

# Ask if user wants to seed the database
echo
read -p "Do you want to seed the database with initial data? (Y/N): " seed
if [[ $seed =~ ^[Yy]$ ]]; then
    echo "Seeding database..."
    npm run seed
fi

# Start development server
echo
read -p "Do you want to start the development server now? (Y/N): " start
if [[ $start =~ ^[Yy]$ ]]; then
    echo "Starting development server..."
    npm run dev
else
    echo
    echo "Setup complete! To start the development server later, run:"
    echo "npm run dev"
fi

echo
echo "Visit http://localhost:3000 in your browser."
echo
