# Tote-Mart: Premium Tote Bags E-commerce Platform

![Tote-Mart](./public/placeholder-logo.svg)

Tote-Mart is a modern e-commerce platform built with Next.js, featuring product catalog, shopping cart functionality, secure checkout, and a complete admin dashboard for managing products and orders.

## Features

- **Modern E-commerce Frontend**

  - Responsive product catalog
  - Detailed product pages
  - Shopping cart functionality

- **Secure Authentication**

  - User authentication via Auth0
  - Role-based access control
  - Protected admin routes

- **Admin Dashboard**

  - Product management (add, edit, delete)
  - Order tracking and management
  - Cancelled orders analysis
  - Sales statistics

- **Database Integration**
  - MongoDB database through Prisma ORM
  - Data seeding for development
  - Structured data models

## Tech Stack

- **Framework**: Next.js 15
- **Styling**: TailwindCSS 4
- **Authentication**: Auth0
- **Database**: MongoDB
- **ORM**: Prisma
- **UI Components**: Custom components with Radix UI
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Prerequisites

Before you begin, make sure you have the following installed:

- Node.js (v18.x or later)
- npm or yarn
- MongoDB (local or cloud-based)
- Git

## Setup Guide

### Quick Setup

We've included setup scripts to help you get started quickly:

**Windows:**

```bash
./setup.bat
```

**Linux/Mac:**

```bash
chmod +x setup.sh
./setup.sh
```

This will:

- Create a `.env` file if it doesn't exist
- Install dependencies
- Generate the Prisma client
- Optionally seed the database
- Optionally start the development server

### Manual Setup

If you prefer to set up manually:

#### 1. Clone the Repository

```bash
git clone https://github.com/HasinthakaPiyumal/tote-mart.git
cd tote-mart
```

#### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit the `.env` file and add your configuration:

- **MongoDB**: Set your MongoDB connection string in `DATABASE_URL`
- **Auth0**: Set up an Auth0 application and add credentials:
  - `AUTH0_DOMAIN`
  - `AUTH0_CLIENT_ID`
  - `AUTH0_CLIENT_SECRET`
  - `AUTH0_SECRET` (a secure random string for encrypting cookies)
  - `APP_BASE_URL` (usually http://localhost:3000 for development)

### 4. Set Up Auth0

1. Create a [free Auth0 account](https://auth0.com/signup)
2. Create a new Regular Web Application
3. Configure the following settings:

   - **Allowed Callback URLs**: `http://localhost:3000/api/auth/callback`
   - **Allowed Logout URLs**: `http://localhost:3000`
   - **Allowed Web Origins**: `http://localhost:3000`

4. Create an Auth0 API if you need to access backend resources:
   - Set the identifier and use it as `AUTH0_AUDIENCE` in your `.env` file

### 5. Set Up Database & Data Models

```bash
# Generate Prisma client
npx prisma generate

# If using a local MongoDB instance, ensure it's running
# For example: mongod --dbpath /path/to/your/data/directory
```

### 6. Seed Initial Data

Populate your database with initial product data:

```bash
npm run seed
# or
yarn seed
```

This will create sample products from the catalog in your database.

### 7. Start Development Server

```bash
npm run dev
# or
yarn dev
```

Your application will be available at [http://localhost:3000](http://localhost:3000).

## Admin Access

To access the admin dashboard:

1. Register a new user through the Auth0 authentication flow
2. Manually update the user's role in your MongoDB database:
   ```js
   // Using MongoDB shell or a GUI like MongoDB Compass
   db.User.updateOne(
     { email: "your.email@example.com" },
     { $set: { role: "ADMIN" } }
   );
   ```
3. Visit [http://localhost:3000/admin](http://localhost:3000/admin) to access the admin dashboard

## Project Structure

```
tote-mart/
├── prisma/              # Database schema and seeders
├── public/              # Static assets
├── src/
│   ├── app/             # Next.js app router pages
│   │   ├── admin/       # Admin dashboard pages
│   │   ├── api/         # API routes
│   │   ├── auth/        # Authentication pages
│   │   └── product/     # Product pages
│   ├── components/      # React components
│   │   ├── admin/       # Admin-specific components
│   │   └── ui/          # Reusable UI components
│   ├── data/            # Static data and catalog
│   ├── generated/       # Generated Prisma client
│   └── lib/             # Utility functions
└── ...config files
```

## Database Management

### Resetting Product Data

To clear all products and reseed the database:

```bash
npm run reset-products
# or
yarn reset-products
```

### Database Schema

The application uses the following data models:

- **User**: Customer accounts and admin users
- **Product**: Product catalog items
- **Order**: Customer orders with status tracking
- **OrderItem**: Individual items within orders
- **Cart**: Shopping cart for users
- **CartItem**: Items in shopping carts
- **Payment**: Payment information for orders

## Deployment

### Production Build

```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Deployment Options

- **Vercel**: Recommended for Next.js applications

  ```bash
  npm install -g vercel
  vercel
  ```

- **Docker**: Deploy with Docker Compose

  ```bash
  # Build and start services
  npm run docker:up
  # or manually
  docker-compose up -d

  # View logs
  npm run docker:logs

  # Stop services
  npm run docker:down
  ```

## Troubleshooting

### Common Issues

- **MongoDB Connection Issues**:

  - Verify your MongoDB connection string and network access
  - Check if MongoDB is running: `mongod --version`
  - For Docker: `docker ps` to check if the mongo container is running

- **Auth0 Login Errors**:

  - Check Auth0 configuration and callback URLs
  - Verify that Auth0 environment variables are properly set
  - Check Auth0 logs in your Auth0 dashboard for specific error messages

- **Admin Access Denied**:

  - Ensure your user has the ADMIN role in the database
  - Check the user document in MongoDB to verify the role field
  - Auth0 login might be working but the role assignment might be incorrect

- **Products Not Showing**:

  - Run the seed command to populate products: `npm run seed`
  - Check your MongoDB connection
  - Check for errors in browser console or server logs

- **404 Errors on Admin Routes**:
  - Make sure your Auth0 setup is complete and working
  - Check the server logs for authentication errors
  - Temporarily comment out authentication checks in `src/app/admin/layout.tsx` during development

### Debug Mode

For more detailed logging, set the DEBUG environment variable:

```bash
# Windows PowerShell
$env:DEBUG="tote-mart:*"; npm run dev

# Unix/Linux/Mac
DEBUG=tote-mart:* npm run dev
```

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Created by Hasinthaka Piyumal &copy; 2025
