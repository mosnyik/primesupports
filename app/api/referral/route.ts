import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, emailTemplates, EMAIL_CONFIG } from '@/lib/email'
import { REFERRAL_SERVICES, type ReferralFormData } from '@/lib/referral-options'

const MAX_LEN = 2000

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function normalizePhone(phone: string): string | null {
  const d = phone.replace(/\D/g, '')
  if (d.length === 10) return `+1${d}`
  if (d.length === 11 && d.startsWith('1')) return `+${d}`
  if (d.length === 13 && d.startsWith('001')) return `+${d.slice(2)}`
  return null
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, MAX_LEN) : '')

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json()
    const validServices = new Set(REFERRAL_SERVICES.map((s) => s.label))

    const data: ReferralFormData = {
      referrerName: str(raw.referrerName),
      referrerPhone: str(raw.referrerPhone),
      referrerEmail: str(raw.referrerEmail),
      agencyName: str(raw.agencyName),
      referrerType: str(raw.referrerType),
      clientName: str(raw.clientName),
      clientAge: str(raw.clientAge),
      clientTown: str(raw.clientTown),
      clientContact: str(raw.clientContact),
      county: str(raw.county),
      dddEligible: str(raw.dddEligible),
      program: str(raw.program),
      services: Array.isArray(raw.services)
        ? raw.services.filter((s: unknown): s is string => typeof s === 'string' && validServices.has(s))
        : [],
      hoursPerWeek: str(raw.hoursPerWeek),
      startDate: str(raw.startDate),
      preferredSchedule: str(raw.preferredSchedule),
      language: str(raw.language),
      dspPreference: str(raw.dspPreference),
      supportNeeds: str(raw.supportNeeds),
      consent: raw.consent === true,
      signature: str(raw.signature),
      signedDate: str(raw.signedDate),
    }

    const fail = (error: string) => NextResponse.json({ error }, { status: 400 })

    if (data.referrerName.length < 2) return fail('Your name is required')
    if (!data.referrerPhone && !data.referrerEmail) return fail('Please provide a phone number or email')
    if (data.referrerEmail && !isValidEmail(data.referrerEmail)) return fail('Please provide a valid email address')
    if (data.referrerPhone) {
      const normalized = normalizePhone(data.referrerPhone)
      if (!normalized) return fail('Please provide a valid US phone number')
      data.referrerPhone = normalized
    }
    if (data.clientName.length < 2) return fail('Name of the person needing support is required')
    if (!data.consent) return fail('Consent is required to submit a referral')
    if (data.signature.length < 2) return fail('Please type your full name as your signature')

    const { subject, html } = emailTemplates.referral(data)
    await sendEmail({
      to: EMAIL_CONFIG.to.contact,
      subject,
      html,
      replyTo: data.referrerEmail || undefined,
    })

    if (data.referrerEmail) {
      const autoReply = emailTemplates.autoReply.referral(data.referrerName)
      await sendEmail({
        to: data.referrerEmail,
        subject: autoReply.subject,
        html: autoReply.html,
        replyTo: EMAIL_CONFIG.replyTo.contact,
      })
    }

    return NextResponse.json({ success: true, message: 'Referral submitted successfully' }, { status: 200 })
  } catch (error) {
    console.error('Referral form error:', error)
    return NextResponse.json({ error: 'Failed to submit referral. Please try again.' }, { status: 500 })
  }
}
