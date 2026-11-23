import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Refer a Client | Prime Supports & Care',
  description:
    'Refer yourself or someone else for DDD-funded support services anywhere in New Jersey. Support Coordinators, families and individuals welcome.',
  keywords: 'refer a client, referral form, support coordinator referral, DDD services New Jersey',
  openGraph: {
    title: 'Refer a Client | Prime Supports & Care',
    description: 'Refer yourself or someone else for support. We call back within 1 business day.',
    url: 'https://primesupportsusa.com/referral',
    type: 'website',
  },
}

export default function ReferralLayout({ children }: { children: React.ReactNode }) {
  return children
}
