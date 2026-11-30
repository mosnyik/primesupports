'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

interface Service {
  id: string
  title: string
}

interface ServiceDropdownProps {
  services: Service[]
  currentServiceId?: string
}

export function ServiceDropdown({ services, currentServiceId }: ServiceDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const currentService = services.find(s => s.id === currentServiceId)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <div ref={dropdownRef} className="relative inline-block w-full md:w-auto">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full md:w-64 px-4 py-3 bg-card shadow-sm border border-secondary/20 rounded-lg font-body text-sm flex items-center justify-between hover:border-secondary transition-colors"
      >
        <span className={currentService ? 'text-foreground' : 'text-foreground/50'}>
          {currentService ? currentService.title : 'Select a service...'}
        </span>
        <ChevronDown 
          className={`w-5 h-5 text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 md:right-auto md:w-64 mt-2 bg-card border border-border rounded-xl shadow-xl py-2 z-50">
          <div className="max-h-60 overflow-y-auto">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className={`block px-4 py-2 font-body text-sm transition-colors ${
                  service.id === currentServiceId
                    ? 'bg-secondary/10 text-secondary font-semibold'
                    : 'text-card-foreground hover:text-secondary hover:bg-secondary/10'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
