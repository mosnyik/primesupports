import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, emailTemplates, EMAIL_CONFIG } from '@/lib/email'

interface RequestCareFormData {
  fullName: string
  email: string
  phone: string
  state: string
  serviceType: string
  careRecipient: string
  startDate?: string
  duration?: string
  message?: string
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function validatePhone(phone: string): boolean {
  const digitsOnly = phone.replace(/\D/g, '')
  // US phone: 10 digits, or 11 starting with 1, or 13 starting with 001
  return (
    digitsOnly.length === 10 ||
    (digitsOnly.length === 11 && digitsOnly.startsWith('1')) ||
    (digitsOnly.length === 13 && digitsOnly.startsWith('001'))
  )
}

function normalizePhone(phone: string): string {
  const digitsOnly = phone.replace(/\D/g, '')

  if (digitsOnly.length === 10) {
    return `+1${digitsOnly}`
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('1')) {
    return `+${digitsOnly}`
  }
  if (digitsOnly.length === 13 && digitsOnly.startsWith('001')) {
    return `+${digitsOnly.slice(2)}`
  }
  return phone
}

export async function POST(request: NextRequest) {
  try {
    const data: RequestCareFormData = await request.json()

    // Validation
    if (!data.fullName || data.fullName.trim().length < 2) {
      return NextResponse.json(
        { error: 'Name must be at least 2 characters' },
        { status: 400 }
      )
    }

    if (!data.email || !validateEmail(data.email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    if (!data.phone || !validatePhone(data.phone)) {
      return NextResponse.json(
        { error: 'Please provide a valid US phone number' },
        { status: 400 }
      )
    }

    if (!data.state) {
      return NextResponse.json(
        { error: 'State is required' },
        { status: 400 }
      )
    }

    if (!data.serviceType) {
      return NextResponse.json(
        { error: 'Service type is required' },
        { status: 400 }
      )
    }

    if (!data.careRecipient) {
      return NextResponse.json(
        { error: 'Care recipient relationship is required' },
        { status: 400 }
      )
    }

    // Validate start date if provided
    if (data.startDate) {
      const selectedDate = new Date(data.startDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        return NextResponse.json(
          { error: 'Start date cannot be in the past' },
          { status: 400 }
        )
      }
    }

    // Normalize phone number
    const normalizedData = {
      ...data,
      phone: normalizePhone(data.phone),
    }

    // Generate email content
    const { subject, html } = emailTemplates.requestCare(normalizedData)

    // Send notification email to team
    await sendEmail({
      to: EMAIL_CONFIG.to.contact,
      subject,
      html,
      replyTo: data.email,
    })

    // Send auto-reply to user
    const autoReply = emailTemplates.autoReply.requestCare(data.fullName)
    await sendEmail({
      to: data.email,
      subject: autoReply.subject,
      html: autoReply.html,
      replyTo: EMAIL_CONFIG.replyTo.contact,
    })

    return NextResponse.json(
      { success: true, message: 'Care request submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Request care form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit request. Please try again.' },
      { status: 500 }
    )
  }
}
