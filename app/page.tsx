import { Heart, HeartHandshake, ArrowRight, Phone } from 'lucide-react'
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
import Image from 'next/image'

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
      image: '/photos/community-based-supports-face.jpg',
      title: 'Community Based Supports',
      description: 'Community outings, social skills, safety training, transportation support, and independence building.',
      benefits: ['Community outings', 'Social skills', 'Transportation support'],
      href: '/services#community-based-supports',
      featured: true,
    },
    {
      image: '/photos/individual-supports.jpg',
      title: 'Individual Supports',
      description: 'Personal care, home skills, healthy routines, cooking & nutrition, and medication reminders.',
      benefits: ['Personal care', 'Home skills', 'Healthy routines'],
      href: '/services#individual-supports',
    },
    {
      image: '/photos/respite-care.jpg',
      title: 'Respite Care',
      description: 'Relief for caregivers with safe supervision and fun, structured activities.',
      benefits: ['Caregiver relief', 'Safe supervision', 'Structured activities'],
      href: '/services#respite',
    },
    {
      image: '/photos/career-planning.jpg',
      title: 'Career Planning',
      description: 'Discover strengths, job readiness training, resume & interview preparation.',
      benefits: ['Strengths discovery', 'Job readiness', 'Interview prep'],
      href: '/services#supported-employment-individual',
    },
    {
      image: '/photos/prevocational-skills.jpg',
      title: 'Prevocational Skills',
      description: 'Workplace habits, time & task management, and professional communication.',
      benefits: ['Workplace habits', 'Task management', 'Communication'],
      href: '/services#supported-employment-group',
    },
    {
      image: '/photos/transportation.jpg',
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
      <section className="relative overflow-hidden bg-linear-to-b from-sand/60 via-background to-background">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] bg-accent/15 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-24 w-[30rem] h-[30rem] bg-muted rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-accent/15 text-[#a4482c]">
              <Heart className="w-4 h-4 fill-current" aria-hidden />
              <span className="font-body text-sm font-semibold">Where Support Meets Compassion</span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-[1.05] text-balance">
              Support that feels like <span className="text-primary italic">family</span>
            </h1>
            <p className="text-lg sm:text-xl text-foreground/75 font-body mb-8 max-w-xl leading-relaxed">
              We help individuals with developmental disabilities grow, connect, and thrive, with patient, joyful support built around who they are. Serving Somerset, Union, Essex &amp; Middlesex Counties in New Jersey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/request-care"
                className="px-8 py-4 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300 font-body font-semibold shadow-lg shadow-primary/20 hover:shadow-xl text-center"
              >
                Start the Conversation
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 bg-white border-2 border-primary/20 text-secondary hover:border-primary rounded-full transition-all duration-300 font-body font-semibold text-center"
              >
                Meet Our Team
              </Link>
            </div>

            <div className="flex items-center gap-3 text-foreground/70">
              <p className="font-body text-sm">Prefer to talk? We&apos;re here:</p>
              <CallButton variant="inline" showLabel={false} />
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-muted rounded-[2.5rem] rotate-2" aria-hidden></div>
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image
                src="/photos/hero-family.jpg"
                alt="A young woman with Down syndrome sharing a happy moment with her mother"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 sm:-left-6 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3 max-w-[16rem]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/20 text-[#a4482c]" aria-hidden><HeartHandshake className="w-5 h-5" /></span>
              <p className="font-body text-sm text-foreground/80 leading-snug">
                <span className="block font-semibold text-foreground">Dignity &amp; respect</span>
                in every visit, every day
              </p>
            </div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-3 gap-4 sm:gap-8 rounded-3xl bg-white/70 border border-border px-6 py-6 text-center">
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">100%</p>
              <p className="text-foreground/60 font-body text-xs sm:text-sm">Committed to Dignity</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">24/7</p>
              <p className="text-foreground/60 font-body text-xs sm:text-sm">Here When You Need Us</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">4</p>
              <p className="text-foreground/60 font-body text-xs sm:text-sm">NJ Counties Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Services Showcase */}
      <section className="relative py-20 sm:py-28 bg-sand/50">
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
                image={service.image}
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
              className="inline-flex items-center px-8 py-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full transition-all duration-300 font-body font-medium"
            >
              View All Services
              <ArrowRight className="ml-2 w-4 h-4" aria-hidden />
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
              Every family has a story, and we are proud to be part of theirs.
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

            <div className="text-center mt-12">
              <Link
                href="/testimonials"
                className="inline-flex items-center px-8 py-3 bg-white border-2 border-primary/20 text-secondary hover:border-primary rounded-full transition-all duration-300 font-body font-medium"
              >
                Read Family Stories
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden />
              </Link>
            </div>
        </div>
      </section>

      {/* Soft wave into CTA */}
      <div aria-hidden className="-mb-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block w-full h-12 sm:h-20 text-muted">
          <path fill="currentColor" d="M0,40 C240,80 480,0 720,30 C960,60 1200,10 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
            We'd Love to Get to Know You
          </h2>
          <p className="subtitle-text text-lg mb-8 max-w-2xl mx-auto">
            Every person deserves to grow, connect, and thrive. Reach out for a friendly, no-pressure conversation about what support could look like for your loved one.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-care"
              className="px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl"
            >
              Request Support
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full transition-all duration-300 font-body font-medium"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-secondary/10">
            <p className="text-sm text-foreground/60 font-body">
              <Phone className="inline w-4 h-4 mr-1 -mt-0.5 text-primary" aria-hidden /> 516-707-0503 • Serving Somerset, Union, Essex & Middlesex Counties
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
