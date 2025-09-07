import { prisma } from "@/lib/prisma";
import {
    ShoppingBag,
    Package,
    AlertCircle,
    CreditCard,
    TrendingUp,
    Users,
    ArrowUpRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import React from "react";

export const metadata = {
    title: "Admin Dashboard",
};

export default async function AdminDashboardPage() {
    // Fetch summary data for dashboard
    const [
        totalOrders,
        pendingOrders,
        cancelledOrders,
        totalProducts,
        lowStockProducts,
        totalUsers
    ] = await Promise.all([
        prisma.order.count(),
        prisma.order.count({ where: { status: "PENDING" } }),
        prisma.order.count({ where: { status: "CANCELLED" } }),
        prisma.product.count(),
        prisma.product.count({ where: { stock: { lte: 10 } } }),
        prisma.user.count()
    ]);

    // Calculate revenue (simplified example)
    const revenueData = await prisma.order.aggregate({
        where: {
            status: { not: "CANCELLED" }
        },
        _sum: {
            total: true
        }
    });

    const revenue = revenueData._sum.total || 0;

    // Define dashboard stat cards
    const statCards = [
        {
            title: "Total Orders",
            value: totalOrders,
            icon: <ShoppingBag className="size-5" />,
            color: "text-blue-500",
            link: "/admin/orders",
        },
        {
            title: "Pending Orders",
            value: pendingOrders,
            icon: <CreditCard className="size-5" />,
            color: "text-amber-500",
            link: "/admin/orders?status=pending",
        },
        {
            title: "Cancelled Orders",
            value: cancelledOrders,
            icon: <AlertCircle className="size-5" />,
            color: "text-red-500",
            link: "/admin/orders/cancelled",
        },
        {
            title: "Total Revenue",
            value: `$${(revenue / 100).toFixed(2)}`,
            icon: <TrendingUp className="size-5" />,
            color: "text-emerald-500",
            link: "/admin/orders",
        },
        {
            title: "Products",
            value: totalProducts,
            icon: <Package className="size-5" />,
            color: "text-purple-500",
            link: "/admin/products",
        },
        {
            title: "Low Stock",
            value: lowStockProducts,
            icon: <AlertCircle className="size-5" />,
            color: "text-orange-500",
            link: "/admin/products?filter=low-stock",
        },
        {
            title: "Customers",
            value: totalUsers,
            icon: <Users className="size-5" />,
            color: "text-indigo-500",
            link: "/admin/customers",
        },
    ];

    // Fetch recent orders for the dashboard
    const recentOrders = await prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
            user: { select: { name: true, email: true } },
            items: { include: { product: true }, take: 1 } // Just get one item to show product name
        }
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Overview of your store performance and recent activity.</p>
            </div>

            {/* Stats cards */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {statCards.map((stat) => (
                    <Link key={stat.title} href={stat.link}>
                        <Card className="hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                <div className={`p-1.5 rounded-full ${stat.color.replace('text-', 'bg-')}/10`}>
                                    {React.cloneElement(stat.icon, { className: `${stat.color}` })}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <div className="flex items-center pt-1 text-xs text-muted-foreground">
                                    <span className="flex items-center text-emerald-500 gap-1">
                                        <ArrowUpRight className="size-3.5" /> View details
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>

            {/* Recent orders */}
            <div>
                <h2 className="text-lg font-medium mb-4">Recent Orders</h2>
                <div className="rounded-md border overflow-hidden">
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
                                    Product
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Amount
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Date
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {recentOrders.length > 0 ? (
                                recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                                            <Link href={`/admin/orders/${order.id}`}>
                                                #{order.id.slice(-6)}
                                            </Link>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            {order.user.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            {order.items[0]?.product.name}{order.items.length > 1 ? ` +${order.items.length - 1} more` : ""}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            ${(order.total / 100).toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${order.status === "DELIVERED" ? "bg-green-100 text-green-800" :
                                                order.status === "SHIPPED" ? "bg-blue-100 text-blue-800" :
                                                    order.status === "CANCELLED" ? "bg-red-100 text-red-800" :
                                                        "bg-yellow-100 text-yellow-800"
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                                        No recent orders found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 flex justify-end">
                    <Link
                        href="/admin/orders"
                        className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                        View all orders <ArrowUpRight className="size-3.5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
