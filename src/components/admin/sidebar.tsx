"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    FileText,
    Users,
    Settings,
    LogOut,
    Store
} from "lucide-react";
import { cn } from "@/lib/utils";

// Navigation items for admin sidebar
const navItems = [
    {
        name: "Dashboard",
        href: "/admin",
        icon: <LayoutDashboard className="size-5" />,
    },
    {
        name: "Products",
        href: "/admin/products",
        icon: <Package className="size-5" />,
    },
    {
        name: "Orders",
        href: "/admin/orders",
        icon: <ShoppingBag className="size-5" />,
    },
    {
        name: "Cancelled Orders",
        href: "/admin/orders/cancelled",
        icon: <FileText className="size-5" />,
    },
    {
        name: "Customers",
        href: "/admin/customers",
        icon: <Users className="size-5" />,
    },
    {
        name: "Settings",
        href: "/admin/settings",
        icon: <Settings className="size-5" />,
    },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <div className="hidden md:flex flex-col w-64 bg-white border-r">
            {/* Logo */}
            <div className="flex items-center justify-center h-16 border-b">
                <Link href="/admin" className="flex items-center">
                    <Store className="size-6 mr-2 text-primary" />
                    <span className="text-lg font-bold">Tote Mart Admin</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-2">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={cn(
                                    "flex items-center px-4 py-2.5 rounded-md group transition-colors",
                                    pathname === item.href
                                        ? "bg-primary text-primary-foreground"
                                        : "text-gray-700 hover:bg-gray-100"
                                )}
                            >
                                <span className="mr-3">{item.icon}</span>
                                <span>{item.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t">
                <Link
                    href="/"
                    className="flex items-center px-4 py-2 text-gray-700 rounded-md hover:bg-gray-100"
                >
                    <Store className="size-5 mr-3" />
                    <span>Visit Store</span>
                </Link>
                <Link
                    href="/api/auth/logout"
                    className="flex items-center px-4 py-2 mt-2 text-gray-700 rounded-md hover:bg-gray-100"
                >
                    <LogOut className="size-5 mr-3" />
                    <span>Logout</span>
                </Link>
            </div>
        </div>
    );
}
