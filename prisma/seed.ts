import { PrismaClient } from "../src/generated/prisma";
import { seedProducts, createLowStockScenarios } from "./seeders/productSeeder";

const prisma = new PrismaClient();

/**
 * Main seed function to populate the database with initial data
 */
async function main() {
  console.log("🚀 Starting database seeding...");

  try {
    // Seed products from catalog
    await seedProducts();

    // Create some low stock scenarios for testing
    await createLowStockScenarios();

    // Add additional seeders here as your application grows
    // await seedUsers();
    // await seedOrders();

    console.log("✅ Seeding completed successfully");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Execute the seeder
main().catch((error) => {
  console.error("❌ Unexpected error during seeding:", error);
  process.exit(1);
});
