import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { catalog, getProductBySlug } from "@/data/catalog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, ShieldCheck, Truck, RefreshCcw, Star } from "lucide-react"
import PurchaseForm from "@/components/purchase-form"

type Props = {
    params: { slug: string }
}

export async function generateStaticParams() {
    return catalog.map((p) => ({ slug: p.slug }))
}

export default async function ProductPage({ params }: Props) {
    const { slug } = params
    const product = getProductBySlug(slug)
    if (!product) return notFound()

    const price = (product.price / 100).toFixed(2)

    return (
        <div className="mx-auto px-4 py-6 md:container md:px-6 md:py-10">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="text-xs md:text-sm text-muted-foreground mb-6">
                <ol className="flex items-center gap-2">
                    <li>
                        <Link href="/" className="hover:text-foreground hover:underline">Home</Link>
                    </li>
                    <li className="opacity-60">/</li>
                    <li>
                        <Link href="/" className="hover:text-foreground hover:underline">Shop</Link>
                    </li>
                    <li className="opacity-60">/</li>
                    <li className="text-foreground font-medium truncate max-w-[20ch] md:max-w-[60ch]" aria-current="page">
                        {product.name}
                    </li>
                </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Image area */}
                <div className="space-y-6 mx-auto lg:mx-0">
                    {/* Main product image */}
                    <div className="relative aspect-[4/5] w-full max-w-[350px] mx-auto rounded-lg overflow-hidden border shadow-sm bg-white">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 768px) 85vw, 350px"
                        />
                    </div>

                    {/* Thumbnail gallery - simulated with same image */}
                    <div className="flex justify-center gap-2 px-2">
                        {[1, 2, 3].map((i) => (
                            <button
                                key={i}
                                className={`relative w-16 h-16 rounded-md overflow-hidden border ${i === 1 ? 'ring-2 ring-primary' : ''}`}
                                aria-label={`View product image ${i}`}
                            >
                                <Image
                                    src={product.image}
                                    alt={`${product.name} view ${i}`}
                                    fill
                                    className="object-cover"
                                />
                            </button>
                        ))}
                    </div>

                    {/* Assurances - refined with slightly better spacing */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-b py-4 px-2">
                        <div className="flex items-center gap-2.5 text-xs md:text-sm text-foreground/80">
                            <Truck className="size-4 text-primary" />
                            <span>Free shipping</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs md:text-sm text-foreground/80">
                            <RefreshCcw className="size-4 text-primary" />
                            <span>30-day returns</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs md:text-sm text-foreground/80">
                            <ShieldCheck className="size-4 text-primary" />
                            <span>Secure checkout</span>
                        </div>
                    </div>
                </div>

                {/* Details + purchase */}
                <div>
                    <div className="space-y-7 mb-8 md:mb-10">
                        {/* Product title area */}
                        <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                                {product.tag && (
                                    <Badge variant="default" className="px-2.5 py-0.5 font-medium">
                                        {product.tag}
                                    </Badge>
                                )}
                                <div className="flex items-center gap-0.5 text-amber-500">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} className="size-3.5 fill-amber-400/90 stroke-amber-500" />
                                    ))}
                                    <span className="ml-1.5 text-xs text-muted-foreground">(2 reviews)</span>
                                </div>
                            </div>

                            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-balance">{product.name}</h1>

                            <div className="flex items-baseline gap-3">
                                <p className="text-2xl font-semibold text-primary">${price}</p>
                                {/* Uncomment for sale price */}
                                {/* <span className="text-sm line-through text-muted-foreground">$79.99</span>
                                <Badge variant="primary" className="px-2.5 py-0.5 text-[11px]">SAVE 20%</Badge> */}
                            </div>
                        </div>

                        {/* Description */}
                        {product.description && (
                            <div className="space-y-2">
                                <h2 className="text-sm font-medium">Description</h2>
                                <p className="text-sm leading-6 text-muted-foreground max-w-prose">
                                    {product.description}
                                </p>
                            </div>
                        )}

                        {/* Features with improved styling */}
                        {product.features?.length ? (
                            <div className="space-y-3">
                                <h2 className="text-sm font-medium">Features</h2>
                                <ul className="grid grid-cols-1 gap-2.5 text-sm">
                                    {product.features.map((f) => (
                                        <li key={f} className="flex items-start gap-2.5">
                                            <Check className="size-4 mt-0.5 text-primary shrink-0" />
                                            <span className="text-muted-foreground">{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : null}

                        {/* Stock status */}
                        <div className="border-t pt-4">
                            <div className="flex items-center gap-2 text-sm">
                                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                <span className="font-medium">In Stock</span>
                                <span className="text-muted-foreground">- Ready to ship</span>
                            </div>
                        </div>
                    </div>

                    {/* Purchase card with subtle shadow and improved padding */}
                    <Card className="shadow-sm border border-border/80 overflow-hidden">
                        <CardContent className="p-5">
                            <div className="space-y-5">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="font-medium">Total Price</span>
                                    <span className="text-lg font-semibold">${price}</span>
                                </div>

                                <PurchaseForm slug={product.slug} name={product.name} price={product.price} />

                                <div className="pt-1 flex justify-center">
                                    <p className="text-xs text-center text-muted-foreground max-w-[220px]">
                                        Shipping calculated at checkout. Secure payment processing.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Related products with refined styling */}
            <div className="mt-16 pt-10 border-t">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-base md:text-lg font-medium">You may also like</h2>
                    <Button asChild variant="ghost" size="sm" className="text-xs">
                        <Link href="/">View all products</Link>
                    </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {catalog
                        .filter((p) => p.slug !== product.slug)
                        .slice(0, 4)
                        .map((p) => (
                            <Card key={p.slug} className="group overflow-hidden border-border/70 shadow-sm">
                                <Link href={`/product/${p.slug}`} className="block">
                                    <div className="relative aspect-[4/5]">
                                        <Image
                                            src={p.image}
                                            alt={p.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 768px) 40vw, 20vw"
                                        />
                                        {p.tag && (
                                            <div className="absolute top-2 left-2">
                                                <Badge variant="default" className="text-[10px]">{p.tag}</Badge>
                                            </div>
                                        )}
                                    </div>
                                    <CardContent className="p-3">
                                        <div className="space-y-1">
                                            <h3 className="text-xs md:text-sm font-medium line-clamp-2">{p.name}</h3>
                                            <p className="text-xs md:text-sm font-medium text-primary">${(p.price / 100).toFixed(2)}</p>
                                        </div>
                                    </CardContent>
                                </Link>
                            </Card>
                        ))}
                </div>
            </div>
        </div>
    )
}
