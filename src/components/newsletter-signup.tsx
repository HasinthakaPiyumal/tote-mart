import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSignup() {
    return (
        <section className="py-16 md:py-24 bg-muted">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Stay Updated!</h2>
                    <p className="text-lg text-muted-foreground text-pretty">
                        Subscribe to our newsletter and be the first to know about new arrivals, exclusive offers, and sustainable
                        fashion tips.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <Input type="email" placeholder="Enter your email address" className="flex-1 bg-background border-border" />
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">Subscribe</Button>
                    </div>

                    <p className="text-sm text-muted-foreground">We respect your privacy. Unsubscribe at any time.</p>
                </div>
            </div>
        </section>
    )
}
