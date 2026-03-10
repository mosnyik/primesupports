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
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50">
          <ul className="max-h-96 overflow-y-auto">
            {services.map((service, idx) => (
              <li key={service.id}>
                <Link
                  href={`/services/${service.id}`}
                  className={`block px-4 py-3 font-body text-sm transition-colors ${
                    service.id === currentServiceId
                      ? 'bg-secondary/20 text-secondary font-semibold'
                      : 'text-card-foreground hover:bg-secondary/10 hover:text-secondary'
                  } ${idx < services.length - 1 ? 'border-b border-border' : ''}`}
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
