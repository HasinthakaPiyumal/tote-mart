import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
    return (
        <section className="relative bg-secondary py-20 md:py-32">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Hero Content */}
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight text-balance">
                            Carry Your Style with <span className="text-primary">Tote-Mart</span>
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                            Discover our collection of premium, eco-friendly tote bags designed for the modern lifestyle. From
                            everyday essentials to statement pieces, find your perfect carry companion.
                        </p>
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
                            Shop Now
                        </Button>
                    </div>

                    {/* Hero Image */}
                    <div className="relative aspect-[4/3] rounded-lg shadow-lg overflow-hidden">
                        <Image
                            src="/collection-of-stylish-tote-bags-in-natural-setting.jpg"
                            alt="Collection of stylish tote bags"
                            width={600}
                            height={450}
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
