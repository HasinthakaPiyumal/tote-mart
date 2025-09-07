"use client"

import { ShoppingCart, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { useUser } from "@auth0/nextjs-auth0"
export function Header() {
    const { user, isLoading } = useUser();
    return (
        <header className="bg-background border-b border-border sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center space-x-2">
                        <Link href="/">
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                    <span className="text-primary-foreground font-bold text-sm">T</span>
                                </div>
                                <h1 className="text-2xl font-bold text-foreground">Tote-Mart</h1>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
                            Home
                        </Link>
                        <Link href="#" className="text-foreground hover:text-primary transition-colors font-medium">
                            Shop
                        </Link>
                        <Link href="#" className="text-foreground hover:text-primary transition-colors font-medium">
                            About
                        </Link>
                        <Link href="#" className="text-foreground hover:text-primary transition-colors font-medium">
                            Contact
                        </Link>
                    </nav>

                    {/* Auth, Cart and Mobile Menu */}
                    <div className="flex items-center space-x-4">
                        {!user && !isLoading && (
                            // Use anchor to ensure full navigation for auth routes
                            <a href="/auth/login" className="text-sm font-medium hover:underline">Login</a>
                        )}
                        {user && (
                            <div className="flex items-center gap-3">
                                <Image
                                    src={(user.picture as string) || "/placeholder-user.jpg"}
                                    alt={(user.name as string) || "Profile"}
                                    width={32}
                                    height={32}
                                    className="rounded-full"
                                />
                                <span className="text-sm text-foreground">{user.name}</span>
                                <a href="/auth/logout" className="text-sm text-muted-foreground hover:underline">Logout</a>
                            </div>
                        )}
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingCart className="h-5 w-5" />
                            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                0
                            </span>
                        </Button>
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    )
}
