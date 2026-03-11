import type { Metadata } from 'next'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Careers | Join Prime Supports Team',
  description: 'Join Prime Supports and make a difference in healthcare. We\'re hiring compassionate healthcare professionals nationwide. Competitive benefits, growth opportunities, and meaningful work.',
  keywords: 'careers, healthcare jobs, caregiving positions, employment, healthcare professionals, nursing jobs',
  openGraph: {
    title: 'Careers | Prime Supports',
    description: 'Join our team and make a difference in healthcare.',
    url: 'https://primesupportsusa.com/careers',
    type: 'website',
  },
}

// const positions = [
//   {
//     title: 'Certified Nursing Assistant (CNA)',
//     location: 'Multiple States',
//     type: 'Full-time / Part-time',
//     description: 'Provide personal care and assistance to clients under nursing supervision.',
//     requirements: ['CNA Certification', 'High School Diploma/GED', 'Background Check'],
//   },
//   {
//     title: 'Licensed Practical Nurse (LPN)',
//     location: 'Multiple States',
//     type: 'Full-time',
//     description: 'Deliver professional medical care and coordinate with healthcare providers.',
//     requirements: ['LPN License', 'Current CPR Certification', '2+ years experience'],
//   },
//   {
//     title: 'Registered Nurse (RN)',
//     location: 'Multiple States',
//     type: 'Full-time / Part-time',
//     description: 'Lead care teams and provide specialized medical support and oversight.',
//     requirements: ['RN License', 'BSN preferred', 'Clinical experience required'],
//   },
//   {
//     title: 'Home Health Aide',
//     location: 'Multiple States',
//     type: 'Full-time / Part-time',
//     description: 'Assist clients with daily living activities and provide companionship.',
//     requirements: ['HHA Certification', 'Reliability and compassion', 'Transportation'],
//   },
//   {
//     title: 'Care Coordinator',
//     location: 'Remote / Regional',
//     type: 'Full-time',
//     description: 'Coordinate care plans and manage client relationships and scheduling.',
//     requirements: ['Healthcare background', 'Administrative skills', 'Communication excellence'],
//   },
//   {
//     title: 'Regional Operations Manager',
//     location: 'Multiple States',
//     type: 'Full-time',
//     description: 'Lead regional teams and ensure quality care delivery across territories.',
//     requirements: ['Healthcare management experience', 'Leadership skills', 'Strategic planning'],
//   },
// ]
const positions = [
  {
    title: "Direct Support Professional (DSP)",
    location: "Multiple States",
    type: "Full-time / Part-time",
    description:
      "Provide direct personal care, community support, and daily living assistance to individuals with developmental disabilities.",
    requirements: [
      "High School Diploma/GED",
      "Background Check",
      "Compassion and reliability",
      "Communication skills",
    ],
  },
  {
    title: "Registered Behavioral Technician (RBT)",
    location: "Multiple States",
    type: "Full-time / Part-time",
    description:
      "Implement behavior change programs under supervision of behavior analysts. Collect data and support therapeutic interventions.",
    requirements: [
      "RBT Certification",
      "40-hour training completed",
      "Current CPR/BLS",
      "Background Check",
    ],
  },
  {
    title: "Behavioral Analyst (BA)",
    location: "Multiple States",
    type: "Full-time",
    description:
      "Analyze behavior patterns, develop intervention plans, and supervise behavioral technicians. Support skill development and behavioral goals.",
    requirements: [
      "Bachelor's degree in psychology or related field",
      "Behavioral analysis experience",
      "Leadership skills",
      "Certification preferred",
    ],
  },
  {
    title: "Board Certified Behavior Analyst (BCBA)",
    location: "Multiple States",
    type: "Full-time",
    description:
      "Lead behavior analysis team, design evidence-based intervention programs, and provide clinical oversight. Shape organizational standards.",
    requirements: [
      "BCBA Certification",
      "Master's degree preferred",
      "3+ years experience",
      "Supervision certification",
    ],
  },
  {
    title: "Certified Nursing Assistant (CNA)",
    location: "Multiple States",
    type: "Full-time / Part-time",
    description:
      "Provide personal care and assistance to clients under nursing supervision.",
    requirements: [
      "CNA Certification",
      "High School Diploma/GED",
      "Background Check",
    ],
  },
  {
    title: "Licensed Practical Nurse (LPN)",
    location: "Multiple States",
    type: "Full-time",
    description:
      "Deliver professional medical care and coordinate with healthcare providers.",
    requirements: [
      "LPN License",
      "Current CPR Certification",
      "2+ years experience",
    ],
  },
  {
    title: "Registered Nurse (RN)",
    location: "Multiple States",
    type: "Full-time / Part-time",
    description:
      "Lead care teams and provide specialized medical support and oversight.",
    requirements: [
      "RN License",
      "BSN preferred",
      "Clinical experience required",
    ],
  },
  {
    title: "Home Health Aide",
    location: "Multiple States",
    type: "Full-time / Part-time",
    description:
      "Assist clients with daily living activities and provide companionship.",
    requirements: [
      "HHA Certification",
      "Reliability and compassion",
      "Transportation",
    ],
  },
  {
    title: "Care Coordinator",
    location: "Remote / Regional",
    type: "Full-time",
    description:
      "Coordinate care plans and manage client relationships and scheduling.",
    requirements: [
      "Healthcare background",
      "Administrative skills",
      "Communication excellence",
    ],
  },
  {
    title: "Regional Operations Manager",
    location: "Multiple States",
    type: "Full-time",
    description:
      "Lead regional teams and ensure quality care delivery across territories.",
    requirements: [
      "Healthcare management experience",
      "Leadership skills",
      "Strategic planning",
    ],
  },
];
const benefits = [
  { title: 'Competitive Pay', description: 'Above-market compensation for healthcare professionals' },
  { title: 'Health Benefits', description: 'Comprehensive medical, dental, and vision coverage' },
  { title: 'Professional Development', description: 'Ongoing training and certification support' },
  { title: 'Career Growth', description: 'Clear advancement paths within our organization' },
  { title: 'Flexible Scheduling', description: 'Work-life balance with flexible scheduling options' },
  { title: 'Supportive Culture', description: 'Work with a compassionate, mission-driven team' },
]

