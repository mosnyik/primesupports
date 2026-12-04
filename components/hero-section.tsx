import { Heart } from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-secondary/5 via-transparent to-accent/5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="inline-block px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-light tracking-wide">
                Premium Healthcare Support
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-primary text-balance">
                Compassionate Care,
                <span className="block text-secondary/80">Delivered Statewide</span>
              </h1>
              <p className="subtitle-text text-lg max-w-lg">
                Prime Supports brings together expert healthcare professionals to deliver premium support services for families across the United States.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/request-care"
                className="px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl hover:scale-105 text-center"
              >
                Request Care Today
              </Link>
              <Link
                href="/services"
                className="px-8 py-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full transition-all duration-300 font-body font-medium text-center"
              >
                Explore Services
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-secondary/10">
              <div>
                <div className="font-serif text-3xl font-bold text-primary">50+</div>
                <p className="text-xs text-foreground/60 font-light">States Served</p>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-primary">10K+</div>
                <p className="text-xs text-foreground/60 font-light">Families Supported</p>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-primary">24/7</div>
                <p className="text-xs text-foreground/60 font-light">Available Always</p>
              </div>
            </div>
          </div>

          {/* Right: Visual Element */}
          <div className="hidden lg:block relative">
            <div className="relative h-96 rounded-3xl overflow-hidden premium-shadow">
              <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-secondary/10 to-accent/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="space-y-4">
                  <div className="h-32 w-32 rounded-full bg-secondary/10 backdrop-blur-sm flex items-center justify-center">
                    <Heart className="w-14 h-14 text-primary" strokeWidth={1.5} aria-hidden />
                  </div>
                  <p className="text-center text-primary font-serif text-lg font-medium">
                    Premium Care, Every Time
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
