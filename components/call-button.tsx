'use client'

import { Phone } from 'lucide-react'
import { useState } from 'react'

interface CallButtonProps {
  variant?: 'floating' | 'inline' | 'header'
  primaryPhone?: string
  secondaryPhone?: string
  showLabel?: boolean
}

const DEFAULT_PRIMARY = "516-707-0503";
  
// const DEFAULT_SECONDARY = "917-455-5732";

export function CallButton({
  variant = 'floating',
  primaryPhone = DEFAULT_PRIMARY,
  // secondaryPhone = DEFAULT_SECONDARY,
  showLabel = true,
}: CallButtonProps) {
  const [showOptions, setShowOptions] = useState(false)

  if (variant === 'floating') {
    return (
      <div className="fixed bottom-6 right-6 z-40">
        <div className={`transition-all duration-300 ${showOptions ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'}`}>
          <div className="flex flex-col gap-3 mb-4">
            {/* <a
              href={`tel:${secondaryPhone}`}
              className="flex items-center gap-2 bg-white border-2 border-secondary rounded-full px-4 py-3 premium-shadow hover:shadow-lg transition-all duration-300 text-foreground font-body text-sm font-semibold"
            >
              <Phone className="w-4 h-4 text-secondary" />
              {secondaryPhone}
            </a> */}
            <a
              href={`tel:${primaryPhone}`}
              className="flex items-center gap-2 bg-secondary text-white rounded-full px-4 py-3 premium-shadow hover:shadow-lg transition-all duration-300 font-body text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              {primaryPhone}
            </a>
          </div>
        </div>

        <button
          onClick={() => setShowOptions(!showOptions)}
          className={`flex items-center justify-center w-16 h-16 rounded-full transition-all duration-300 premium-shadow hover:shadow-lg active:scale-95 ${
            showOptions
              ? 'bg-secondary text-white rotate-45'
              : 'bg-secondary text-white hover:bg-primary'
          }`}
          aria-label="Call options"
          title="Call us"
        >
          <Phone className="w-7 h-7" />
        </button>
      </div>
    )
  }

  if (variant === 'header') {
    return (
      <a
        href={`tel:${primaryPhone}`}
        className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/10 hover:bg-secondary/20 text-secondary font-semibold font-body text-sm transition-colors duration-200"
      >
        <Phone className="w-4 h-4" />
        {primaryPhone}
      </a>
    )
  }

  if (variant === 'inline') {
    return (
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={`tel:${primaryPhone}`}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-white rounded-full font-semibold font-body hover:bg-primary transition-colors duration-200"
        >
          <Phone className="w-5 h-5" />
          {showLabel && 'Call Now'}
        </a>
        {/* {secondaryPhone && (
          <a
            href={`tel:${secondaryPhone}`}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-secondary/10 text-secondary rounded-full font-semibold font-body hover:bg-secondary/20 transition-colors duration-200"
          >
            <Phone className="w-5 h-5" />
            {showLabel && 'Alternative'}
          </a>
        )} */}
      </div>
    )
  }

  return null
}
