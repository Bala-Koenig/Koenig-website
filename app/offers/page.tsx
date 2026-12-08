'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SiteFooter from '@/components/SiteFooter'
import { ReferFriendButton } from '@/components/ReferFriendButton'

const OFFER_COURSES = [
  { title: 'PL-300T00: Design and Manage Analytics Solutions Using Power BI', href: 'https://www.koenig-solutions.com/microsoft-power-bi-certification-training-course' },
  { title: 'AB-620T00: Design and Build Integrated AI Agent Solutions in Copilot Studio', href: 'https://www.koenig-solutions.com/ai-agent-online-course' },
  { title: 'SC-300T00: Microsoft Identity and Access Administrator', href: 'https://www.koenig-solutions.com/sc-300-exam-training' },
  { title: 'Cybersecurity Foundation (PECB)', href: 'https://www.koenig-solutions.com/online-cyber-security-training' },
  { title: 'AWS Certified DevOps Engineer – Professional (DevOps Engineering on AWS)', href: 'https://www.koenig-solutions.com/aws-devops-certification-amazon-web-services-professional' },
  { title: 'AI-103T00: Develop AI apps and agents on Azure', href: 'https://www.koenig-solutions.com/ai-course-microsoft' },
  { title: 'AWS Certified Developer – Associate (Developing on AWS)', href: 'https://www.koenig-solutions.com/aws-certified-developer-associate-training' },
  { title: 'Certified Information Systems Auditor (CISA)', href: 'https://www.koenig-solutions.com/cisa-training-certification-course' },
  { title: 'Certified Information Systems Security Professional (CISSP)', href: 'https://www.koenig-solutions.com/cissp-certification-training-course' },
  { title: 'TOGAF® Enterprise Architecture Training Course - Combined Level 1 and 2', href: 'https://www.koenig-solutions.com/togaf-10-foundation-practitioner-language-course' },
  { title: 'ISO/IEC 42001 Lead Implementer (PECB)', href: 'https://www.koenig-solutions.com/iso-iec-42010-lead-implementer-certification-course' },
  { title: 'DP-600T00: Microsoft Fabric Analytics Engineer', href: 'https://www.koenig-solutions.com/data-analytics-online-training' },
  { title: 'Project Management Professional (PMP®) Certification Training (PMI)', href: 'https://www.koenig-solutions.com/pmp-certification-training' },
  { title: 'AZ-104T00-A: Microsoft Azure Administrator', href: 'https://www.koenig-solutions.com/microsoft-azure-administrator-training' },
  { title: 'Bootcamp for Certified Data Management Professional (CDMP)', href: 'https://www.koenig-solutions.com/certified-data-management-professional-cdmp-training' },
  { title: 'DevOps Engineering on AWS with JAM', href: 'https://www.koenig-solutions.com/devops-engineering-aws-jam-language-course' },
  { title: 'CRISC', href: 'https://www.koenig-solutions.com/crisc-risk-information-systems-control-certification-courses' },
  { title: 'AWS Security Essentials', href: 'https://www.koenig-solutions.com/security-essentials-aws-training-certification-course' },
  { title: 'ITIL V5 Foundation', href: 'https://www.koenig-solutions.com/itil-v5-certification' },
  { title: 'DP-700T00: Microsoft Fabric Data Engineer', href: 'https://www.koenig-solutions.com/azure-data-engineer-training' },
]

export default function OffersPage() {
  return (
    <div>
      <Navbar />

      {/* ── BREADCRUMB ───────────────────────────────────────────── */}
      <div className="border-b border-koenig-border bg-white px-4 py-3 lg:px-[50px]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs text-koenig-muted">
          <Link href="/" className="hover:text-koenig-blue">Home</Link>
          <span>/</span>
          <span className="text-koenig-dark">Offers</span>
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 py-10 text-center lg:px-[50px] sm:py-14" style={{ background: 'linear-gradient(135deg,#061e30 0%,#093148 50%,#062240 100%)' }}>
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: 'radial-gradient(circle at 80% 10%, rgba(6,148,209,0.25), transparent 55%)' }} />
        <div className="relative mx-auto max-w-3xl">
          <span className="mb-4 inline-block rounded-full border border-koenig-blue/40 bg-koenig-blue/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
            Current Offers
          </span>
          <h1 className="text-2xl font-extrabold text-white sm:text-4xl">Save 10% on Top Certification Courses</h1>
          <p className="mt-3 text-sm text-white/65 sm:text-base">
            Our standing discount on the certifications teams ask for most — Microsoft, AWS, security, and project management. Bookmark this page; it&apos;s updated whenever an offer changes.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-5 py-2 text-sm font-bold text-[#38bdf8]">
            Flat 10% OFF — all courses below
          </div>
        </div>
      </section>

      {/* ── REFER A FRIEND STRIP ─────────────────────────────────── */}
      <div className="bg-white px-4 md:px-8 lg:px-[50px]" style={{ paddingTop: '32px', paddingBottom: '8px' }}>
        <div
          className="mx-auto max-w-7xl"
          style={{ background: 'linear-gradient(135deg,#EBF8FE 0%,#F7FCFF 100%)', border: '1px solid rgba(6,148,209,0.18)', borderRadius: '1rem', padding: '18px 24px' }}
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-3 text-center sm:flex-row sm:justify-between sm:gap-5 sm:text-left">
            <div className="flex items-center gap-3">
              <div style={{ width: 36, height: 36, flexShrink: 0, borderRadius: '50%', background: 'rgba(6,148,209,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0694D1' }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
                </svg>
              </div>
              <div className="text-sm sm:whitespace-nowrap">
                <span className="font-bold text-koenig-dark">Know someone who&apos;d love this?</span>{' '}
                <span className="text-koenig-muted">Refer a friend — you both save 10% when they enroll.</span>
              </div>
            </div>
            <ReferFriendButton
              style={{
                flexShrink: 0,
                background: 'rgba(6,148,209,0.12)',
                color: '#0694D1',
                padding: '10px 18px',
                borderRadius: 10,
                fontSize: 13,
              }}
            />
          </div>
        </div>
      </div>

      {/* ── OFFER COURSES LIST ───────────────────────────────────── */}
      <section className="px-4 py-10 lg:px-[50px] sm:py-14" style={{ background: '#EEF2FB' }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 text-center">
            <h2 className="text-lg font-bold text-koenig-dark sm:text-xl">10% Off These Courses</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-koenig-muted">
              Enquire on any course below to lock in the discount for your batch.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-koenig-border bg-white">
            {OFFER_COURSES.map((c, i) => (
              <a
                key={c.href}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-koenig-light ${i !== OFFER_COURSES.length - 1 ? 'border-b border-koenig-border' : ''}`}
              >
                <span className="text-sm font-semibold text-koenig-dark group-hover:text-koenig-blue sm:text-[15px]">
                  {c.title}
                </span>
                <span className="flex flex-shrink-0 items-center gap-3">
                  <span className="rounded-full bg-[#0694D1]/10 px-3 py-1 text-xs font-bold text-[#0694D1]">10% OFF</span>
                  <svg className="hidden text-koenig-muted transition group-hover:translate-x-0.5 group-hover:text-koenig-blue sm:block" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
