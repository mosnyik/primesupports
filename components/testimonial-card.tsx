import { MapPin, Star } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  role: string
  location: string
}

export function TestimonialCard({
  quote,
  role,
  location,
}: TestimonialCardProps) {
  return (
    <div className="relative bg-card shadow-sm rounded-2xl border border-border p-8 shadow-md hover:shadow-lg transition-all duration-300 premium-hover">
      {/* Quotation mark */}
      <div className="text-5xl text-secondary/10 font-serif mb-4">"</div>

      {/* Quote */}
      <p className="font-body text-lg text-foreground/80 mb-6 italic leading-relaxed">
        {quote}
      </p>

      {/* Client info */}
      <div className="flex items-center justify-between pt-6 border-t border-secondary/10">
        <div>
          <p className="font-serif font-semibold text-primary">{role}</p>
          <p className="text-xs text-foreground/60 font-light flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden /> {location}, NJ
          </p>
        </div>
        <div className="text-secondary/70 text-sm font-medium">Verified Client</div>
      </div>

      {/* Stars */}
      <div className="absolute top-8 right-8 flex gap-0.5 text-[#e9a23b]" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-current" aria-hidden />)}</div>
    </div>
  );
}
