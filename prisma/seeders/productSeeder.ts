import { PrismaClient } from "../../src/generated/prisma";
import { catalog } from "../../src/data/catalog";

const prisma = new PrismaClient();

/**
 * Seeds the database with product data from the catalog
 */
export async function seedProducts() {
  console.log("🌱 Starting product seeder...");

  // Count existing products to determine if we need to seed
  const existingProductsCount = await prisma.product.count();

  if (existingProductsCount > 0) {
    console.log(
      `👉 ${existingProductsCount} products already exist. Skipping seed.`
    );
    console.log("ℹ️  To reseed, clear the products collection first.");
    return;
  }

  // Map catalog products to database schema
  const productData = catalog.map((product) => ({
    name: product.name,
    description: product.description || null,
    price: product.price, // price is in cents in both catalog and schema
    stock: Math.floor(Math.random() * 100) + 10, // Random stock between 10-110
    imageUrl: product.image,
  }));

  try {
    // Create all products
    const createdProducts = await prisma.product.createMany({
      data: productData,
    });

    console.log(`✅ Successfully created ${createdProducts.count} products`);
  } catch (error) {
    console.error("❌ Error seeding products:", error);
  }
}

/**
 * Function to update existing products with new stock values
 * Useful for testing low stock scenarios
 */
export async function updateProductStock(
  productName: string,
  newStock: number
) {
  try {
    const product = await prisma.product.findFirst({
      where: { name: { contains: productName, mode: "insensitive" } },
    });

    if (!product) {
      console.error(
        `❌ Product with name containing "${productName}" not found`
      );
      return;
    }

    await prisma.product.update({
      where: { id: product.id },
      data: { stock: newStock },
    });

    console.log(`✅ Updated stock for "${product.name}" to ${newStock}`);
  } catch (error) {
    console.error(`❌ Error updating product stock:`, error);
  }
}

// For testing specific stock scenarios
export async function createLowStockScenarios() {
  try {
    // Find a few products to set as low stock
    const products = await prisma.product.findMany({
      take: 2,
    });

    if (products.length === 0) {
      console.log("❌ No products found to update");
      return;
    }

    // Set one product as low stock
    await prisma.product.update({
      where: { id: products[0].id },
      data: { stock: 5 },
    });

    // Set another product as out of stock
    if (products.length > 1) {
      await prisma.product.update({
        where: { id: products[1].id },
        data: { stock: 0 },
      });
    }

    console.log("✅ Created low stock scenarios");
  } catch (error) {
    console.error("❌ Error creating low stock scenarios:", error);
  }
}
