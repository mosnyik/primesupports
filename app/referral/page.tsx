'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FormInput } from '@/components/form-input'
import { CheckCircle, AlertCircle, Download, ShieldAlert, PhoneCall } from 'lucide-react'
import {
  REFERRER_TYPES,
  NJ_COUNTIES,
  DDD_OPTIONS,
  PROGRAM_OPTIONS,
  REFERRAL_SERVICES,
  type ReferralFormData,
} from '@/lib/referral-options'

type FormErrors = Partial<Record<keyof ReferralFormData | 'contact', string>>

const todayISO = () => new Date().toISOString().split('T')[0]

const emptyForm = (): ReferralFormData => ({
  referrerName: '',
  referrerPhone: '',
  referrerEmail: '',
  agencyName: '',
  referrerType: '',
  clientName: '',
  clientAge: '',
  clientTown: '',
  clientContact: '',
  county: '',
  dddEligible: '',
  program: '',
  services: [],
  hoursPerWeek: '',
  startDate: '',
  preferredSchedule: '',
  language: '',
  dspPreference: '',
  supportNeeds: '',
  consent: false,
  signature: '',
  signedDate: todayISO(),
})

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const isValidPhone = (phone: string) => {
  const d = phone.replace(/\D/g, '')
  return d.length === 10 || (d.length === 11 && d.startsWith('1')) || (d.length === 13 && d.startsWith('001'))
}

function validate(data: ReferralFormData): FormErrors {
  const errors: FormErrors = {}
  if (data.referrerName.trim().length < 2) errors.referrerName = 'Your name is required'
  if (!data.referrerPhone.trim() && !data.referrerEmail.trim()) {
    errors.contact = 'Please give us a phone number or email so we can reach you'
  }
  if (data.referrerPhone.trim() && !isValidPhone(data.referrerPhone)) {
    errors.referrerPhone = 'Please enter a valid US phone number'
  }
  if (data.referrerEmail.trim() && !isValidEmail(data.referrerEmail)) {
    errors.referrerEmail = 'Please enter a valid email address'
  }
  if (data.clientName.trim().length < 2) errors.clientName = 'Name of the person needing support is required'
  if (!data.consent) errors.consent = 'Please confirm we can contact you about this referral'
  if (data.signature.trim().length < 2) errors.signature = 'Please type your full name as your signature'
  return errors
}

// ---------- small presentational helpers ----------

function Section({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-secondary/10 bg-secondary/15 p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-bold text-primary mb-6 pb-3 border-b-2 border-secondary/30 flex items-baseline gap-3">
        <span className="text-secondary">{number}</span>
        {title}
      </h2>
      {children}
    </div>
  )
}

