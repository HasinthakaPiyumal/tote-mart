import React from "react";
import AdminSidebar from "@/components/admin/sidebar";
import AdminHeader from "@/components/admin/header";
import { auth0 } from "@/lib/auth0";
import { notFound } from "next/navigation";

// Admin layout for all admin pages
export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Check if user is authenticated and is an admin
    const session = await auth0.getSession();

    if (!session?.user || session?.user?.role !== "ADMIN") {
        console.log(session?.user?.role);
        // return notFound();
    }

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Admin sidebar */}
            <AdminSidebar />

            {/* Main content area */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <AdminHeader user={session.user} />

                {/* Page content */}
                <main className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
