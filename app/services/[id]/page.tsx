import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ServiceDropdown } from '@/components/service-dropdown'
import { servicesData } from '@/lib/services-data'
import Link from 'next/link'

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    id: service.id,
  }))
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
 const serviceId = await params;
  const service = servicesData.find(s => s.id === serviceId.id)
  
  if (!service) {
    return {
      title: 'Service Not Found | Prime Supports',
      description: 'The service you are looking for was not found.',
    }
  }

  return {
    title: `${service.title} | Prime Supports`,
    description: service.fullDescription,
    keywords: `${service.title}, support services, developmental disability support`,
    openGraph: {
      title: `${service.title} | Prime Supports`,
      description: service.fullDescription,
      url: `https://primesupportsusa.com/services/${service.id}`,
      type: 'website',
    },
  }
}

export default async function ServiceDetail({ params }: { params: { id: string } }) {
  let currentService = await params;
  const service = servicesData.find(s => s.id === currentService.id)

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="font-serif text-4xl font-bold text-primary mb-4">Service Not Found</h1>
          <p className="text-foreground/70 mb-8">The service you are looking for does not exist.</p>
          <Link href="/services" className="text-secondary hover:text-primary font-semibold">
            <ArrowLeft className="w-4 h-4" aria-hidden /> Back to Services
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const currentIndex = servicesData.findIndex(s => s.id === service.id)
  const prevService = currentIndex > 0 ? servicesData[currentIndex - 1] : null
  const nextService = currentIndex < servicesData.length - 1 ? servicesData[currentIndex + 1] : null

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb & Navigation */}
      <section className="relative py-6 bg-linear-to-b from-secondary/5 to-transparent border-b border-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <nav className="text-sm">
              <Link href="/services" className="text-secondary hover:text-primary transition-colors">
                Services
              </Link>
              <span className="text-foreground/50 mx-2">/</span>
              <span className="text-foreground/70">{service.title}</span>
            </nav>
          </div>
          <ServiceDropdown 
            services={servicesData.map(s => ({ id: s.id, title: s.title }))}
            currentServiceId={service.id}
          />
        </div>
      </section>

      {/* Service Hero */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-5xl sm:text-6xl font-bold text-primary mb-6">
                {service.title}
              </h1>
              <p className="subtitle-text text-xl mb-8">
                {service.fullDescription}
              </p>
              <Link
                href="/request-care"
                className="inline-block px-8 py-4 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-semibold"
              >
                Request This Service
              </Link>
            </div>

            <div className="relative h-96 rounded-3xl premium-shadow overflow-hidden">
              {service.image && (
                <>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover object-[50%_25%]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent"></div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="relative py-20 sm:py-28 bg-linear-to-b from-primary/2 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-primary mb-12 text-center">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300">
                <div className="shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-secondary" strokeWidth={3} aria-hidden />
                  </div>
                </div>
                <p className="text-foreground/80 font-body">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Benefits Section */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Who Benefits From This Service?
              </h2>
              <p className="text-foreground/70 font-body text-lg mb-6 leading-relaxed">
                {service.fullDescription}
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span className="text-foreground/70 font-body">Individuals with developmental disabilities</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span className="text-foreground/70 font-body">Family members seeking support</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span className="text-foreground/70 font-body">Service coordinators and providers</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span className="text-foreground/70 font-body">Community organizations</span>
                </li>
              </ul>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="p-6 rounded-xl bg-secondary/5 border border-secondary/10">
                <div className="text-2xl sm:text-4xl font-bold text-secondary mb-2">Tailored</div>
                <p className="text-foreground/70 font-body text-sm">Customized to individual needs</p>
              </div>
              <div className="p-6 rounded-xl bg-secondary/5 border border-secondary/10">
                <div className="text-2xl sm:text-4xl font-bold text-secondary mb-2">Professional</div>
                <p className="text-foreground/70 font-body text-sm">Delivered by trained experts</p>
              </div>
              <div className="p-6 rounded-xl bg-secondary/5 border border-secondary/10">
                <div className="text-2xl sm:text-4xl font-bold text-secondary mb-2">Compassionate</div>
                <p className="text-foreground/70 font-body text-sm">Delivered with care and respect</p>
              </div>
              <div className="p-6 rounded-xl bg-secondary/5 border border-secondary/10">
                <div className="text-2xl sm:text-4xl font-bold text-secondary mb-2">Effective</div>
                <p className="text-foreground/70 font-body text-sm">Measurable positive outcomes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-20 sm:py-28 bg-linear-to-b from-primary/2 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-primary mb-12 text-center">
            How We Work Together
          </h2>

          <div className="space-y-8">
            {[
              { step: 1, title: 'Initial Assessment', description: 'We begin with a comprehensive assessment to understand individual needs, goals, and preferences.' },
              { step: 2, title: 'Personalized Planning', description: 'Our team develops a customized support plan tailored to specific goals and circumstances.' },
              { step: 3, title: 'Expert Implementation', description: 'Trained professionals deliver services with professionalism, compassion, and attention to detail.' },
              { step: 4, title: 'Ongoing Monitoring', description: 'We continuously monitor progress, adjust approaches as needed, and maintain open communication.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  {item.step < 4 && <div className="w-1 h-12 bg-secondary/20"></div>}
                </div>
                <div className="pb-8">
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-foreground/70 font-body">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold text-primary mb-6">
            Ready to Get Started?
          </h2>
          <p className="subtitle-text text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to learn more about {service.title} and how we can support you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-care"
              className="px-8 py-4 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-semibold text-center"
            >
              Request Support
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full transition-all duration-300 font-body font-semibold text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Navigation to Other Services */}
      {(prevService || nextService) && (
        <section className="relative py-20 border-t border-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {prevService && (
                <Link
                  href={`/services/${prevService.id}`}
                  className="group p-8 rounded-2xl border border-border hover:border-secondary/30 hover:shadow-lg transition-all duration-300 bg-card"
                >
                  <span className="inline-flex items-center gap-1 text-secondary font-body text-sm"><ArrowLeft className="w-4 h-4" aria-hidden /> Previous Service</span>
                  <h3 className="font-serif text-2xl font-bold text-primary group-hover:text-secondary transition-colors mt-2">
                    {prevService.title}
                  </h3>
                </Link>
              )}
              {nextService && (
                <Link
                  href={`/services/${nextService.id}`}
                  className="group p-8 rounded-2xl border border-border hover:border-secondary/30 hover:shadow-lg transition-all duration-300 bg-card shadow-sm md:ml-auto"
                >
                  <span className="inline-flex items-center gap-1 text-secondary font-body text-sm">Next Service <ArrowRight className="w-4 h-4" aria-hidden /></span>
                  <h3 className="font-serif text-2xl font-bold text-primary group-hover:text-secondary transition-colors mt-2">
                    {nextService.title}
                  </h3>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}
