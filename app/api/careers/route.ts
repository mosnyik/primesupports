import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, emailTemplates, EMAIL_CONFIG } from '@/lib/email'

interface CareerApplicationData {
  fullName: string
  email: string
  phone?: string
  position: string
  message?: string
  resumeUrl?: string
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export async function POST(request: NextRequest) {
  try {
    const data: CareerApplicationData = await request.json()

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

    if (!data.position) {
      return NextResponse.json(
        { error: 'Position is required' },
        { status: 400 }
      )
    }

    // Generate email content
    const { subject, html } = emailTemplates.careerApplication(data)

    // Send notification email to HR team
    await sendEmail({
      to: EMAIL_CONFIG.to.careers,
      subject,
      html,
      replyTo: data.email,
    })

    // Send auto-reply to applicant
    const autoReply = emailTemplates.autoReply.careers(data.fullName, data.position)
    await sendEmail({
      to: data.email,
      subject: autoReply.subject,
      html: autoReply.html,
      replyTo: EMAIL_CONFIG.replyTo.careers,
    })

    return NextResponse.json(
      { success: true, message: 'Application submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Career application error:', error)
    return NextResponse.json(
      { error: 'Failed to submit application. Please try again.' },
      { status: 500 }
    )
  }
}
