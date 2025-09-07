import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, Clock, CreditCard, Truck, Package, Check, AlertTriangle } from "lucide-react";

export const metadata = {
    title: "Order Details",
};

type Props = {
    params: { id: string };
};

export default async function OrderDetailPage({ params }: Props) {
    // Fetch order details with related data
    const order = await prisma.order.findUnique({
        where: { id: params.id },
        include: {
            user: true,
            items: {
                include: { product: true },
            },
            payment: true,
        },
    });

    if (!order) {
        return notFound();
    }

    // Server action to update order status
    async function updateOrderStatus(formData: FormData) {
        "use server";

        const newStatus = formData.get("status") as string;

        // Update order status
        await prisma.order.update({
            where: { id: params.id },
            data: { status: newStatus as any },
        });

        revalidatePath(`/admin/orders/${params.id}`);
    }

    // Order status steps
    const orderSteps = [
        {
            status: "PENDING",
            label: "Order Placed",
            description: "Order has been placed",
            icon: <Clock className="size-5" />,
            completed: true,
        },
        {
            status: "PAID",
            label: "Payment Confirmed",
            description: "Payment has been received",
            icon: <CreditCard className="size-5" />,
            completed: ["PAID", "SHIPPED", "DELIVERED"].includes(order.status),
        },
        {
            status: "SHIPPED",
            label: "Order Shipped",
            description: "Order has been shipped",
            icon: <Truck className="size-5" />,
            completed: ["SHIPPED", "DELIVERED"].includes(order.status),
        },
        {
            status: "DELIVERED",
            label: "Order Delivered",
            description: "Order has been delivered",
            icon: <Package className="size-5" />,
            completed: ["DELIVERED"].includes(order.status),
        },
    ];

    // Format date helper
    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }).format(new Date(date));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href="/admin/orders">
                            <ChevronLeft className="size-4" /> Back
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Order #{order.id.slice(-6).toUpperCase()}
                    </h1>
                </div>

                {order.status === "CANCELLED" ? (
                    <div className="inline-flex items-center gap-1.5 bg-red-100 text-red-800 px-3 py-1.5 rounded-full text-sm font-medium">
                        <AlertTriangle className="size-4" /> Cancelled
                    </div>
                ) : (
                    <form action={updateOrderStatus} className="flex gap-3">
                        <select
                            name="status"
                            defaultValue={order.status}
                            className="px-3 py-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                            disabled={order.status === "DELIVERED" || order.status === "CANCELLED"}
                        >
                            <option value="PENDING">Pending</option>
                            <option value="PAID">Paid</option>
                            <option value="SHIPPED">Shipped</option>
                            <option value="DELIVERED">Delivered</option>
                            <option value="CANCELLED">Cancelled</option>
                        </select>
                        <Button
                            type="submit"
                            variant="outline"
                            disabled={order.status === "DELIVERED" || order.status === "CANCELLED"}
                        >
                            Update Status
                        </Button>
                    </form>
                )}
            </div>

            {/* Order status progress */}
            {order.status !== "CANCELLED" && (
                <Card className="p-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                        <h2 className="text-lg font-medium">Order Progress</h2>
                        <div className="mt-2 md:mt-0 text-sm text-gray-500">
                            Placed on {formatDate(order.createdAt)}
                        </div>
                    </div>

                    <div className="relative">
                        {/* Progress bar */}
                        <div className="hidden md:block absolute top-5 left-0 w-full h-0.5 bg-gray-200">
                            <div
                                className="absolute top-0 h-0.5 bg-primary transition-all"
                                style={{
                                    width: order.status === "PENDING" ? "0%" :
                                        order.status === "PAID" ? "33%" :
                                            order.status === "SHIPPED" ? "67%" :
                                                order.status === "DELIVERED" ? "100%" : "0%"
                                }}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {orderSteps.map((step, index) => (
                                <div key={step.status} className="flex flex-col items-center">
                                    <div className={`flex items-center justify-center size-10 rounded-full 
                    ${step.completed ? "bg-primary text-white" : "bg-gray-100 text-gray-400"} 
                    mb-2 transition-colors relative z-10`}
                                    >
                                        {step.completed ? <Check className="size-5" /> : step.icon}
                                    </div>
                                    <div className="text-center">
                                        <p className={`font-medium ${step.completed ? "text-primary" : "text-gray-500"}`}>
                                            {step.label}
                                        </p>
                                        <p className="text-sm text-gray-500">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Order details */}
                <div className="md:col-span-2 space-y-6">
                    <Card className="p-6">
                        <h2 className="text-lg font-medium mb-4">Order Items</h2>
                        <div className="divide-y">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex py-4 gap-4">
                                    <div className="flex-shrink-0 relative size-16 bg-gray-100 rounded-md overflow-hidden">
                                        {item.product.imageUrl ? (
                                            <Image
                                                src={item.product.imageUrl}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-gray-400">
                                                No img
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 flex flex-col">
                                        <Link
                                            href={`/admin/products/${item.product.id}`}
                                            className="text-sm font-medium text-blue-600 hover:underline"
                                        >
                                            {item.product.name}
                                        </Link>
                                        <div className="text-sm text-gray-500 line-clamp-1">
                                            {item.product.description || "No description"}
                                        </div>
                                        <div className="mt-auto flex items-center justify-between">
                                            <div className="text-sm">
                                                Qty: <span className="font-medium">{item.quantity}</span>
                                            </div>
                                            <div className="font-medium">
                                                ${(item.price / 100).toFixed(2)}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 pt-4 border-t space-y-2">
                            <div className="flex justify-between text-sm">
                                <span>Subtotal</span>
                                <span>${(order.total / 100).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between font-medium">
                                <span>Total</span>
                                <span>${(order.total / 100).toFixed(2)}</span>
                            </div>
                        </div>
                    </Card>

                    {/* Payment details */}
                    <Card className="p-6">
                        <h2 className="text-lg font-medium mb-4">Payment Details</h2>
                        {order.payment ? (
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Payment Method</span>
                                    <span className="font-medium">{order.payment.method}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Payment Status</span>
                                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${order.payment.status === "COMPLETED" ? "bg-green-100 text-green-800" :
                                            order.payment.status === "FAILED" ? "bg-red-100 text-red-800" :
                                                "bg-yellow-100 text-yellow-800"
                                        }`}>
                                        {order.payment.status}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Amount</span>
                                    <span className="font-medium">${(order.payment.amount / 100).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Date</span>
                                    <span>{formatDate(order.payment.createdAt)}</span>
                                </div>
                            </div>
                        ) : (
                            <p className="text-gray-500">No payment details available</p>
                        )}
                    </Card>
                </div>

                {/* Customer details */}
                <div className="md:col-span-1 space-y-6">
                    <Card className="p-6">
                        <h2 className="text-lg font-medium mb-4">Customer Information</h2>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-500">Name</p>
                                <p className="font-medium">{order.user.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{order.user.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Customer Since</p>
                                <p>{new Date(order.user.createdAt).toLocaleDateString()}</p>
                            </div>
                            <Link
                                href={`/admin/customers/${order.user.id}`}
                                className="mt-2 inline-flex text-primary text-sm hover:underline"
                            >
                                View customer profile
                            </Link>
                        </div>
                    </Card>

                    {/* Order details summary */}
                    <Card className="p-6">
                        <h2 className="text-lg font-medium mb-4">Order Information</h2>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-500">Order ID</p>
                                <p className="font-medium">{order.id}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Date Placed</p>
                                <p>{formatDate(order.createdAt)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Order Status</p>
                                <p className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${order.status === "DELIVERED" ? "bg-green-100 text-green-800" :
                                        order.status === "SHIPPED" ? "bg-blue-100 text-blue-800" :
                                            order.status === "PAID" ? "bg-purple-100 text-purple-800" :
                                                order.status === "CANCELLED" ? "bg-red-100 text-red-800" :
                                                    "bg-yellow-100 text-yellow-800"
                                    }`}>
                                    {order.status}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Items</p>
                                <p>{order.items.length}</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
