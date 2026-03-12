import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { FeaturesSection } from '@/components/features-section'
import { ServiceCard } from '@/components/service-card'
import { TestimonialCard } from '@/components/testimonial-card'
import { CallButton } from '@/components/call-button'
import { Footer } from '@/components/footer'
import { servicesData } from '@/lib/services-data'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Prime Supports & Care | Where Support Meets Compassion',
  description: 'Prime Supports & Care LLC provides compassionate, professional support services for individuals with developmental disabilities. Our mission: helping every individual grow, connect, and thrive.',
  keywords: 'developmental disability support, community based support, individual support, respite care, career planning, prevocational skills, NJ support services',
  openGraph: {
    title: 'Prime Supports & Care | Where Support Meets Compassion',
    description: 'Compassionate support services helping individuals with developmental disabilities grow, connect, and thrive.',
    url: 'https://primesupportsusa.com',
    type: 'website',
  },
}

export default function Home() {
  const services = [
    {
      image: '/community-support.jpg',
      title: 'Community Based Supports',
      description: 'Community outings, social skills, safety training, transportation support, and independence building.',
      benefits: ['Community outings', 'Social skills', 'Transportation support'],
      href: '/services#community-based-supports',
      featured: true,
    },
    {
      image: '/individual-support.jpg',
      title: 'Individual Supports',
      description: 'Personal care, home skills, healthy routines, cooking & nutrition, and medication reminders.',
      benefits: ['Personal care', 'Home skills', 'Healthy routines'],
      href: '/services#individual-supports',
    },
    {
      image: '/respite-care.jpg',
      title: 'Respite Care',
      description: 'Relief for caregivers with safe supervision and fun, structured activities.',
      benefits: ['Caregiver relief', 'Safe supervision', 'Structured activities'],
      href: '/services#respite',
    },
    {
      image: '/employment-support.jpg',
      title: 'Career Planning',
      description: 'Discover strengths, job readiness training, resume & interview preparation.',
      benefits: ['Strengths discovery', 'Job readiness', 'Interview prep'],
      href: '/services#supported-employment-individual',
    },
    {
      image: '/employment-support.jpg',
      title: 'Prevocational Skills',
      description: 'Workplace habits, time & task management, and professional communication.',
      benefits: ['Workplace habits', 'Task management', 'Communication'],
      href: '/services#supported-employment-group',
    },
    {
      image: '/transportation.jpg',
      title: 'Transportation Services',
      description: 'Reliable transportation for activities, appointments, and employment.',
      benefits: ['Flexible scheduling', 'Community access', 'Appointment support'],
      href: '/services#transportation',
    },
  ]

  const testimonials = [
    {
      quote: 'Prime Supports responded quickly and treated my son with such dignity and respect. The team truly brings positivity to everything they do. It\'s made all the difference for our family.',
      author: 'Maria Rodriguez',
      role: 'Parent of supported individual',
    },
    {
      quote: 'We appreciate how clearly they communicate and the accurate documentation they provide. They support SCAs like me and make the process so much easier.',
      author: 'Jennifer Thompson',
      role: 'SCA (Service Coordinator)',
    },
    {
      quote: 'The professionalism combined with genuine compassion is exactly what we need. Prime Supports understands that support should be joyful, not burdensome.',
      author: 'David Park',
      role: 'Parent of service recipient',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
              <span className="text-secondary font-body text-sm font-semibold">Where Support Meets Compassion</span>
            </div>
            <h1 className="font-serif text-6xl sm:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
              Empowering Growth, Building Community
            </h1>
            <p className="text-xl text-foreground/70 font-body mb-8 max-w-2xl leading-relaxed">
              Prime Supports & Care LLC helps individuals with developmental disabilities grow, connect, and thrive through joyful, empowering, and meaningful services. Serving Somerset, Union, Essex & Middlesex Counties in New Jersey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/request-care"
                className="px-8 py-4 bg-secondary text-white rounded-lg hover:bg-primary transition-all duration-300 font-body font-semibold shadow-lg hover:shadow-xl text-center"
              >
                Request Support
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-lg transition-all duration-300 font-body font-semibold text-center"
              >
                Learn Our Story
              </Link>
            </div>

            <div className="text-center pt-4 pb-4 text-foreground/70">
              <p className="font-body text-sm mb-4">Or reach us directly:</p>
              <CallButton  variant="inline" showLabel={false} />
            </div>

            <div className="grid sm:grid-cols-3 gap-8 pt-8 border-t border-secondary/10">
              <div>
                <p className="font-serif text-3xl font-bold text-secondary mb-2">100%</p>
                <p className="text-foreground/60 font-body text-sm">Committed to Dignity & Respect</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-secondary mb-2">24/7</p>
                <p className="text-foreground/60 font-body text-sm">Available When You Need Us</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-secondary mb-2">Real</p>
                <p className="text-foreground/60 font-body text-sm">Genuine Care & Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Services Showcase */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Our Support Services
            </h2>
            <p className="subtitle-text text-lg">
              Comprehensive, personalized services designed to help individuals grow, connect, and build meaningful independence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <ServiceCard
                key={idx}
                title={service.title}
                description={service.description}
                benefits={service.benefits}
                href={service.href}
                featured={service.featured}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-lg transition-all duration-300 font-body font-medium"
            >
              View All Services
              <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              What Our Families Say
            </h2>
            <p className="subtitle-text text-lg">
              Real testimonials from families who trust Prime Supports with their loved ones.
            </p>
          </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <p className="text-4xl font-bold text-secondary">All</p>
                <p className="text-foreground/60 font-body">Counties</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold text-secondary">{servicesData.length}</p>
                <p className="text-foreground/60 font-body">Support Services</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold text-secondary">100%</p>
                <p className="text-foreground/60 font-body">Dedicated Care</p>
              </div>
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-r from-secondary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
            Let's Build Independence Together
          </h2>
          <p className="subtitle-text text-lg mb-8 max-w-2xl mx-auto">
            Every individual deserves the chance to grow, connect, and thrive. Our team is here to support your unique journey with respect, reliability, and genuine care.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-care"
              className="px-8 py-3 bg-secondary text-white rounded-lg hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl"
            >
              Request Support
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-lg transition-all duration-300 font-body font-medium"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-secondary/10">
            <p className="text-sm text-foreground/60 font-body">
              📞 516-707-0503 • Serving Somerset, Union, Essex & Middlesex Counties
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
