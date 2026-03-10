import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, emailTemplates, EMAIL_CONFIG } from '@/lib/email'

interface ContactFormData {
  fullName: string
  email: string
  phone?: string
  subject: string
  message: string
  inquiryType?: string
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json()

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

    if (!data.subject || data.subject.trim().length < 2) {
      return NextResponse.json(
        { error: 'Subject is required' },
        { status: 400 }
      )
    }

    if (!data.message || data.message.trim().length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters' },
        { status: 400 }
      )
    }

    // Generate email content
    const { subject, html } = emailTemplates.contactForm(data)

    // Send notification email to team
    await sendEmail({
      to: EMAIL_CONFIG.to.contact,
      subject,
      html,
      replyTo: data.email,
    })

    // Send auto-reply to user
    const autoReply = emailTemplates.autoReply.contact(data.fullName)
    await sendEmail({
      to: data.email,
      subject: autoReply.subject,
      html: autoReply.html,
      replyTo: EMAIL_CONFIG.replyTo.contact,
    })

    return NextResponse.json(
      { success: true, message: 'Message sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}
