// Shared option lists for the Refer a Client form (mirrors public/Refer-a-Client-form.pdf)

import { servicesData } from './services-data'

export const REFERRER_TYPES = [
  'Support Coordinator',
  'Family member',
  'Person needing support',
  'Other',
] as const

export const NJ_COUNTIES = [
  'Atlantic', 'Bergen', 'Burlington', 'Camden', 'Cape May', 'Cumberland', 'Essex',
  'Gloucester', 'Hudson', 'Hunterdon', 'Mercer', 'Middlesex', 'Monmouth', 'Morris',
  'Ocean', 'Passaic', 'Salem', 'Somerset', 'Sussex', 'Union', 'Warren',
] as const

export const DDD_OPTIONS = ['Yes', 'No', 'Not sure'] as const

export const PROGRAM_OPTIONS = ['Supports Program', 'CCP', 'Not sure'] as const

// Built from servicesData, so adding a service there adds it to the referral form automatically.
// Set `programNote` on a service in lib/services-data.ts to show a hint like "(CCP only)".
export const REFERRAL_SERVICES: { label: string; note?: string }[] = [
  ...servicesData.map((s) => ({ label: s.title, note: s.programNote })),
  { label: 'Not sure yet - please advise' },
]

export interface ReferralFormData {
  // 1. Referrer
  referrerName: string
  referrerPhone: string
  referrerEmail: string
  agencyName: string
  referrerType: string
  // 2. Person needing support
  clientName: string
  clientAge: string
  clientTown: string
  clientContact: string
  county: string
  dddEligible: string
  program: string
  // 3. Services
  services: string[]
  // 4. Support details
  hoursPerWeek: string
  startDate: string
  preferredSchedule: string
  language: string
  dspPreference: string
  supportNeeds: string
  // 5. Consent
  consent: boolean
  signature: string
  signedDate: string
}
