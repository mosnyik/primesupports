import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, emailTemplates, EMAIL_CONFIG } from '@/lib/email'

interface TestimonialData {
  fullName: string
  email: string
  relationship: string
  testimonial: string
  rating?: number
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export async function POST(request: NextRequest) {
  try {
    const data: TestimonialData = await request.json()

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

    if (!data.relationship) {
      return NextResponse.json(
        { error: 'Relationship is required' },
        { status: 400 }
      )
    }

    if (!data.testimonial || data.testimonial.trim().length < 20) {
      return NextResponse.json(
        { error: 'Testimonial must be at least 20 characters' },
        { status: 400 }
      )
    }

    if (data.rating && (data.rating < 1 || data.rating > 5)) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    // Generate email content
    const { subject, html } = emailTemplates.testimonialSubmission(data)

    // Send notification email to team
    await sendEmail({
      to: EMAIL_CONFIG.to.contact,
      subject,
      html,
      replyTo: data.email,
    })

    // Send thank you email to user
    await sendEmail({
      to: data.email,
      subject: 'Thank You for Your Testimonial - Prime Supports & Care',
      html: `
        <h2>Thank You for Sharing Your Story!</h2>
        <p>Dear ${data.fullName},</p>
        <p>Thank you for taking the time to share your experience with Prime Supports & Care. Your feedback means the world to us and helps other families learn about our services.</p>
        <p>Our team will review your testimonial, and we may reach out if we'd like to feature it on our website.</p>
        <br />
        <p>Warm regards,</p>
        <p><strong>Prime Supports & Care Team</strong></p>
        <p><em>Where Support Meets Compassion</em></p>
      `,
      replyTo: EMAIL_CONFIG.replyTo.contact,
    })

    return NextResponse.json(
      { success: true, message: 'Testimonial submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Testimonial submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit testimonial. Please try again.' },
      { status: 500 }
    )
  }
}
