import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Prime Supports & Care',
  description: 'Privacy policy and data protection information for Prime Supports & Care LLC.',
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
