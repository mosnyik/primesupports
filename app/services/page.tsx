import { Zap, HeartHandshake, Clock, Gem } from 'lucide-react'
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ServiceCard } from '@/components/service-card'
import { ServiceDropdown } from '@/components/service-dropdown'
import { servicesData } from '@/lib/services-data'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services | Prime Supports - Statewide Healthcare & Support Services',
  description: 'Discover Prime Supports comprehensive services: Assistive Technology, Community Based Supports, Therapy Services, Supported Employment, Transportation, and more.',
  keywords: 'community based supports, occupational therapy, physical therapy, supported employment, assistive technology, respite care, transportation services, healthcare support',
  openGraph: {
    title: 'Services | Prime Supports',
    description: 'Comprehensive community-based and healthcare support services.',
    url: 'https://primesupportsusa.com/services',
    type: 'website',
  },
}



export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-b from-secondary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-primary mb-6">
              Our Services
            </h1>
            <p className="subtitle-text text-xl">
              We offer {servicesData.length} comprehensive support services designed to help
              individuals with developmental disabilities achieve independence,
              build community connections, and reach their goals.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <ServiceCard
                key={service.id}
                image={service.image}
                title={service.title}
                description={service.description}
                benefits={service.benefits.slice(0, 3)}
                href={`/services/${service.id}`}
                featured={service.id === "community-based-supports"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Service Selection */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-primary mb-4">
              Explore Individual Services
            </h2>
            <p className="subtitle-text text-lg">
              Select a service below to learn more about what we offer.
            </p>
          </div>

          <ServiceDropdown
            services={servicesData.map((s) => ({ id: s.id, title: s.title }))}
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Why Choose Prime Supports?
            </h2>
            <p className="subtitle-text text-lg">
              Respect, Reliability, and Real Support in everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-primary"><Zap className="w-6 h-6" aria-hidden /></div>
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                Quick Response
              </h3>
              <p className="text-foreground/70 font-body">
                We respond quickly to requests and prioritize your needs. Our
                team is accessible and ready to help.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-[#a4482c]"><HeartHandshake className="w-6 h-6" aria-hidden /></div>
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                Dignity & Respect
              </h3>
              <p className="text-foreground/70 font-body">
                We treat every individual with dignity and respect. Your loved
                one's well-being is our priority.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-primary"><Clock className="w-6 h-6" aria-hidden /></div>
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                24/7 Availability
              </h3>
              <p className="text-foreground/70 font-body">
                Round-the-clock support means help is always available when you
                need it.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-[#a4482c]"><Gem className="w-6 h-6" aria-hidden /></div>
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                Premium Quality
              </h3>
              <p className="text-foreground/70 font-body">
                We never compromise on quality. Excellence is our standard in
                every interaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-r from-secondary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
            Ready to Get Started?
          </h2>
          <p className="subtitle-text text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss which services are right for your family. Contact us
            today for a free consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-care"
              className="px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl"
            >
              Request Care
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full transition-all duration-300 font-body font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
