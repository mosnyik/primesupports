'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FormInput } from '@/components/form-input'
import { servicesData } from '@/lib/services-data'
import Link from 'next/link'
import { CheckCircle, AlertCircle, Phone, Mail, Clock } from 'lucide-react'

// Note: Metadata exports don't work in client components, but we'll keep the structure for reference
const metadata = {
  title: 'Request Care | Prime Supports',
  description: 'Request premium healthcare support services from Prime Supports. Simple form to get started with professional caregiving.',
  keywords: 'request care, healthcare request, caregiving services, contact form',
  openGraph: {
    title: 'Request Care | Prime Supports',
    description: 'Request premium healthcare support services.',
    url: 'https://primesupportsusa.com/request-care',
    type: 'website',
  },
}

interface FormData {
  fullName: string
  email: string
  phone: string
  state: string
  serviceType: string
  careRecipient: string
  startDate: string
  duration: string
  message: string
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  state?: string
  serviceType?: string
  careRecipient?: string
  startDate?: string
}

// Validation helpers
const validateName = (name: string): string | undefined => {
  if (!name.trim()) return 'Name is required'
  if (name.trim().length < 2) return 'Name must be at least 2 characters'
  return undefined
}

const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return 'Email is required'
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return 'Please enter a valid email address'
  return undefined
}

const validatePhone = (phone: string): string | undefined => {
  if (!phone.trim()) return 'Phone number is required'
  // Remove all non-digit characters for validation
  const digitsOnly = phone.replace(/\D/g, '')

  // 10 digits (no country code)
  if (digitsOnly.length === 10) {
    return undefined
  }

  // 11 digits starting with 1 (e.g., 15551234567)
  if (digitsOnly.length === 11 && digitsOnly.startsWith('1')) {
    return undefined
  }

  // 13 digits starting with 001 (international format, e.g., 0015551234567)
  if (digitsOnly.length === 13 && digitsOnly.startsWith('001')) {
    return undefined
  }

  return 'Please enter a valid US phone number'
}

// Format phone number with US country code for backend
const normalizePhone = (phone: string): string => {
  const digitsOnly = phone.replace(/\D/g, '')

  // 10 digits without country code: 5551234567 → +15551234567
  if (digitsOnly.length === 10) {
    return `+1${digitsOnly}`
  }

  // 11 digits with country code: 15551234567 → +15551234567
  if (digitsOnly.length === 11 && digitsOnly.startsWith('1')) {
    return `+${digitsOnly}`
  }

  // 13 digits with 001 prefix: 0015551234567 → +15551234567
  if (digitsOnly.length === 13 && digitsOnly.startsWith('001')) {
    return `+${digitsOnly.slice(2)}`
  }

  return phone
}

const validateStartDate = (date: string): string | undefined => {
  if (!date) return undefined // Not required, but if provided must be valid
  const selectedDate = new Date(date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (selectedDate < today) {
    return 'Start date cannot be in the past'
  }
  return undefined
}

const validateRequired = (value: string, fieldName: string): string | undefined => {
  if (!value.trim()) return `${fieldName} is required`
  return undefined
}

const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
]

const services = [
  ...servicesData.map(s => ({ value: s.id, label: s.title })),
  { value: 'multiple', label: 'Multiple Services' },
  { value: 'other', label: 'Other' },
]

// const services = [
//   { value: "personal-care", label: "Personal Care" },
//   { value: "medical-support", label: "Medical Support" },
//   { value: "cognitive-support", label: "Cognitive Support" },
//   { value: "companion-care", label: "Companion Care" },
//   { value: "night-care", label: "Night Care" },
//   { value: "recovery-support", label: "Recovery Support" },
//   { value: "multiple", label: "Multiple Services" },
//   { value: "other", label: "Other" },
// ];

const durations = [
  { value: 'hourly', label: 'Hourly' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'full-time', label: 'Full-time' },
]

