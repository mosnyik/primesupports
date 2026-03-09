'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import type { Metadata } from 'next'

// export const metadata: Metadata = {
//   title: 'Terms of Service | Prime Supports & Care',
//   description: 'Terms of Service for Prime Supports & Care LLC website and services.',
// }

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-12 sm:py-20 bg-linear-to-b from-secondary/5 to-transparent">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Terms of Service
            </h1>
            <p className="subtitle-text text-lg">
              Please read these terms carefully before using our website
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <div className="space-y-8 text-foreground/80 font-body">
              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">1. Agreement to Terms</h2>
                <p>
                  By accessing and using the primesupports.com website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">2. Use License</h2>
                <p>
                  Permission is granted to temporarily download one copy of the materials (information or software) on the primesupports.com website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Modifying or copying the materials</li>
                  <li>Using the materials for any commercial purpose or for any public display</li>
                  <li>Attempting to decompile or reverse engineer any software contained on the website</li>
                  <li>Removing any copyright or other proprietary notations from the materials</li>
                  <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">3. Disclaimer</h2>
                <p>
                  The materials on the primesupports.com website are provided on an "as is" basis. Prime Supports & Care makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">4. Limitations</h2>
                <p>
                  In no event shall Prime Supports & Care or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption,) arising out of the use or inability to use the materials on the primesupports.com Internet site, even if Prime Supports & Care or a Prime Supports & Care authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">5. Accuracy of Materials</h2>
                <p>
                  The materials appearing on the primesupports.com website could include technical, typographical, or photographic errors. Prime Supports & Care does not warrant that any of the materials on the website are accurate, complete, or current. Prime Supports & Care may make changes to the materials contained on its website at any time without notice.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">6. Links</h2>
                <p>
                  Prime Supports & Care has not reviewed all of the sites linked to its Internet web site and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Prime Supports & Care of the site. Use of any such linked website is at the user's own risk.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">7. Modifications</h2>
                <p>
                  Prime Supports & Care may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">8. Contact Information</h2>
                <p>
                  If you have questions about these Terms of Service, please contact us:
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
