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
            Why Families Choose Us
          </h2>
          <p className="subtitle-text text-lg">
            We treat the people we support the way we would want our own loved ones treated:
            with patience, warmth, and real respect.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group relative">
              <div className="h-full rounded-3xl border border-border bg-card shadow-sm p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-full mb-6 transition-colors ${idx % 2 === 0 ? "bg-muted text-primary" : "bg-accent/15 text-[#a4482c]"}`}>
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
