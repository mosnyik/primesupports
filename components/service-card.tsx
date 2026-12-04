import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface ServiceCardProps {
  image?: string
  icon?: React.ReactNode
  title: string
  description: string
  benefits: string[]
  href?: string
  featured?: boolean
}

export function ServiceCard({
  image,
  icon,
  title,
  description,
  benefits,
  href = '#',
  featured = false,
}: ServiceCardProps) {
  return (
    <div
      className={`relative group rounded-2xl transition-all duration-300 overflow-hidden ${
        featured
          ? "bg-linear-to-br from-secondary/5 to-accent/5 border-2 border-secondary shadow-xl hover:shadow-2xl scale-100 hover:scale-105"
          : "bg-card shadow-sm border border-border shadow-md hover:shadow-lg premium-hover"
      } ${image ? "flex flex-col" : "p-8"}`}
    >
      {featured && (
        <div className="absolute top-4 right-4 px-3 py-1 bg-secondary text-white text-xs font-semibold rounded-full z-10">
          Featured
        </div>
      )}

      {/* Image or Icon */}
      {image ? (
        <div className="relative w-full h-48 rounded-t-2xl overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
      ) : (
        <div
          className={`inline-flex p-3 rounded-xl mb-6 transition-all duration-300 ${
            featured
              ? "bg-secondary/10 text-secondary"
              : "bg-secondary/5 text-secondary group-hover:bg-secondary/20"
          }`}
        >
          <div className="text-3xl">{icon}</div>
        </div>
      )}

      {/* Content */}
      <div className={image ? "p-8" : ""}>
        <h3 className="font-serif text-2xl font-semibold text-primary mb-3">
          {title}
        </h3>

        <p className="subtitle-text mb-5 line-clamp-3">{description}</p>

        {/* Benefits */}
        <ul className="space-y-2 mb-6">
          {benefits.map((benefit, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm font-body text-foreground/70"
            >
              <span className="text-secondary font-bold mt-1">•</span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        {/* CTA Link */}
        <Link
          href={href}
          className="inline-flex items-center text-secondary font-semibold text-sm hover:text-primary transition-colors group/link"
        >
          Learn More
          <span className="ml-2 transition-transform group-hover/link:translate-x-1">
            <ArrowRight className="w-4 h-4" aria-hidden />
          </span>
        </Link>
      </div>

      {/* Decorative accent */}
      {featured && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-300"></div>
      )}
    </div>
  );
}
