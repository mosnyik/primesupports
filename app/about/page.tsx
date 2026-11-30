import { HeartHandshake, Sparkles } from 'lucide-react'
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Prime Supports & Care | Our Mission & Values',
  description: 'Learn how Prime Supports & Care LLC empowers individuals with developmental disabilities through compassionate support services. Our promise: respect, reliability, real support.',
  keywords: 'about Prime Supports, mission, values, developmental disability support, community support services',
  openGraph: {
    title: 'About Prime Supports & Care',
    description: 'Empowering individuals with developmental disabilities through compassionate, professional support.',
    url: 'https://primesupportsusa.com/about',
    type: 'website',
  },
}

export default function About() {
  const values = [
    {
      title: 'Respect',
      description: 'We treat every individual with dignity and honor. Everyone deserves to be seen, heard, and valued for who they are.',
    },
    {
      title: 'Reliability',
      description: 'You can depend on us. We show up when we say we will, we communicate clearly, and you can trust us with what matters most.',
    },
    {
      title: 'Real Support',
      description: 'We provide genuine, meaningful support that makes a tangible difference. No scripts, no shortcuts—just real care from real people.',
    },
    {
      title: 'Quick Response',
      description: 'We understand urgency. When you need us, we respond quickly. Your situation matters, and your time is valuable.',
    },
    {
      title: 'Clear Communication',
      description: 'We explain everything clearly and honestly. You always know what to expect and how we can help you.',
    },
    {
      title: 'Positivity & Professionalism',
      description: 'We bring genuine enthusiasm and professionalism to everything we do. Support should be joyful, not burdensome.',
    },
  ]

  const milestones = [
    { year: 'Founded', event: 'Prime Supports & Care LLC Established' },
    { year: 'Today', event: 'Serving Somerset, Union, Essex & Middlesex Counties, NJ' },
    { year: 'Mission', event: 'Empowering individuals with developmental disabilities' },
    { year: 'Promise', event: 'Respect. Reliability. Real support.' },
    { year: 'Commitment', event: 'Building independence and community inclusion' },
    { year: 'Vision', event: 'Where support meets compassion' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-b from-secondary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-primary mb-6">
              About Prime Supports & Care
            </h1>
            <p className="subtitle-text text-xl">
              Founded on the belief that every individual deserves the chance to
              grow, connect, and thrive. We provide joyful, empowering, and
              meaningful support services.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Our Story
              </h2>
              <p className="subtitle-text text-lg leading-relaxed mb-4">
                Prime Supports & Care LLC is built on the belief that every
                individual deserves the chance to grow, connect, and thrive. We
                support individuals with developmental disabilities through
                joyful, empowering, and meaningful services.
              </p>
              <p className="text-foreground/70 font-body text-lg leading-relaxed mb-4">
                <strong className="text-primary">
                  Our Promise: Respect. Reliability. Real support.
                </strong>
              </p>
              <p className="text-foreground/70 font-body text-lg leading-relaxed">
                We respond quickly, treat everyone with dignity, communicate
                clearly, support Service Coordinators with accurate
                documentation, and bring positivity and professionalism to
                everything we do.
              </p>
            </div>

            <div className="relative h-80 rounded-3xl premium-shadow overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-secondary/20 to-accent/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/70 text-primary shadow-sm"><HeartHandshake className="w-12 h-12" strokeWidth={1.5} aria-hidden /></div>
                  <p className="font-serif text-primary font-semibold">
                    Care Built on Trust
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 rounded-3xl premium-shadow overflow-hidden order-2 lg:order-1">
              <div className="absolute inset-0 bg-linear-to-br from-accent/20 to-secondary/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/70 text-[#a4482c] shadow-sm"><Sparkles className="w-12 h-12" strokeWidth={1.5} aria-hidden /></div>
                  <p className="font-serif text-primary font-semibold">
                    Excellence in Every Interaction
                  </p>
                </div>
              </div>
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Our Promise
              </h2>
              <p className="subtitle-text text-lg leading-relaxed mb-4">
                <strong>Respect. Reliability. Real Support.</strong>
              </p>
              <p className="text-foreground/70 font-body text-lg leading-relaxed">
                We commit to treating every individual with dignity. We're
                reliable—you can depend on us when you need us. And we provide
                real, meaningful support that makes a tangible difference in the
                lives of the individuals and families we serve. This is more
                than a business; it's our mission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Our Core Values
            </h2>
            <p className="subtitle-text text-lg">
              These principles guide every decision we make and every service we
              provide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-card shadow-sm p-8 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="font-serif text-2xl font-semibold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-foreground/70 font-body leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Our Journey
            </h2>
            <p className="subtitle-text text-lg">
              A timeline of milestones that shaped Prime Supports into the
              trusted leader it is today.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="shrink-0">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 border-2 border-secondary">
                      <span className="font-serif font-bold text-secondary text-sm">
                        {milestone.year}
                      </span>
                    </div>
                  </div>
                  <div className="grow pt-2">
                    <p className="font-serif text-lg font-semibold text-primary">
                      {milestone.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-r from-secondary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
            Join the Prime Supports Family
          </h2>
          <p className="subtitle-text text-lg mb-8 max-w-2xl mx-auto">
            Experience the difference that compassionate, premium healthcare
            support can make for your family.
          </p>

          <Link
            href="/request-care"
            className="inline-block px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl"
          >
            Request Care Today
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
