import Image from 'next/image'

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  image?: string
}

export function TestimonialCard({
  quote,
  author,
  role,
  image,
}: TestimonialCardProps) {
  return (
    <div className="relative bg-white rounded-2xl border border-secondary/10 p-8 shadow-md hover:shadow-lg transition-all duration-300 premium-hover">
      {/* Quotation mark */}
      <div className="text-5xl text-secondary/10 font-serif mb-4">"</div>

      {/* Quote */}
      <p className="font-body text-lg text-foreground/80 mb-6 italic leading-relaxed">
        {quote}
      </p>

      {/* Author info */}
      <div className="flex items-center gap-4 pt-6 border-t border-secondary/10">
        {image && (
          <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={image}
              alt={author}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div>
          <p className="font-serif font-semibold text-primary">{author}</p>
          <p className="text-xs text-foreground/60 font-light">{role}</p>
        </div>
      </div>

      {/* Stars */}
      <div className="absolute top-8 right-8 text-xl">
        ⭐ ⭐ ⭐ ⭐ ⭐
      </div>
    </div>
  )
}
