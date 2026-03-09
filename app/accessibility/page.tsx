'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import type { Metadata } from 'next'

// export const metadata: Metadata = {
//   title: 'Accessibility | Prime Supports & Care',
//   description: 'Accessibility features and commitment at Prime Supports & Care LLC.',
// }

export default function Accessibility() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-12 sm:py-20 bg-linear-to-b from-secondary/5 to-transparent">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Accessibility Commitment
            </h1>
            <p className="subtitle-text text-lg">
              We are committed to ensuring our website is accessible to all users
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <div className="space-y-8 text-foreground/80 font-body">
              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Our Commitment</h2>
                <p>
                  Prime Supports & Care is committed to providing a website that is accessible to the widest possible audience, regardless of their abilities. We strive to ensure that all users, including those with disabilities, can navigate and interact with our website effectively.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Web Standards</h2>
                <p>
                  Our website is designed and developed to conform to:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards</li>
                  <li>Americans with Disabilities Act (ADA) requirements</li>
                  <li>Current HTML and CSS web standards</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Accessibility Features</h2>
                <p>Our website includes the following accessibility features:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Clear, readable fonts and sufficient color contrast</li>
                  <li>Alternative text descriptions for all images</li>
                  <li>Keyboard navigation support</li>
                  <li>Descriptive headings and page structure</li>
                  <li>Form labels and instructions</li>
                  <li>Mobile-responsive design for various devices and screen sizes</li>
                  <li>Screen reader compatibility</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Browser and Assistive Technology Support</h2>
                <p>
                  Our website is compatible with the following assistive technologies and browsers:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>JAWS (Job Access With Speech)</li>
                  <li>NVDA (NonVisual Desktop Access)</li>
                  <li>VoiceOver (macOS and iOS)</li>
                  <li>Major modern browsers including Chrome, Firefox, Safari, and Edge</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Text Sizing and Navigation</h2>
                <p>
                  You can adjust the text size in your browser settings. All pages of our website are designed with responsive layouts that adapt to different screen sizes and zoom levels.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Known Limitations</h2>
                <p>
                  While we strive for full accessibility, some third-party content or embedded materials may have accessibility limitations beyond our control. We are working to minimize these issues.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Report Accessibility Issues</h2>
                <p>
                  If you experience any accessibility challenges or have suggestions for improvement, please contact us. We take your feedback seriously and will work to address any issues:
                </p>
                <ul className="space-y-2 mt-4">
                  <li>Email: info@primesupports.com</li>
                  <li>Phone: 917-455-5732</li>
                  <li>Address: 9107 Summit Way, Watchung, NJ</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Accessibility Statement Updates</h2>
                <p>
                  This accessibility statement is reviewed and updated regularly as we continue to improve the accessibility of our website. We are continuously working to enhance the user experience for all visitors.
                </p>
              </div>

              <div className="pt-8 border-t border-secondary/20">
                <p className="text-sm text-foreground/60">
                  Last Updated: March 2026
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
