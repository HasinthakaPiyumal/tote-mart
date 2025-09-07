import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"

const products = [
    {
        id: 1,
        name: "Classic Canvas Tote",
        price: "$29.99",
        image: "/classic-canvas-tote-bag-beige-color.jpg",
    },
    {
        id: 2,
        name: "Eco-Friendly Jute Bag",
        price: "$24.99",
        image: "/eco-friendly-jute-tote-bag-natural-fiber.jpg",
    },
    {
        id: 3,
        name: "Premium Leather Tote",
        price: "$89.99",
        image: "/premium-leather-tote-bag-brown-elegant.jpg",
    },
    {
        id: 4,
        name: "Minimalist Cotton Bag",
        price: "$19.99",
        image: "/minimalist-white-cotton-tote-bag-simple.jpg",
    },
    {
        id: 5,
        name: "Vintage Style Tote",
        price: "$34.99",
        image: "/vintage-style-tote-bag-retro-design.jpg",
    },
    {
        id: 6,
        name: "Large Shopping Tote",
        price: "$39.99",
        image: "/large-shopping-tote-bag-spacious-green.jpg",
    },
]

export function FeaturedProducts() {
    return (
        <section className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Featured Products</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                        Explore our handpicked selection of premium tote bags, crafted with care and designed for everyday elegance.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {products.map((product) => (
                        <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
                            <CardContent className="p-0">
                                <Link href={`/product/${product.image.replace("/", "").replace(".jpg", "")}`} className="block">
                                    <div className="aspect-[4/3] overflow-hidden rounded-t-lg relative">
                                        <Image
                                            src={product.image || "/placeholder.svg"}
                                            alt={product.name}
                                            width={300}
                                            height={300}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                </Link>
                                <div className="p-4 space-y-3">
                                    <h3 className="text-base font-semibold text-card-foreground">{product.name}</h3>
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-primary">{product.price}</span>
                                        <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                            <Link href={`/product/${product.image.replace("/", "").replace(".jpg", "")}`}>View</Link>
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
