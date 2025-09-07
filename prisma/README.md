# Tote-Mart Product Seeders

This directory contains scripts to seed your database with product data for development and testing purposes.

## Available Scripts

### Seeding Products

To populate your database with initial product data from the catalog:

```bash
npm run seed
# or
npm run db:seed
```

This will:

1. Check if products already exist in the database
2. If no products exist, create all products from the catalog
3. Create some low stock scenarios for testing (a few products with low/no stock)

### Resetting Product Data

If you need to clear all products and start fresh:

```bash
npm run reset-products
```

This will:

1. Delete all existing products from the database
2. Reseed with fresh product data from the catalog

## Modifying Seed Data

The product data comes from `src/data/catalog.ts`. If you want to update the seeded products:

1. Update the catalog data in that file
2. Run the reset script to refresh the data

## Creating New Seeders

As your application grows, you can add more seeders for different models:

1. Create a new seeder file in the `prisma/seeders/` directory (e.g., `userSeeder.ts`)
2. Import and call your new seeder in `prisma/seed.ts`

## Troubleshooting

If you encounter errors during seeding:

- Make sure your MongoDB connection is properly configured in your `.env` file
- Check that the database user has proper permissions
- Verify that your schema matches the seed data structure

For database connection issues, check the `DATABASE_URL` in your `.env` file.
