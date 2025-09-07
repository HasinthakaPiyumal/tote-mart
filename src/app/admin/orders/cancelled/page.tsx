import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search, ArrowUpDown, Eye, AlertTriangle } from "lucide-react";

export const metadata = {
    title: "Cancelled Orders",
};

type Props = {
    searchParams: {
        q?: string;
        sort?: string;
        order?: string;
        page?: string;
        timeframe?: string;
    }
}

export default async function CancelledOrdersPage({ searchParams }: Props) {
    const page = Number(searchParams.page) || 1;
    const pageSize = 10;
    const skip = (page - 1) * pageSize;

    // Build filter conditions - only show cancelled orders
    const where: any = {
        status: "CANCELLED"
    };

    // Text search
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

    // Timeframe filter
    if (searchParams.timeframe) {
        const now = new Date();

        if (searchParams.timeframe === "today") {
            const startOfDay = new Date(now);
            startOfDay.setHours(0, 0, 0, 0);
            where.createdAt = { gte: startOfDay };
        } else if (searchParams.timeframe === "week") {
            const startOfWeek = new Date(now);
            startOfWeek.setDate(now.getDate() - 7);
            where.createdAt = { gte: startOfWeek };
        } else if (searchParams.timeframe === "month") {
            const startOfMonth = new Date(now);
            startOfMonth.setMonth(now.getMonth() - 1);
            where.createdAt = { gte: startOfMonth };
        }
    }

    // Build sort options
    let orderBy: any = { createdAt: "desc" };
    if (searchParams.sort === "date") {
        orderBy = { createdAt: searchParams.order === "asc" ? "asc" : "desc" };
    } else if (searchParams.sort === "total") {
        orderBy = { total: searchParams.order === "asc" ? "asc" : "desc" };
    }

    // Fetch cancelled orders with pagination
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

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Cancelled Orders</h1>
                    <p className="text-muted-foreground">Review and manage cancelled customer orders.</p>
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
                            placeholder="Search cancelled orders..."
                            className="block w-full pl-10 py-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </form>
                </div>

                <div className="flex gap-2">
                    <select
                        name="timeframe"
                        defaultValue={searchParams.timeframe || ""}
                        onChange={(e) => {
                            const params = new URLSearchParams(searchParams as any);
                            params.set("timeframe", e.target.value);
                            window.location.search = params.toString();
                        }}
                        className="px-3 py-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        <option value="">All Time</option>
                        <option value="today">Today</option>
                        <option value="week">Last 7 Days</option>
                        <option value="month">Last 30 Days</option>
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
                                        Cancelled On
                                        <ArrowUpDown className="ml-1 size-3.5" />
                                    </Link>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <Link href={getSortUrl("total")} className="flex items-center">
                                        Order Value
                                        <ArrowUpDown className="ml-1 size-3.5" />
                                    </Link>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Items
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
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <AlertTriangle className="size-4 text-amber-500 mr-2" />
                                            <span className="text-sm">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</span>
                                        </div>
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
                                        No cancelled orders found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Analytics summary */}
            {orders.length > 0 && (
                <Card className="p-6 bg-white border rounded-md">
                    <h2 className="text-lg font-medium mb-4">Cancellation Analysis</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <div className="text-sm text-gray-500">Total Cancellations</div>
                            <div className="text-2xl font-bold">{totalCount}</div>
                        </div>
                        <div>
                            <div className="text-sm text-gray-500">Lost Revenue</div>
                            <div className="text-2xl font-bold text-red-600">
                                ${(orders.reduce((sum, order) => sum + order.total, 0) / 100).toFixed(2)}
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-gray-500">Most Common Item</div>
                            <div className="text-lg font-medium">
                                {/* Would require additional query to determine */}
                                Analytics in progress
                            </div>
                        </div>
                    </div>
                </Card>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                        Showing <span className="font-medium">{skip + 1}</span> to{" "}
                        <span className="font-medium">
                            {Math.min(skip + pageSize, totalCount)}
                        </span>{" "}
                        of <span className="font-medium">{totalCount}</span> cancelled orders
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
