import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Footer } from "@/components/footer"
import React from "react"

export default function HomePage() {
  return (
    <React.Fragment>
      <HeroSection />
      <FeaturedProducts />
      <NewsletterSignup />
    </React.Fragment>
  )
}
