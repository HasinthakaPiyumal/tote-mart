import { PrismaClient } from "../src/generated/prisma";
import { seedProducts } from "./seeders/productSeeder";

const prisma = new PrismaClient();

/**
 * Resets the products collection and reseeds it
 * Use this script when you want to start fresh with product data
 */
async function resetProducts() {
  console.log("🔄 Resetting products collection...");

  try {
    // Delete all products
    await prisma.product.deleteMany({});
    console.log("✅ All products deleted");

    // Reseed products
    await seedProducts();

    console.log("✅ Product reset completed successfully");
  } catch (error) {
    console.error("❌ Product reset failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Execute the reset
resetProducts().catch((error) => {
  console.error("❌ Unexpected error during reset:", error);
  process.exit(1);
});
