import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Prime Supports & Care',
  description: 'Terms of Service for Prime Supports & Care LLC website and services.',
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
