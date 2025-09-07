import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, ArrowUpDown, Eye } from "lucide-react";

export const metadata = {
    title: "Orders Management",
};

type Props = {
    searchParams: {
        q?: string;
        status?: string;
        sort?: string;
        order?: string;
        page?: string;
    }
}

export default async function OrdersPage({ searchParams }: Props) {
    const page = Number(searchParams.page) || 1;
    const pageSize = 10;
    const skip = (page - 1) * pageSize;

    // Build filter conditions
    const where: any = {};

    // Text search (search by order ID or customer name/email)
    if (searchParams.q) {
        where.OR = [
            {
                id: { contains: searchParams.q }
            },
            {
                user: {
                    OR: [
                        { name: { contains: searchParams.q, mode: 'insensitive' } },
                        { email: { contains: searchParams.q, mode: 'insensitive' } }
                    ]
                }
            }
        ];
    }

    // Status filter
    if (searchParams.status) {
        if (searchParams.status === "pending") where.status = "PENDING";
        else if (searchParams.status === "paid") where.status = "PAID";
        else if (searchParams.status === "shipped") where.status = "SHIPPED";
        else if (searchParams.status === "delivered") where.status = "DELIVERED";
        else if (searchParams.status === "cancelled") where.status = "CANCELLED";
    }

    // Build sort options
    let orderBy: any = { createdAt: "desc" };
    if (searchParams.sort === "date") {
        orderBy = { createdAt: searchParams.order === "asc" ? "asc" : "desc" };
    } else if (searchParams.sort === "total") {
        orderBy = { total: searchParams.order === "asc" ? "asc" : "desc" };
    } else if (searchParams.sort === "status") {
        orderBy = { status: searchParams.order === "asc" ? "asc" : "desc" };
    }

    // Fetch orders with pagination
    const [orders, totalCount] = await Promise.all([
        prisma.order.findMany({
            where,
            orderBy,
            skip,
            take: pageSize,
            include: {
                user: {
                    select: { name: true, email: true }
                },
                items: {
                    include: { product: true },
                    take: 1 // Just to get a preview of one item
                }
            }
        }),
        prisma.order.count({ where }),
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

    // Status badge helper
    const getStatusBadge = (status: string) => {
        switch (status) {
            case "DELIVERED":
                return "bg-green-100 text-green-800";
            case "SHIPPED":
                return "bg-blue-100 text-blue-800";
            case "PAID":
                return "bg-purple-100 text-purple-800";
            case "PENDING":
                return "bg-yellow-100 text-yellow-800";
            case "CANCELLED":
                return "bg-red-100 text-red-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
                    <p className="text-muted-foreground">Manage and track customer orders.</p>
                </div>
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
                            placeholder="Search orders..."
                            className="block w-full pl-10 py-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </form>
                </div>

                <div className="flex gap-2">
                    <select
                        name="status"
                        defaultValue={searchParams.status || ""}
                        onChange={(e) => {
                            const params = new URLSearchParams(searchParams as any);
                            params.set("status", e.target.value);
                            window.location.search = params.toString();
                        }}
                        className="px-3 py-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            {/* Orders table */}
            <div className="bg-white rounded-md border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Order ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Customer
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <Link href={getSortUrl("date")} className="flex items-center">
                                        Date
                                        <ArrowUpDown className="ml-1 size-3.5" />
                                    </Link>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <Link href={getSortUrl("total")} className="flex items-center">
                                        Total
                                        <ArrowUpDown className="ml-1 size-3.5" />
                                    </Link>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <Link href={getSortUrl("status")} className="flex items-center">
                                        Status
                                        <ArrowUpDown className="ml-1 size-3.5" />
                                    </Link>
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-blue-600">
                                            #{order.id.slice(-6).toUpperCase()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium">{order.user.name}</div>
                                        <div className="text-sm text-gray-500">{order.user.email}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium">
                                            ${(order.total / 100).toFixed(2)}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusBadge(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <Button asChild size="sm" variant="ghost">
                                            <Link href={`/admin/orders/${order.id}`}>
                                                <Eye className="size-4 mr-1" />
                                                View
                                            </Link>
                                        </Button>
                                    </td>
                                </tr>
                            ))}

                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                                        No orders found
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
                        of <span className="font-medium">{totalCount}</span> orders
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