export default function RequestCare() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    serviceType: '',
    careRecipient: '',
    startDate: '',
    duration: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [formErrors, setFormErrors] = useState<FormErrors>({})

  // Get today's date in YYYY-MM-DD format for min date attribute
  const today = new Date().toISOString().split('T')[0]

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        return validateName(value)
      case 'email':
        return validateEmail(value)
      case 'phone':
        return validatePhone(value)
      case 'state':
        return validateRequired(value, 'State')
      case 'serviceType':
        return validateRequired(value, 'Service type')
      case 'careRecipient':
        return validateRequired(value, 'Care recipient relationship')
      case 'startDate':
        return validateStartDate(value)
      default:
        return undefined
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear the error for this field when user starts typing
    if (formErrors[name as keyof FormErrors]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    const error = validateField(name, value)
    if (error) {
      setFormErrors(prev => ({ ...prev, [name]: error }))
    }
  }

  const validateForm = (): boolean => {
    const errors: FormErrors = {
      fullName: validateName(formData.fullName),
      email: validateEmail(formData.email),
      phone: validatePhone(formData.phone),
      state: validateRequired(formData.state, 'State'),
      serviceType: validateRequired(formData.serviceType, 'Service type'),
      careRecipient: validateRequired(formData.careRecipient, 'Care recipient relationship'),
      startDate: validateStartDate(formData.startDate),
    }

    // Remove undefined errors
    const filteredErrors = Object.fromEntries(
      Object.entries(errors).filter(([_, v]) => v !== undefined)
    ) as FormErrors

    setFormErrors(filteredErrors)
    return Object.keys(filteredErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Validate all fields
      if (!validateForm()) {
        setError('Please fix the errors above before submitting.')
        setLoading(false)
        return
      }

      // Prepare data for backend with normalized phone number
      const submissionData = {
        ...formData,
        phone: normalizePhone(formData.phone),
      }

      const response = await fetch('/api/request-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || 'Something went wrong. Please try again.')
        setLoading(false)
        return
      }

      setSubmitted(true)

      // Reset form after 5 seconds
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          state: '',
          serviceType: '',
          careRecipient: '',
          startDate: '',
          duration: '',
          message: '',
        })
        setFormErrors({})
        setSubmitted(false)
      }, 5000)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-b from-secondary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-primary mb-6">
              Request Care
            </h1>
            <p className="subtitle-text text-xl">
              Tell us about your healthcare needs. Our team will respond within
              24 hours to discuss options and schedule your care.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="font-serif text-3xl font-bold text-green-900 mb-3">
                Request Received!
              </h2>
              <p className="text-green-800 font-body mb-6">
                Thank you for contacting Prime Supports. Our care team will
                reach out within 24 hours to discuss your needs and answer any
                questions.
              </p>
              <Link
                href="/"
                className="inline-block px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-body font-medium"
              >
                Return to Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Information */}
              <div className="rounded-2xl border border-border  bg-card shadow-sm p-8">
                <h2 className="font-serif text-2xl font-bold text-primary mb-6">
                  Your Information
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormInput
                    label="Full Name"
                    name="fullName"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={formErrors.fullName}
                  />
                  <FormInput
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={formErrors.email}
                  />
                  <FormInput
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={formErrors.phone}
                  />
                  <FormInput
                    label="State"
                    name="state"
                    as="select"
                    placeholder="Select your state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={formErrors.state}
                    options={states.map((s) => ({ value: s, label: s }))}
                  />
                </div>
              </div>

              {/* Care Details */}
              <div className="rounded-2xl border border-border  bg-card shadow-sm p-8">
                <h2 className="font-serif text-2xl font-bold text-primary mb-6">
                  Care Details
                </h2>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <FormInput
                    label="Service Type"
                    name="serviceType"
                    as="select"
                    placeholder="Select service"
                    required
                    value={formData.serviceType}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={formErrors.serviceType}
                    options={services}
                  />
                  <FormInput
                    label="Care Duration"
                    name="duration"
                    as="select"
                    placeholder="Select duration"
                    value={formData.duration}
                    onChange={handleChange}
                    options={durations}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormInput
                    label="Care Recipient Relationship"
                    name="careRecipient"
                    type="text"
                    placeholder="e.g., Mother, Father, Spouse, Friend"
                    required
                    value={formData.careRecipient}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={formErrors.careRecipient}
                  />
                  <FormInput
                    label="Preferred Start Date"
                    name="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={formErrors.startDate}
                    min={today}
                  />
                </div>
              </div>

              {/* Additional Information */}
              <div className="rounded-2xl border border-border  bg-card shadow-sm p-8">
                <h2 className="font-serif text-2xl font-bold text-primary mb-6">
                  Additional Information
                </h2>

                <FormInput
                  label="Additional Details or Questions"
                  name="message"
                  as="textarea"
                  placeholder="Tell us more about your healthcare needs, any specific requirements, or questions you have..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                />

                {error && (
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 mb-6">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <p className="text-sm text-foreground/60 font-body">
                  Fields marked with <span className="text-secondary">*</span>{" "}
                  are required.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </form>
          )}

          {/* Info Box */}
          <div className="mt-12 p-8 rounded-2xl bg-primary/2 border border-secondary/10">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-primary"><Phone className="w-6 h-6" aria-hidden /></div>
                <h4 className="font-serif font-semibold text-primary mb-2">
                  Call Us
                </h4>
                <p className="text-foreground/70 font-body text-sm">
                  <a
                    href="tel:5167070503"
                    className="hover:text-secondary transition-colors"
                  >
                    516-707-0503
                  </a>
                </p>
              </div>
              <div>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-[#a4482c]"><Mail className="w-6 h-6" aria-hidden /></div>
                <h4 className="font-serif font-semibold text-primary mb-2">
                  Email Us
                </h4>
                <p className="text-foreground/70 font-body text-sm">
                  <a
                    href="mailto:contact@primesupportsusa.com"
                    className="hover:text-secondary transition-colors"
                  >
                    contact@primesupportsusa.com
                  </a>
                </p>
              </div>
              <div>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-primary"><Clock className="w-6 h-6" aria-hidden /></div>
                <h4 className="font-serif font-semibold text-primary mb-2">
                  Available 24/7
                </h4>
                <p className="text-foreground/70 font-body text-sm">
                  Always ready to help
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