export default function Careers() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-b from-secondary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-primary mb-6">
              Join Our Team
            </h1>
            <p className="subtitle-text text-xl">
              Make a difference in healthcare. Prime Supports is hiring
              compassionate healthcare professionals across all 50 states. Help
              us deliver premium care to families who need it most.
            </p>
          </div>
        </div>
      </section>

      {/* Why Work Here */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Why Join Prime Supports?
            </h2>
            <p className="subtitle-text text-lg">
              Be part of a mission to deliver exceptional healthcare while
              building your career.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-secondary/10 bg-secondary/15  p-8 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                  {benefit.title}
                </h3>
                <p className="text-foreground/70 font-body">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center pt-12 border-t border-secondary/10">
            <div>
              <h3 className="font-serif text-3xl font-bold text-primary mb-6">
                Our Culture
              </h3>
              <p className="text-foreground/70 font-body text-lg leading-relaxed mb-4">
                At Prime Supports, we believe that great healthcare starts with
                great people. Our team members are compassionate, dedicated
                professionals who genuinely care about the clients they serve.
              </p>
              <p className="text-foreground/70 font-body text-lg leading-relaxed mb-4">
                We foster a supportive environment where healthcare
                professionals can grow their skills, advance their careers, and
                make a real difference in people's lives. Every team member is
                valued and their contributions are recognized.
              </p>
              <p className="text-foreground/70 font-body text-lg leading-relaxed">
                Join us in our mission to deliver premium healthcare support
                across America.
              </p>
            </div>

            <div className="relative h-80 rounded-3xl premium-shadow overflow-hidden">
              <Image
                src="/employment-support.jpg"
                alt="Build Your Career"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="font-serif text-white font-semibold text-2xl text-center">
                  Build Your Career With Us
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Open Positions
            </h2>
            <p className="subtitle-text text-lg">
              We're actively hiring across all departments and regions. Apply
              today to join our team.
            </p>
          </div>

          <div className="space-y-6">
            {positions.map((position, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-secondary/10 bg-secondary/15  p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="grid sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-primary">
                      {position.title}
                    </h3>
                  </div>
                  <div className="text-sm text-foreground/60 font-body sm:text-right">
                    <p className="font-medium">{position.location}</p>
                    <p>{position.type}</p>
                  </div>
                </div>

                <p className="text-foreground/70 font-body mb-4">
                  {position.description}
                </p>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-primary mb-2">
                    Requirements:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {position.requirements.map((req, ridx) => (
                      <span
                        key={ridx}
                        className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`mailto:careers@primesupportsusa.com?subject=Application for ${position.title}`}
                  className="inline-block px-6 py-2 bg-secondary text-white rounded-lg hover:bg-primary transition-all duration-300 font-body font-medium text-sm"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 pt-12 border-t border-secondary/10">
            <p className="text-foreground/60 font-body mb-4">
              Don't see a position that fits? We're always interested in
              qualified healthcare professionals.
            </p>
            <Link
              href="mailto:careers@primesupportsusa.com"
              className="inline-block px-6 py-2 border-2 border-secondary text-secondary hover:bg-secondary hover:text-white rounded-lg transition-all duration-300 font-body font-medium"
            >
              Submit Your Resume
            </Link>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="relative py-20 sm:py-28 bg-primary/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">
              Our Hiring Process
            </h2>
            <p className="subtitle-text text-lg">
              Simple, transparent, and efficient. Here's what to expect.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Application",
                desc: "Submit your resume and application",
              },
              {
                step: "2",
                title: "Review",
                desc: "We'll review your qualifications",
              },
              {
                step: "3",
                title: "Interview",
                desc: "Phone or video interview with team",
              },
              {
                step: "4",
                title: "Onboard",
                desc: "Join our Prime Supports family",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="rounded-2xl border-2 border-secondary bg-secondary/15  p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-white font-serif font-bold mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-primary mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-foreground/60 font-body">
                    {item.desc}
                  </p>
                </div>

                {idx < 3 && (
                  <div className="hidden md:block absolute top-12 -right-6 w-12 h-1 bg-linear-to-r from-secondary to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 bg-linear-to-r from-secondary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="subtitle-text text-lg mb-8 max-w-2xl mx-auto">
            Apply today and become part of the team delivering premium
            healthcare support across America.
          </p>

          <Link
            href="mailto:careers@primesupportsusa.com"
            className="inline-block px-8 py-3 bg-secondary text-white rounded-lg hover:bg-primary transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl"
          >
            Apply Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
