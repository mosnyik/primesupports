import { ReactNode } from 'react'
import { Heart, Clock, Users, Shield, Award, Smartphone } from 'lucide-react'

interface Feature {
  icon: ReactNode
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Compassionate Care",
    description: "Trained professionals delivering care with empathy and dedication to each family's unique needs."
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "24/7 Availability",
    description: "Round-the-clock support and services ensuring help is always just a call away."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Expert Team",
    description: "Vetted healthcare professionals with extensive experience and certifications."
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Safety & Security",
    description: "Rigorous background checks and privacy protection for complete peace of mind."
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Quality Assured",
    description: "Industry-leading standards and continuous training for excellence."
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Easy Booking",
    description: "Simple online platform to request services and manage appointments."
  },
]

export function FeaturesSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
            Why Choose Prime Supports
          </h2>
          <p className="subtitle-text text-lg">
            We combine professional excellence with genuine compassion to
            deliver healthcare support that makes a real difference.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group relative">
              <div className="rounded-xl border border-secondary/10 bg-secondary/15 p-8 transition-all duration-300 hover:border-secondary/30 hover:shadow-lg">
                {/* Icon */}
                <div className="inline-flex p-3 rounded-lg bg-secondary/10 text-secondary mb-6 group-hover:bg-secondary/20 transition-colors">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-foreground/70 font-body text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Decorative accent on hover */}
              <div className="absolute -inset-0.5 rounded-xl bg-linear-to-r from-secondary/0 via-secondary/5 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
