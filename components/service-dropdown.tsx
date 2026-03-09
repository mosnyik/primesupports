'use client'

import { useState } from 'react'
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
  const currentService = services.find(s => s.id === currentServiceId)

  return (
    <div className="relative inline-block w-full md:w-auto">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full md:w-64 px-4 py-3 bg-secondary/15 border border-secondary/20 rounded-lg font-body text-sm flex items-center justify-between hover:border-secondary transition-colors"
      >
        <span className={currentService ? 'text-foreground' : 'text-foreground/50'}>
          {currentService ? currentService.title : 'Select a service...'}
        </span>
        <ChevronDown 
          className={`w-5 h-5 text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-secondary border border-secondary/20 rounded-lg shadow-lg z-50">
          <ul className="max-h-96 overflow-y-auto">
            {services.map((service, idx) => (
              <li key={service.id}>
                <Link
                  href={`/services/${service.id}`}
                  className={`block px-4 py-3 font-body text-sm transition-colors ${
                    service.id === currentServiceId
                      ? 'bg-secondary/10 text-secondary font-semibold'
                      : 'text-foreground/70 hover:bg-secondary/5 hover:text-primary'
                  } ${idx < services.length - 1 ? 'border-b border-secondary/10' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
