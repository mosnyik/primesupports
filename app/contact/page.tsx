'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FormInput } from '@/components/form-input'
import { CallButton } from '@/components/call-button'
import Link from 'next/link'
import { CheckCircle, AlertCircle, Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react'

const metadata = {
  title: 'Contact Prime Supports & Care | Watchung, NJ',
  description: 'Contact Prime Supports & Care LLC. Call 917-455-5732 or 516-707-0503. Serving Somerset, Union, Essex & Middlesex Counties in New Jersey.',
  keywords: 'contact Prime Supports, Watchung NJ, support services, developmental disability support, Essex County NJ',
  openGraph: {
    title: 'Contact Prime Supports & Care | Watchung, NJ',
    description: 'Get in touch with Prime Supports & Care LLC in Watchung, NJ.',
    url: 'https://primesupportsusa.com/contact',
    type: 'website',
  },
}

interface FormData {
  fullName: string
  email: string
  phone: string
  subject: string
  message: string
  inquiryType: string
}

const inquiryTypes = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'service', label: 'Service Information' },
  { value: 'partnership', label: 'Partnership Opportunity' },
  { value: 'career', label: 'Career Inquiry' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'other', label: 'Other' },
]

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (!formData.fullName || !formData.email || !formData.subject || !formData.message) {
        setError('Please fill in all required fields.')
        setLoading(false)
        return
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || 'Something went wrong. Please try again.')
        setLoading(false)
        return
      }

      setSubmitted(true)

      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          inquiryType: '',
        })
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
              Get in Touch
            </h1>
            <p className="subtitle-text text-xl mb-8">
              Have questions? Want to learn more about our services? Our team is
              here to help. Reach out anytime.
            </p>
            <CallButton variant="inline" showLabel={true} />
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 text-center hover:shadow-lg transition-all duration-300">
              <Phone className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                Call Us
              </h3>
              <p className="text-foreground/70 font-body mb-4">
                Reach out anytime
              </p>
              <div className="space-y-2">
                {/* <a
                  href="tel:917-455-5732"
                  className="text-secondary font-semibold hover:text-primary transition-colors block"
                >
                  917-455-5732
                </a> */}
                <a
                  href="tel:516-707-0503"
                  className="text-secondary font-semibold hover:text-primary transition-colors block"
                >
                  516-707-0503
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 text-center hover:shadow-lg transition-all duration-300">
              <Mail className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                Email Us
              </h3>
              <p className="text-foreground/70 font-body mb-4">
                Response within 24 hours
              </p>
              <a
                href="mailto:contact@primesupportsusa.com"
                className="text-secondary font-semibold hover:text-primary transition-colors break-all text-sm"
              >
                contact@primesupportsusa.com
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 text-center hover:shadow-lg transition-all duration-300">
              <MapPin className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                Service Area
              </h3>
              <p className="text-foreground/70 font-body mb-4 text-sm">
                9107 Summit Way
              </p>
              <p className="text-secondary font-semibold">Watchung, NJ</p>
            </div>

            <div className="rounded-2xl border border-border bg-card shadow-sm p-8 text-center hover:shadow-lg transition-all duration-300">
              <Clock className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                Serving
              </h3>
              <p className="text-foreground/70 font-body mb-4 text-sm">
                Somerset, Union, Essex & Middlesex
              </p>
              <p className="text-secondary font-semibold">Counties, NJ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="font-serif text-3xl font-bold text-green-900 mb-3">
                Message Sent!
              </h2>
              <p className="text-green-800 font-body mb-6">
                Thank you for reaching out. We'll get back to you shortly. Check
                your email for a confirmation.
              </p>
              <Link
                href="/"
                className="inline-block px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-body font-medium"
              >
                Return to Home
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form */}
              <div className="lg:col-span-2">
                <h2 className="font-serif text-3xl font-bold text-primary mb-8">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormInput
                      label="Full Name"
                      name="fullName"
                      type="text"
                      placeholder="Your name"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    <FormInput
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormInput
                      label="Phone Number (Optional)"
                      name="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    <FormInput
                      label="Inquiry Type"
                      name="inquiryType"
                      as="select"
                      placeholder="Select type"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      options={inquiryTypes}
                    />
                  </div>

                  <FormInput
                    label="Subject"
                    name="subject"
                    type="text"
                    placeholder="What is this about?"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                  />

                  <FormInput
                    label="Message"
                    name="message"
                    as="textarea"
                    placeholder="Please share your message, questions, or feedback..."
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                  />

                  {error && (
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200">
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      <p className="text-red-700 text-sm">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-8 py-3 bg-secondary text-white rounded-full hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>

              {/* Info Sidebar */}
              <div className="space-y-8">
                <div className="rounded-2xl border border-secondary/10 bg-primary/2 p-8">
                  <h3 className="font-serif text-lg font-semibold text-primary mb-4">
                    Quick Response
                  </h3>
                  <p className="text-foreground/70 font-body text-sm leading-relaxed">
                    We aim to respond to all inquiries within 24 business hours.
                    For urgent matters, please call us directly.
                  </p>
                </div>

                <div className="rounded-2xl border border-secondary/10 bg-primary/2 p-8">
                  <h3 className="font-serif text-lg font-semibold text-primary mb-4">
                    Office Hours
                  </h3>
                  <div className="space-y-2 text-foreground/70 font-body text-sm">
                    <p>
                      <strong>Customer Support:</strong>
                    </p>
                    <p>24 hours a day, 7 days a week</p>
                    <p className="mt-4">
                      <strong>Care Requests:</strong>
                    </p>
                    <p>Available anytime</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-secondary/10 bg-secondary/5 p-8">
                  <h3 className="font-serif text-lg font-semibold text-primary mb-4">
                    Looking for Something Else?
                  </h3>
                  <div className="space-y-3">
                    <Link
                      href="/services"
                      className="flex items-center gap-2 text-secondary hover:text-primary transition-colors font-body text-sm font-medium"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden /> Explore Our Services
                    </Link>
                    <Link
                      href="/request-care"
                      className="flex items-center gap-2 text-secondary hover:text-primary transition-colors font-body text-sm font-medium"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden /> Request Care
                    </Link>
                    <Link
                      href="/careers"
                      className="flex items-center gap-2 text-secondary hover:text-primary transition-colors font-body text-sm font-medium"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden /> View Career Opportunities
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="subtitle-text text-lg">
              Quick answers to common questions about our services.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How quickly can you provide care?",
                a: "We understand urgency. Depending on your location and service type, we can often arrange care within 24-48 hours. Emergency situations may be accommodated faster.",
              },
              {
                q: "Are your caregivers background checked?",
                a: "Yes, absolutely. All our caregivers undergo thorough background checks, reference verification, and professional certification requirements.",
              },
              {
                q: "Do you serve my state?",
                a: "We provide services across all 50 United States. Enter your state in our request form to get started.",
              },
              {
                q: "What if I need to change or cancel my service?",
                a: "We understand that circumstances change. Contact us anytime to modify, reschedule, or cancel your services with minimal notice.",
              },
              {
                q: "How do you ensure quality care?",
                a: "Quality is our priority. We provide ongoing training, regular client check-ins, and maintain strict service standards across all our care delivery.",
              },
              {
                q: "Can I request a specific caregiver?",
                a: "Yes, we work to build long-term relationships between clients and caregivers. Consistency is important to us.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border bg-card shadow-sm p-6 hover:shadow-md transition-all duration-300"
              >
                <h4 className="font-serif text-lg font-semibold text-primary mb-3">
                  {faq.q}
                </h4>
                <p className="text-foreground/70 font-body leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
