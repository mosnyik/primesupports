import { Check, Heart } from 'lucide-react'
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { TestimonialCard } from '@/components/testimonial-card'
import { servicesData } from '@/lib/services-data'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Client Testimonials | Prime Supports Success Stories',
  description: 'Read real stories from families who have trusted Prime Supports with their healthcare needs. See the difference premium care makes.',
  keywords: 'testimonials, client reviews, success stories, healthcare reviews, client feedback',
  openGraph: {
    title: 'Client Testimonials | Prime Supports',
    description: 'Real stories from families we serve.',
    url: 'https://primesupportsusa.com/testimonials',
    type: 'website',
  },
}

const testimonials = [
  {
    quote: 'Prime Supports transformed our family\'s life. When my mother needed care, we were overwhelmed. The caregivers are not just professional and skilled, but genuinely caring. They treat my mother with respect and dignity. We couldn\'t have asked for better. The peace of mind we have is priceless.',
    role: 'Family of elderly care client',
    location: 'Essex County',
  },
  {
    quote: 'The level of expertise and compassion shown by the Prime Supports team is exceptional. They treated my father like family from day one. His recovery was smooth, and we could see the dedication in every interaction. Highly recommend to anyone seeking quality care.',
    role: 'Son of rehabilitation client',
    location: 'Bergen County',
  },
  {
    quote: 'As a healthcare facility, we trust Prime Supports completely. Their team is reliable, professional, and truly patient-centered. They seamlessly integrate with our care protocols and always go the extra mile. Excellent partnership.',
    role: 'Healthcare facility partner',
    location: 'Hudson County',
  },
  {
    quote: 'My spouse had a major surgery, and Prime Supports provided exactly the support we needed during recovery. The night care services gave us peace of mind. The professionalism combined with genuine concern made all the difference.',
    role: 'Spouse of post-operative care client',
    location: 'Middlesex County',
  },
  {
    quote: 'Caring for my mother with dementia became manageable with Prime Supports. Their team understood the challenges and provided compassionate, knowledgeable care. The respite care allowed me to recharge while knowing mom was in excellent hands.',
    role: 'Daughter of cognitive care client',
    location: 'Morris County',
  },
  {
    quote: 'Prime Supports came through when we needed them most. An injury left my husband dependent, and their personal care services helped restore his dignity and independence. The team is truly special.',
    role: 'Wife of personal care client',
    location: 'Union County',
  },
  {
    quote: 'We\'ve worked with several home care agencies over the years, and Prime Supports stands out. The caregivers are well-trained, reliable, and compassionate. The coordination with our medical team is seamless.',
    role: 'Healthcare professional',
    location: 'Passaic County',
  },
  {
    quote: 'Outstanding service from start to finish. Prime Supports responded quickly to our request, provided multiple caregiver options, and maintained excellent communication throughout. This is what premium care looks like.',
    role: 'Family member',
    location: 'Monmouth County',
  },
  {
    quote: 'My elderly father was nervous about having a caregiver. Prime Supports matched him with someone wonderful who he\'s now genuinely fond of. The companionship has been as valuable as the physical care. Thank you.',
    role: 'Son of companion care client',
    location: 'Camden County',
  },
]

const stats = [
  { number: "98%", label: "Client Satisfaction" },
  { number: String(servicesData.length), label: "Core Services" },
  { number: "24/7", label: "Professional Support" },
  { number: "5.0", label: "Average Star Rating" },
];

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-b from-secondary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-primary mb-6">
              What Our Families Say
            </h1>
            <p className="subtitle-text text-xl">
              Real stories from families who trust Prime Supports with their loved ones. Read about the difference premium care makes in their lives.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-12 sm:py-16 bg-primary/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="font-serif text-4xl sm:text-5xl font-bold text-secondary mb-2">
                  {stat.number}
                </div>
                <p className="text-foreground/70 font-body text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard
                key={idx}
                quote={testimonial.quote}
                role={testimonial.role}
                location={testimonial.location}
              />
            ))}
          </div>

          {/* Call to Action */}
          <div className="rounded-3xl border-2 border-secondary bg-linear-to-r from-secondary/5 to-accent/5 p-12 text-center">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
              Experience the Prime Supports Difference
            </h2>
            <p className="subtitle-text text-xl mb-8 max-w-2xl mx-auto">
              Join hundreds of New Jersey families who have chosen premium healthcare support for their loved ones.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/request-care"
                className="px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl"
              >
                Request Care
              </Link>
              <Link
                href="/about"
                className="px-8 py-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full transition-all duration-300 font-body font-medium"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Testimonials Matter */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Why Families Trust Prime Supports
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary"><Check className="w-5 h-5" strokeWidth={3} aria-hidden /></div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-primary mb-2">
                      Professional Excellence
                    </h4>
                    <p className="text-foreground/70 font-body">
                      Thoroughly vetted, trained, and certified healthcare professionals dedicated to quality care.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary"><Check className="w-5 h-5" strokeWidth={3} aria-hidden /></div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-primary mb-2">
                      Genuine Compassion
                    </h4>
                    <p className="text-foreground/70 font-body">
                      Care delivered with empathy and understanding. We treat every client like family.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary"><Check className="w-5 h-5" strokeWidth={3} aria-hidden /></div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-primary mb-2">
                      Reliability You Can Count On
                    </h4>
                    <p className="text-foreground/70 font-body">
                      Consistent, dependable service. We show up, we care, and we follow through every single time.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary"><Check className="w-5 h-5" strokeWidth={3} aria-hidden /></div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-primary mb-2">
                      Personalized Attention
                    </h4>
                    <p className="text-foreground/70 font-body">
                      We take time to understand each client\'s unique needs and customize care accordingly.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary"><Check className="w-5 h-5" strokeWidth={3} aria-hidden /></div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-primary mb-2">
                      Complete Peace of Mind
                    </h4>
                    <p className="text-foreground/70 font-body">
                      24/7 availability, transparent communication, and dedicated support throughout the care journey.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-3xl premium-shadow overflow-hidden hidden lg:block">
              <div className="absolute inset-0 bg-linear-to-br from-secondary/20 to-accent/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white/70 text-[#a4482c] shadow-sm"><Heart className="w-14 h-14" strokeWidth={1.5} aria-hidden /></div>
                  <p className="font-serif text-primary/50 font-light text-lg">
                    Premium Care, Premium Results
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Share Your Story CTA */}
      <section className="relative py-16 sm:py-24 bg-linear-to-r from-secondary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
            Have a Story to Share?
          </h2>
          <p className="subtitle-text text-lg mb-8">
            We love hearing from our clients and their families. Your feedback helps us improve and shows others the quality of care we provide.
          </p>

          <Link
            href="mailto:contact@primesupportsusa.com"
            className="inline-block px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl"
          >
            Share Your Testimonial
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
