export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Prime Supports",
    "alternateName": "Prime Supports Healthcare",
    "url": "https://primesupportsusa.com",
    "logo": "https://primesupportsusa.com/logo.png",
    "description": "Premium healthcare support services across all 50 US states",
    "sameAs": [
      "https://www.facebook.com/primesupports",
      "https://www.twitter.com/primesupports",
      "https://www.linkedin.com/company/primesupports"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-800-PRIME-01",
      "contactType": "Customer Service",
      "areaServed": "US"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    },
    "serviceType": ["Personal Care", "Medical Support", "Cognitive Care", "Companion Care", "Night Care", "Recovery Support"]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Prime Supports",
    "image": "https://primesupportsusa.com/logo.png",
    "description": "Premium healthcare support services and caregiving",
    "url": "https://primesupportsusa.com",
    "telephone": "+1-800-PRIME-01",
    "email": "info@primesupportsusa.com",
    "areaServed": "US",
    "sameAs": [
      "https://www.facebook.com/primesupports",
      "https://www.twitter.com/primesupports"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "1000+"
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Healthcare Support Services",
    "description": "Comprehensive healthcare support and caregiving services",
    "provider": {
      "@type": "Organization",
      "name": "Prime Supports"
    },
    "areaServed": "US",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Healthcare Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Personal Care"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Medical Support"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Cognitive Care"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Companion Care"
          }
        }
      ]
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": item.url
    }))
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
