// Email configuration and utility functions
// Supports Resend, but can be adapted for SendGrid, Nodemailer, etc.

import type { ReferralFormData } from './referral-options'

export const EMAIL_CONFIG = {
  from: 'Prime Supports <noreply@primesupportsusa.com>',
  replyTo: {
    contact: 'contact@primesupportsusa.com',
    careers: 'careers@primesupportsusa.com',
    info: 'info@primesupportsusa.com',
  },
  to: {
    contact: 'contact@primesupportsusa.com',
    careers: 'careers@primesupportsusa.com',
    info: 'info@primesupportsusa.com',
  },
}

interface EmailOptions {
  to: string
  subject: string
  html: string
  replyTo?: string
}

export async function sendEmail({ to, subject, html, replyTo }: EmailOptions) {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured')
    throw new Error('Email service not configured')
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: EMAIL_CONFIG.from,
      to,
      subject,
      html,
      reply_to: replyTo,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('Email send failed:', error)
    throw new Error('Failed to send email')
  }

  return response.json()
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Email templates
export const emailTemplates = {
  contactForm: (data: {
    fullName: string
    email: string
    phone?: string
    subject: string
    message: string
    inquiryType?: string
  }) => ({
    subject: `New Contact Form Submission: ${data.subject}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>From:</strong> ${data.fullName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
      ${data.inquiryType ? `<p><strong>Inquiry Type:</strong> ${data.inquiryType}</p>` : ''}
      <p><strong>Subject:</strong> ${data.subject}</p>
      <hr />
      <h3>Message:</h3>
      <p>${data.message.replace(/\n/g, '<br>')}</p>
    `,
  }),

  requestCare: (data: {
    fullName: string
    email: string
    phone: string
    state: string
    serviceType: string
    careRecipient: string
    startDate?: string
    duration?: string
    message?: string
  }) => ({
    subject: `New Care Request from ${data.fullName}`,
    html: `
      <h2>New Care Request Submission</h2>

      <h3>Contact Information</h3>
      <p><strong>Name:</strong> ${data.fullName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>State:</strong> ${data.state}</p>

      <h3>Care Details</h3>
      <p><strong>Service Type:</strong> ${data.serviceType}</p>
      <p><strong>Care Recipient Relationship:</strong> ${data.careRecipient}</p>
      ${data.startDate ? `<p><strong>Preferred Start Date:</strong> ${data.startDate}</p>` : ''}
      ${data.duration ? `<p><strong>Duration:</strong> ${data.duration}</p>` : ''}

      ${data.message ? `
        <h3>Additional Information</h3>
        <p>${data.message.replace(/\n/g, '<br>')}</p>
      ` : ''}
    `,
  }),

  referral: (data: ReferralFormData) => {
    const row = (label: string, value?: string) =>
      value ? `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>` : ''
    return {
      subject: `New Client Referral: ${data.clientName} (from ${data.referrerName})`,
      html: `
        <h2>New Client Referral</h2>

        <h3>1. About the Referrer</h3>
        ${row('Name', data.referrerName)}
        ${row('Phone', data.referrerPhone)}
        ${row('Email', data.referrerEmail)}
        ${row('Agency', data.agencyName)}
        ${row('Referrer is a', data.referrerType)}

        <h3>2. About the Person Needing Support</h3>
        ${row('Name', data.clientName)}
        ${row('Age / DOB', data.clientAge)}
        ${row('Town / City', data.clientTown)}
        ${row('Best contact (them or guardian)', data.clientContact)}
        ${row('County', data.county)}
        ${row('DDD eligible', data.dddEligible)}
        ${row('Program', data.program)}

        <h3>3. Services Needed</h3>
        ${data.services.length
          ? `<ul>${data.services.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>`
          : '<p><em>None selected</em></p>'}

        <h3>4. Support Details</h3>
        ${row('Hours per week', data.hoursPerWeek)}
        ${row('Desired start date', data.startDate)}
        ${row('Preferred days/times', data.preferredSchedule)}
        ${row('Language', data.language)}
        ${row('DSP preference', data.dspPreference)}
        ${data.supportNeeds
          ? `<p><strong>Support needs:</strong><br>${escapeHtml(data.supportNeeds).replace(/\n/g, '<br>')}</p>`
          : ''}

        <h3>5. Consent</h3>
        <p><strong>Consent to contact:</strong> ${data.consent ? 'Yes' : 'No'}</p>
        ${row('Signature (typed)', data.signature)}
        ${row('Date', data.signedDate)}
      `,
    }
  },

  careerApplication: (data: {
    fullName: string
    email: string
    phone?: string
    position: string
    message?: string
    resumeUrl?: string
  }) => ({
    subject: `Job Application: ${data.position} - ${data.fullName}`,
    html: `
      <h2>New Job Application</h2>

      <h3>Position Applied For</h3>
      <p><strong>${data.position}</strong></p>

      <h3>Applicant Information</h3>
      <p><strong>Name:</strong> ${data.fullName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}

      ${data.resumeUrl ? `<p><strong>Resume:</strong> <a href="${data.resumeUrl}">View Resume</a></p>` : ''}

      ${data.message ? `
        <h3>Cover Letter / Additional Information</h3>
        <p>${data.message.replace(/\n/g, '<br>')}</p>
      ` : ''}
    `,
  }),

  testimonialSubmission: (data: {
    fullName: string
    email: string
    relationship: string
    testimonial: string
    rating?: number
  }) => ({
    subject: `New Testimonial Submission from ${data.fullName}`,
    html: `
      <h2>New Testimonial Submission</h2>

      <h3>Submitted By</h3>
      <p><strong>Name:</strong> ${data.fullName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Relationship:</strong> ${data.relationship}</p>
      ${data.rating ? `<p><strong>Rating:</strong> ${data.rating}/5</p>` : ''}

      <h3>Testimonial</h3>
      <blockquote style="border-left: 4px solid #c4a574; padding-left: 16px; margin: 16px 0;">
        <p>${data.testimonial.replace(/\n/g, '<br>')}</p>
      </blockquote>
    `,
  }),

  // Auto-reply templates for users
  autoReply: {
    contact: (name: string) => ({
      subject: 'Thank you for contacting Prime Supports & Care',
      html: `
        <h2>Thank You for Reaching Out!</h2>
        <p>Dear ${name},</p>
        <p>Thank you for contacting Prime Supports & Care. We have received your message and will respond within 24 hours.</p>
        <p>If you need immediate assistance, please call us at <strong>516-707-0503</strong>.</p>
        <br />
        <p>Warm regards,</p>
        <p><strong>Prime Supports & Care Team</strong></p>
        <p><em>Where Support Meets Compassion</em></p>
      `,
    }),

    requestCare: (name: string) => ({
      subject: 'Your Care Request Has Been Received - Prime Supports & Care',
      html: `
        <h2>Care Request Received</h2>
        <p>Dear ${name},</p>
        <p>Thank you for submitting a care request with Prime Supports & Care. Our team will review your request and contact you within 24 hours to discuss your needs.</p>
        <p>If you need immediate assistance, please call us at <strong>516-707-0503</strong>.</p>
        <br />
        <p>Warm regards,</p>
        <p><strong>Prime Supports & Care Team</strong></p>
        <p><em>Where Support Meets Compassion</em></p>
      `,
    }),

    referral: (name: string) => ({
      subject: 'Your Referral Has Been Received - Prime Supports & Care',
      html: `
        <h2>Referral Received</h2>
        <p>Dear ${escapeHtml(name)},</p>
        <p>Thank you for your referral to Prime Supports & Care. We will call you within 1 business day to confirm we can help and set up a first meeting.</p>
        <p>If you need to reach us sooner, please call <strong>516-707-0503</strong>.</p>
        <br />
        <p>Warm regards,</p>
        <p><strong>Prime Supports & Care Team</strong></p>
        <p><em>Where Support Meets Compassion</em></p>
      `,
    }),

    careers: (name: string, position: string) => ({
      subject: `Application Received: ${position} - Prime Supports & Care`,
      html: `
        <h2>Application Received</h2>
        <p>Dear ${name},</p>
        <p>Thank you for applying for the <strong>${position}</strong> position at Prime Supports & Care.</p>
        <p>We have received your application and will review it carefully. If your qualifications match our requirements, we will contact you to schedule an interview.</p>
        <br />
        <p>Warm regards,</p>
        <p><strong>Prime Supports & Care HR Team</strong></p>
      `,
    }),
  },
}