function ChoiceGroup({
  legend,
  name,
  options,
  value,
  onChange,
  columns = 'flex flex-wrap gap-x-6 gap-y-3',
}: {
  legend: string
  name: string
  options: readonly string[]
  value: string
  onChange: (v: string) => void
  columns?: string
}) {
  return (
    <fieldset className="mb-6">
      <legend className="block text-sm font-semibold text-primary mb-3">{legend}</legend>
      <div className={columns}>
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-2 font-body text-foreground/80 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="w-4 h-4 accent-secondary"
            />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

// ---------- page ----------

export default function ReferralPage() {
  const [formData, setFormData] = useState<ReferralFormData>(emptyForm)
  const [formErrors, setFormErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const setField = <K extends keyof ReferralFormData>(key: K, value: ReferralFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
    // Clear this field's error (and the "phone or email" error when either is edited)
    setFormErrors((prev) => {
      const next = { ...prev, [key]: undefined }
      if (key === 'referrerPhone' || key === 'referrerEmail') next.contact = undefined
      return next
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setField(e.target.name as keyof ReferralFormData, e.target.value as never)
  }

  const toggleService = (label: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(label)
        ? prev.services.filter((s) => s !== label)
        : [...prev.services, label],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const errors = validate(formData)
    setFormErrors(errors)
    if (Object.keys(errors).length > 0) {
      setError('Please fix the highlighted fields before submitting.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await response.json()
      if (!response.ok) {
        setError(result.error || 'Something went wrong. Please try again.')
        return
      }
      setSubmitted(true)
      setFormData(emptyForm())
      setFormErrors({})
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setError('Something went wrong. Please try again or call us at 516-707-0503.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative py-16 sm:py-24 bg-linear-to-b from-secondary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Referral Form</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-primary mb-6">Refer a Client</h1>
            <p className="subtitle-text text-xl mb-6">
              Use this form to refer yourself or someone else for support. Fill in what you know — you do
              not need to complete every field. We serve all 21 New Jersey counties.
            </p>
            <a
              href="/Refer-a-Client-form.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-secondary/40 text-primary hover:bg-secondary/10 transition-colors font-body text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Prefer paper? Download the printable PDF
            </a>
          </div>
        </div>
      </section>

      <section className="relative pb-20 sm:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="font-serif text-3xl font-bold text-green-900 mb-3">Referral Received!</h2>
              <p className="text-green-800 font-body mb-6">
                Thank you. We will call you within 1 business day to confirm we can help and set up a
                first meeting.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 border border-green-600 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-body font-medium"
                >
                  Refer another client
                </button>
                <Link
                  href="/"
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-body font-medium"
                >
                  Return to Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Privacy note up front so nobody types sensitive data */}
              <div className="flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-5 dark:bg-orange-950/30 dark:border-orange-900">
                <ShieldAlert className="w-5 h-5 text-orange-700 dark:text-orange-400 shrink-0 mt-0.5" />
                <p className="text-sm font-body text-orange-900 dark:text-orange-200">
                  <strong>Privacy note:</strong> please do not include Social Security numbers, Medicaid ID
                  numbers, or medical records. Those are collected securely after first contact, only if
                  they are needed.
                </p>
              </div>

              {/* 1. Referrer */}
              <Section number={1} title="About the Referrer">
                <div className="grid md:grid-cols-2 gap-x-6">
                  <FormInput
                    label="Your Full Name"
                    name="referrerName"
                    required
                    placeholder="Jane Smith"
                    value={formData.referrerName}
                    onChange={handleChange}
                    error={formErrors.referrerName}
                  />
                  <FormInput
                    label="Phone"
                    name="referrerPhone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.referrerPhone}
                    onChange={handleChange}
                    error={formErrors.referrerPhone}
                  />
                  <FormInput
                    label="Email"
                    name="referrerEmail"
                    type="email"
                    placeholder="jane@example.com"
                    value={formData.referrerEmail}
                    onChange={handleChange}
                    error={formErrors.referrerEmail}
                  />
                  <FormInput
                    label="Agency Name (if a Support Coordinator)"
                    name="agencyName"
                    placeholder="Agency name"
                    value={formData.agencyName}
                    onChange={handleChange}
                  />
                </div>
                {formErrors.contact && <p className="text-red-500 text-xs -mt-3 mb-6">{formErrors.contact}</p>}
                <ChoiceGroup
                  legend="I am a:"
                  name="referrerType"
                  options={REFERRER_TYPES}
                  value={formData.referrerType}
                  onChange={(v) => setField('referrerType', v)}
                />
              </Section>

              {/* 2. Person needing support */}
              <Section number={2} title="About the Person Needing Support">
                <div className="grid md:grid-cols-2 gap-x-6">
                  <FormInput
                    label="Full Name"
                    name="clientName"
                    required
                    placeholder="Full name"
                    value={formData.clientName}
                    onChange={handleChange}
                    error={formErrors.clientName}
                  />
                  <FormInput
                    label="Age or Date of Birth"
                    name="clientAge"
                    placeholder="e.g. 24 or 03/15/2001"
                    value={formData.clientAge}
                    onChange={handleChange}
                  />
                  <FormInput
                    label="Town / City"
                    name="clientTown"
                    placeholder="Town or city"
                    value={formData.clientTown}
                    onChange={handleChange}
                  />
                  <FormInput
                    label="Best Contact for Them or Their Guardian (Name & Phone)"
                    name="clientContact"
                    placeholder="e.g. Mary Smith, (555) 987-6543"
                    value={formData.clientContact}
                    onChange={handleChange}
                  />
                </div>

                <FormInput
                  label="County"
                  name="county"
                  as="select"
                  placeholder="Select a county"
                  value={formData.county}
                  onChange={handleChange}
                  options={NJ_COUNTIES.map((c) => ({ value: c, label: c }))}
                />

                <div className="grid md:grid-cols-2 gap-x-6">
                  <ChoiceGroup
                    legend="DDD Eligible?"
                    name="dddEligible"
                    options={DDD_OPTIONS}
                    value={formData.dddEligible}
                    onChange={(v) => setField('dddEligible', v)}
                  />
                  <ChoiceGroup
                    legend="Program"
                    name="program"
                    options={PROGRAM_OPTIONS}
                    value={formData.program}
                    onChange={(v) => setField('program', v)}
                  />
                </div>
              </Section>

              {/* 3. Services */}
              <Section number={3} title="Services Needed">
                <p className="text-sm text-foreground/60 font-body -mt-2 mb-4">Check all that apply.</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {REFERRAL_SERVICES.map(({ label, note }) => (
                    <label
                      key={label}
                      className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 cursor-pointer hover:border-secondary transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.services.includes(label)}
                        onChange={() => toggleService(label)}
                        className="w-4 h-4 mt-1 accent-secondary"
                      />
                      <span className="font-body text-foreground/80">
                        {label}
                        {note && <span className="block text-xs text-foreground/50">({note})</span>}
                      </span>
                    </label>
                  ))}
                </div>
              </Section>

              {/* 4. Support details */}
              <Section number={4} title="Support Details">
                <div className="grid md:grid-cols-2 gap-x-6">
                  <FormInput
                    label="Hours per Week Needed"
                    name="hoursPerWeek"
                    placeholder="e.g. 20"
                    value={formData.hoursPerWeek}
                    onChange={handleChange}
                  />
                  <FormInput
                    label="Desired Start Date"
                    name="startDate"
                    type="date"
                    min={todayISO()}
                    value={formData.startDate}
                    onChange={handleChange}
                  />
                  <FormInput
                    label="Preferred Days and Times"
                    name="preferredSchedule"
                    placeholder="e.g. Weekdays, 9am–2pm"
                    value={formData.preferredSchedule}
                    onChange={handleChange}
                  />
                  <FormInput
                    label="Language Spoken / Preferred"
                    name="language"
                    placeholder="e.g. English, Spanish"
                    value={formData.language}
                    onChange={handleChange}
                  />
                </div>
                <FormInput
                  label="DSP Preference (e.g. gender, experience, driving)"
                  name="dspPreference"
                  placeholder="Any preferences for the Direct Support Professional"
                  value={formData.dspPreference}
                  onChange={handleChange}
                />
                <FormInput
                  label="Tell Us About the Support Needs"
                  name="supportNeeds"
                  as="textarea"
                  rows={5}
                  placeholder="Goals, daily routine, what help would make the biggest difference..."
                  value={formData.supportNeeds}
                  onChange={handleChange}
                />
              </Section>

              {/* 5. Consent */}
              <Section number={5} title="Consent">
                <label className="flex items-start gap-3 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setField('consent', e.target.checked)}
                    className="w-5 h-5 mt-0.5 accent-secondary"
                  />
                  <span className="font-body font-semibold text-primary">
                    I agree Prime Supports &amp; Care can contact me about this referral.
                    <span className="text-secondary ml-1">*</span>
                  </span>
                </label>
                {formErrors.consent && <p className="text-red-500 text-xs mb-4">{formErrors.consent}</p>}

                <div className="grid md:grid-cols-2 gap-x-6 mt-6">
                  <FormInput
                    label="Signature (type your full name)"
                    name="signature"
                    required
                    placeholder="Your full name"
                    value={formData.signature}
                    onChange={handleChange}
                    error={formErrors.signature}
                  />
                  <FormInput
                    label="Date"
                    name="signedDate"
                    type="date"
                    value={formData.signedDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-secondary/20 bg-secondary/10 p-5">
                  <PhoneCall className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div className="font-body text-sm">
                    <p className="font-semibold text-primary mb-1">What happens next</p>
                    <p className="text-foreground/70">
                      We will call you within 1 business day to confirm we can help and set up a first meeting.
                    </p>
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 mt-6">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                )}
              </Section>

              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <p className="text-sm text-foreground/60 font-body">
                  Fields marked with <span className="text-secondary">*</span> are required.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3 bg-secondary text-white rounded-lg hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Submit Referral'}
                </button>
              </div>
            </form>
          )}

          {/* Other ways to submit */}
          <div className="mt-12 p-8 rounded-2xl bg-primary/2 border border-secondary/10">
            <h3 className="font-serif text-xl font-semibold text-primary mb-4">Other ways to refer</h3>
            <p className="text-foreground/70 font-body text-sm">
              Email the completed{' '}
              <a href="/Refer-a-Client-form.pdf" download className="text-secondary hover:underline">
                PDF form
              </a>{' '}
              to{' '}
              <a href="mailto:contact@primesupportsusa.com" className="text-secondary hover:underline font-semibold">
                contact@primesupportsusa.com
              </a>{' '}
              or call{' '}
              <a href="tel:5167070503" className="text-secondary hover:underline font-semibold">
                516-707-0503
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
