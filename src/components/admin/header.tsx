import React from "react";
import { Menu, Bell, Search } from "lucide-react";
import Image from "next/image";

type AdminHeaderProps = {
    user: {
        name?: string;
        email?: string;
        picture?: string;
    };
};

export default function AdminHeader({ user }: AdminHeaderProps) {
    return (
        <header className="bg-white border-b h-16 flex items-center justify-between px-4">
            {/* Mobile menu button */}
            <div className="md:hidden">
                <button className="p-2 rounded-md hover:bg-gray-100">
                    <Menu className="size-5" />
                </button>
            </div>

            {/* Search */}
            <div className="hidden md:flex relative flex-1 max-w-md mx-4">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Search className="size-4 text-gray-400" />
                </div>
                <input
                    type="search"
                    placeholder="Search..."
                    className="block w-full pl-10 py-1.5 text-sm border rounded-md bg-gray-50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
                <button className="p-1.5 rounded-full hover:bg-gray-100 relative">
                    <Bell className="size-5" />
                    <span className="absolute top-0 right-0 size-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="flex items-center gap-2">
                    <div className="relative size-8 rounded-full overflow-hidden">
                        <Image
                            src={user.picture || "/placeholder-user.jpg"}
                            alt={user.name || "Admin user"}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="hidden md:block">
                        <div className="text-sm font-medium">{user.name || "Admin"}</div>
                        <div className="text-xs text-gray-500">{user.email || ""}</div>
                    </div>
                </div>
            </div>
        </header>
    );
}
