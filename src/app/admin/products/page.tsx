import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Search, Filter, ArrowUpDown } from "lucide-react";

export const metadata = {
    title: "Products Management",
};

type Props = {
    searchParams: {
        q?: string;
        filter?: string;
        sort?: string;
        order?: string;
        page?: string;
    }
}

export default async function ProductsPage({ searchParams }: Props) {
    const page = Number(searchParams.page) || 1;
    const pageSize = 10;
    const skip = (page - 1) * pageSize;

    // Build filter conditions
    let where: any = {};

    // Text search
    if (searchParams.q) {
        where.OR = [
            { name: { contains: searchParams.q, mode: 'insensitive' } },
            { description: { contains: searchParams.q, mode: 'insensitive' } }
        ];
    }

    // Stock filter
    if (searchParams.filter === "low-stock") {
        where.stock = { lte: 10 };
    } else if (searchParams.filter === "out-of-stock") {
        where.stock = { equals: 0 };
    } else if (searchParams.filter === "in-stock") {
        where.stock = { gt: 0 };
    }

    // Build sort options
    let orderBy: any = { createdAt: "desc" };
    if (searchParams.sort === "name") {
        orderBy = { name: searchParams.order || "asc" };
    } else if (searchParams.sort === "price") {
        orderBy = { price: searchParams.order || "asc" };
    } else if (searchParams.sort === "stock") {
        orderBy = { stock: searchParams.order || "asc" };
    }

    // Fetch products with pagination
    const [products, totalCount] = await Promise.all([
        prisma.product.findMany({
            where,
            orderBy,
            skip,
            take: pageSize,
        }),
        prisma.product.count({ where }),
    ]);

    const totalPages = Math.ceil(totalCount / pageSize);

    // Create sort URL helper
    const getSortUrl = (field: string) => {
        const newOrder =
            searchParams.sort === field && searchParams.order === "asc"
                ? "desc"
                : "asc";

        const params = new URLSearchParams(searchParams as any);
        params.set("sort", field);
        params.set("order", newOrder);
        return `?${params.toString()}`;
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Products</h1>
                    <p className="text-muted-foreground">Manage your product inventory and details.</p>
                </div>
                <Button asChild>
                    <Link href="/admin/products/new">
                        <Plus className="size-4 mr-1" /> Add Product
                    </Link>
                </Button>
            </div>

            {/* Search and filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <Search className="size-4 text-gray-400" />
                    </div>
                    <form>
                        <input
                            type="search"
                            name="q"
                            defaultValue={searchParams.q || ""}
                            placeholder="Search products..."
                            className="block w-full pl-10 py-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </form>
                </div>

                <div className="flex gap-2">
                    <select
                        name="filter"
                        defaultValue={searchParams.filter || ""}
                        onChange={(e) => {
                            const params = new URLSearchParams(searchParams as any);
                            params.set("filter", e.target.value);
                            window.location.search = params.toString();
                        }}
                        className="px-3 py-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        <option value="">All Stock Status</option>
                        <option value="low-stock">Low Stock</option>
                        <option value="out-of-stock">Out of Stock</option>
                        <option value="in-stock">In Stock</option>
                    </select>
                </div>
            </div>

            {/* Products table */}
            <div className="bg-white rounded-md border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Product
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <Link href={getSortUrl("price")} className="flex items-center">
                                        Price
                                        <ArrowUpDown className="ml-1 size-3.5" />
                                    </Link>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <Link href={getSortUrl("stock")} className="flex items-center">
                                        Stock
                                        <ArrowUpDown className="ml-1 size-3.5" />
                                    </Link>
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 relative">
                                                {product.imageUrl ? (
                                                    <Image
                                                        src={product.imageUrl}
                                                        alt={product.name}
                                                        fill
                                                        className="object-cover rounded-md"
                                                    />
                                                ) : (
                                                    <div className="h-10 w-10 rounded-md bg-gray-200 flex items-center justify-center">
                                                        <span className="text-xs text-gray-500">No img</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {product.name}
                                                </div>
                                                <div className="text-xs text-gray-500 truncate max-w-[250px]">
                                                    {product.description || "No description"}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium">
                                            ${(product.price / 100).toFixed(2)}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${product.stock > 10 ? "bg-green-100 text-green-800" :
                                                product.stock > 0 ? "bg-yellow-100 text-yellow-800" :
                                                    "bg-red-100 text-red-800"
                                            }`}>
                                            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-3">
                                            <Link
                                                href={`/admin/products/${product.id}`}
                                                className="text-indigo-600 hover:text-indigo-900 p-1"
                                            >
                                                <Edit className="size-4" />
                                                <span className="sr-only">Edit</span>
                                            </Link>
                                            <button
                                                className="text-red-600 hover:text-red-900 p-1"
                                                aria-label="Delete product"
                                            >
                                                <Trash2 className="size-4" />
                                                <span className="sr-only">Delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {products.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                                        No products found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                        Showing <span className="font-medium">{skip + 1}</span> to{" "}
                        <span className="font-medium">
                            {Math.min(skip + pageSize, totalCount)}
                        </span>{" "}
                        of <span className="font-medium">{totalCount}</span> products
                    </div>
                    <nav className="flex space-x-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                            const params = new URLSearchParams(searchParams as any);
                            params.set("page", pageNum.toString());

                            return (
                                <Link
                                    key={pageNum}
                                    href={`?${params.toString()}`}
                                    className={`inline-flex items-center justify-center size-8 rounded-md ${pageNum === page
                                            ? "bg-primary text-white"
                                            : "bg-white text-gray-500 hover:bg-gray-100"
                                        }`}
                                >
                                    {pageNum}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            )}
        </div>
    );
}
