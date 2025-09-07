import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft } from "lucide-react";

export const metadata = {
    title: "Edit Product",
};

type Props = {
    params: { id: string };
};

export default async function EditProductPage({ params }: Props) {
    // Fetch product details
    const product = await prisma.product.findUnique({
        where: { id: params.id },
    });

    if (!product) {
        return notFound();
    }

    // Server action to update the product
    async function updateProduct(formData: FormData) {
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

        // Update the product in the database
        await prisma.product.update({
            where: { id: params.id },
            data: {
                name,
                description,
                price,
                stock,
                imageUrl: imageUrl || null,
            },
        });

        // Revalidate products page and redirect
        revalidatePath("/admin/products");
        revalidatePath(`/admin/products/${params.id}`);
        redirect("/admin/products");
    }

    // Server action to delete the product
    async function deleteProduct() {
        "use server";

        // Check if product is used in any orders before deletion
        const orderItems = await prisma.orderItem.findFirst({
            where: { productId: params.id },
        });

        if (orderItems) {
            // Product is used in orders, so we can't delete it
            // Instead, we could mark it as discontinued or handle differently
            return { error: "Cannot delete product as it is referenced in orders" };
        }

        // Safe to delete
        await prisma.product.delete({
            where: { id: params.id },
        });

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
                    <h1 className="text-2xl font-bold tracking-tight">Edit Product</h1>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Product preview card */}
                <Card className="md:col-span-1 p-6 space-y-4">
                    <div className="aspect-square relative rounded-lg overflow-hidden mb-4">
                        {product.imageUrl ? (
                            <Image
                                src={product.imageUrl}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                                <span className="text-gray-400">No image</span>
                            </div>
                        )}
                    </div>

                    <h2 className="text-lg font-semibold">{product.name}</h2>
                    <p className="text-gray-500 text-sm line-clamp-3">{product.description}</p>

                    <div className="flex justify-between">
                        <div>
                            <div className="text-sm text-gray-500">Price</div>
                            <div className="font-semibold">${(product.price / 100).toFixed(2)}</div>
                        </div>
                        <div>
                            <div className="text-sm text-gray-500">Stock</div>
                            <div className="font-semibold">{product.stock}</div>
                        </div>
                    </div>

                    {/* Delete button */}
                    <form action={deleteProduct}>
                        <Button
                            type="submit"
                            variant="destructive"
                            className="w-full"
                            onClick={(e) => {
                                if (!confirm("Are you sure you want to delete this product? This cannot be undone.")) {
                                    e.preventDefault();
                                }
                            }}
                        >
                            Delete Product
                        </Button>
                    </form>
                </Card>

                {/* Edit form */}
                <Card className="md:col-span-2 p-6">
                    <form action={updateProduct} className="space-y-6">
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
                                        defaultValue={product.name}
                                        className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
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
                                        defaultValue={product.description || ""}
                                        className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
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
                                            defaultValue={(product.price / 100).toFixed(2)}
                                            className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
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
                                            defaultValue={product.stock}
                                            className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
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
                                        defaultValue={product.imageUrl || ""}
                                        className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3">
                            <Button type="button" variant="outline" asChild>
                                <Link href="/admin/products">Cancel</Link>
                            </Button>
                            <Button type="submit">Update Product</Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
}
