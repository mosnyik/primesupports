'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import type { Metadata } from 'next'

// export const metadata: Metadata = {
//   title: 'Privacy Policy | Prime Supports & Care',
//   description: 'Privacy policy and data protection information for Prime Supports & Care LLC.',
// }

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-12 sm:py-20 bg-linear-to-b from-secondary/5 to-transparent">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Privacy Policy
            </h1>
            <p className="subtitle-text text-lg">
              Your privacy and data protection are important to us
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <div className="space-y-8 text-foreground/80 font-body">
              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Introduction</h2>
                <p>
                  Prime Supports & Care LLC ("we", "our", or "us") operates the primesupports.com website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our website.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Information Collection and Use</h2>
                <p>
                  We collect several different types of information for various purposes to provide and improve our service to you.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Personal Information: Name, email address, phone number, and other contact details</li>
                  <li>Usage Data: Information about how you interact with our website</li>
                  <li>Device Information: Browser type, IP address, and device identifiers</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Use of Data</h2>
                <p>Prime Supports & Care uses the collected data for various purposes:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>To provide and maintain our website</li>
                  <li>To notify you about changes to our website</li>
                  <li>To respond to your inquiries and support requests</li>
                  <li>To monitor the usage of our website</li>
                  <li>To improve user experience</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Security of Data</h2>
                <p>
                  The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Changes to This Privacy Policy</h2>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "effective date" at the bottom of this page.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <ul className="space-y-2 mt-4">
                  <li>Email: info@primesupports.com</li>
                  <li>Phone: 917-455-5732</li>
                  <li>Address: 9107 Summit Way, Watchung, NJ</li>
                </ul>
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
