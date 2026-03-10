import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Accessibility | Prime Supports & Care',
  description: 'Accessibility features and commitment at Prime Supports & Care LLC.',
}

export default function AccessibilityLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
