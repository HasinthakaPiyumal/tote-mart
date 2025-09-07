import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata = {
    title: "Add New Product",
};

export default function NewProductPage() {
    // Server action to add a new product
    async function createProduct(formData: FormData) {
        "use server";

        // Extract form data
        const name = formData.get("name") as string;
        const description = formData.get("description") as string;
        const price = parseFloat(formData.get("price") as string) * 100; // Convert to cents
        const stock = parseInt(formData.get("stock") as string, 10);
        const imageUrl = formData.get("imageUrl") as string;

        // Simple validation
        if (!name || isNaN(price) || isNaN(stock)) {
            return { error: "Missing required fields or invalid values" };
        }

        // Create the product in the database
        await prisma.product.create({
            data: {
                name,
                description,
                price,
                stock,
                imageUrl
            }
        });

        // Revalidate products page and redirect
        revalidatePath("/admin/products");
        redirect("/admin/products");
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href="/admin/products">
                            <ChevronLeft className="size-4" /> Back
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">Add New Product</h1>
                </div>
            </div>

            <Card className="p-6 max-w-2xl">
                <form action={createProduct} className="space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium leading-6 text-gray-900"
                            >
                                Product Name
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
                                    placeholder="Enter product name"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="description"
                                className="block text-sm font-medium leading-6 text-gray-900"
                            >
                                Description
                            </label>
                            <div className="mt-2">
                                <textarea
                                    name="description"
                                    id="description"
                                    rows={4}
                                    className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
                                    placeholder="Enter product description"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="price"
                                    className="block text-sm font-medium leading-6 text-gray-900"
                                >
                                    Price ($)
                                </label>
                                <div className="mt-2">
                                    <input
                                        type="number"
                                        name="price"
                                        id="price"
                                        step="0.01"
                                        min="0"
                                        required
                                        className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="stock"
                                    className="block text-sm font-medium leading-6 text-gray-900"
                                >
                                    Stock Quantity
                                </label>
                                <div className="mt-2">
                                    <input
                                        type="number"
                                        name="stock"
                                        id="stock"
                                        min="0"
                                        required
                                        className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="imageUrl"
                                className="block text-sm font-medium leading-6 text-gray-900"
                            >
                                Image URL
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="imageUrl"
                                    id="imageUrl"
                                    className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>
                            <p className="mt-1 text-xs text-gray-500">
                                For testing, you can use one of the existing image paths like "/classic-canvas-tote-bag-beige-color.jpg"
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Button type="button" variant="outline" asChild>
                            <Link href="/admin/products">Cancel</Link>
                        </Button>
                        <Button type="submit">Create Product</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
