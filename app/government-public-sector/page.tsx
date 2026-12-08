'use client'
import { useState, useRef, useEffect, useCallback, Suspense, type ReactNode } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import SiteFooter from '@/components/SiteFooter'
import { RequestInfoModal } from '@/components/RequestInfoModal'
import { RequestInfoForm } from '@/components/RequestInfoForm'
import { SaveCourseButton } from '@/components/SaveCourseButton'

const EXT = 'https://www.koenig-solutions.com'

/* ── Data (role-based pathways, built from real Koenig Solutions courses) ── */

type Step = { code?: string; title: string; level?: string; duration: string; price?: string; priceNote?: string; trained?: string; popular?: boolean; href: string; vendor?: string }
type SubCategory = { key: string; label: string; count: number; steps: Step[] }
type Tab = { key: string; audience: string; icon: ReactNode; subcategories: SubCategory[] }

const ICONS = {
  leaders: <path strokeLinecap="round" strokeLinejoin="round" d="M3 18h18M5 18V9l3 2 4-5 4 5 3-2v9M5 18a2 2 0 002 2h10a2 2 0 002-2" />,
  everyone: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m5-2.13a4 4 0 100-8 4 4 0 000 8zm6 1.13a4 4 0 100-8" />,
  governance: <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9.5 12.5l1.8 1.8 3.2-3.6" />,
  technical: <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 8L5 12l4.5 4M14.5 8L19 12l-4.5 4" />,
  dataScience: <><path strokeLinecap="round" strokeLinejoin="round" d="M5 20V12M12 20V6M19 20v-8" /><path strokeLinecap="round" d="M3 20h18" /></>,
  bizFunctions: <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zM8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18" />,
  industries: <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V11l5 3v-3l5 3v-3l5 3v7H3zM7 21v-4M12 21v-4M17 21v-4" />,
  security: <><path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><rect x="9.5" y="11" width="5" height="4" rx="1" /><path strokeLinecap="round" d="M10.5 11V9.5a1.5 1.5 0 013 0V11" /></>,
  specialist: <><rect x="7" y="7" width="10" height="10" rx="1.5" /><path strokeLinecap="round" d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" /></>,
}

/* Dummy placeholder courses — real course data to be supplied directly by the dev team per sub-category */
function dummySteps(label: string, count: number): Step[] {
  const shown = Math.min(count, 13)
  const levels = ['Beginner', 'Intermediate', 'Advanced', 'Foundation']
  const durations = ['1 Day · 8 Hrs', '2 Days · 16 Hrs', '3 Days · 24 Hrs', '1 Day · 4 Hrs']
  const prices = ['INR 30,000', 'INR 40,000', 'INR 50,000', 'INR 60,000']
  const trainedCounts = ['250+', '180+', '95+', '60+']
  const vendors = ['Microsoft', 'AWS', 'Google Cloud', 'IBM']
  return Array.from({ length: shown }, (_, i) => ({
    code: `XX-${100 + i}`,
    title: `${label} — Course ${i + 1}`,
    level: levels[i % levels.length],
    duration: durations[i % durations.length],
    price: prices[i % prices.length],
    priceNote: 'Public Batch',
    trained: trainedCounts[i % trainedCounts.length],
    popular: i === 0,
    href: '#',
    vendor: vendors[i % vendors.length],
  }))
}
function sub(key: string, label: string, count: number): SubCategory {
  return { key, label, count, steps: dummySteps(label, count) }
}

function CountUp({ end, suffix = '', duration = 1800, active }: { end: number; suffix?: string; duration?: number; active: boolean }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    setVal(0)
    const startTime = Date.now()
    let raf: number
    const tick = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(eased * end))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end, duration, active])
  return <>{val}{suffix}</>
}

const GOV_STATS = [
  { end: 33, suffix: '+', label: 'years', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.2 21 12 17.27 5.8 21 7 14.14l-5-4.87 7.1-1.01L12 2z" /> },
  { end: 195, suffix: '+', label: 'countries', icon: <><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9s1.3-6.5 3.8-9z" /></> },
  { end: 1, suffix: 'M+', label: 'professionals trained', icon: <><circle cx="9" cy="8" r="3" /><path strokeLinecap="round" strokeLinejoin="round" d="M3 20a6 6 0 0112 0M16 8.5a3 3 0 110 5.5M21 20a5.5 5.5 0 00-5-5.5" /></> },
  { end: 50, suffix: '+', label: 'vendor partners', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zM8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18" /> },
  { end: 94, suffix: '%', label: 'first-attempt pass rate', icon: <><path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" /></> },
]

const TRUST_LOGOS = [
  { name: 'Google', img: 'google.png' },
  { name: 'Microsoft', img: 'ms.png' },
  { name: 'Adobe', img: 'adobe.png' },
  { name: 'Dell', img: 'dell.png' },
  { name: 'HP', img: 'hp.png' },
  { name: 'Infosys', img: 'infosys.png' },
  { name: 'TCS', img: 'TCS.png' },
  { name: 'Wipro', img: 'wipro.png' },
  { name: 'HCL Technologies', img: 'hcl-technologies.png' },
  { name: 'Cognizant', img: 'cts.png' },
  { name: 'EY', img: 'EY.png' },
  { name: 'PwC', img: 'pwc.png' },
  { name: 'McKinsey & Company', img: 'mcKinsey-and-company.png' },
  { name: 'Bain & Company', img: 'Bain-and-Company.png' },
  { name: 'HSBC', img: 'hsbc.png' },
  { name: 'Shell', img: 'shell 1.png' },
  { name: 'Chevron', img: 'chevron.png' },
  { name: 'Saudi Aramco', img: 'aramco.png' },
  { name: 'Bharat Petroleum', img: 'Bharat-Petroleum.png' },
  { name: 'GE', img: 'ge.png' },
  { name: 'Fujifilm', img: 'fuji.png' },
  { name: 'DHL', img: 'dhl.png' },
  { name: 'Emirates', img: 'Emirates.png' },
  { name: 'NTT', img: 'NTT.png' },
  { name: 'NHS', img: 'NHS.png' },
  { name: 'United Nations', img: 'united-nations.png' },
  { name: 'Capgemini', img: 'capeg.png' },
]

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Foundation']
const DURATION_OPTS = [
  { key: '4', label: '4 hrs', sub: '½ day' },
  { key: '8', label: '8 hrs', sub: '1 day' },
  { key: '16', label: '16 hrs', sub: '2 days' },
  { key: '24', label: '24 hrs', sub: '3 days' },
  { key: '32', label: '32 hrs', sub: '4 days' },
  { key: 'more', label: 'More', sub: '5+ days' },
]
function durationBucket(duration: string): string {
  const m = duration.match(/(\d+)\s*Hrs/i)
  const hrs = m ? parseInt(m[1], 10) : 0
  if (hrs <= 4) return '4'
  if (hrs <= 8) return '8'
  if (hrs <= 16) return '16'
  if (hrs <= 24) return '24'
  if (hrs <= 32) return '32'
  return 'more'
}

const TABS: Tab[] = [
  {
    key: 'leaders',
    audience: 'Leadership & Programme Management',
    icon: ICONS.leaders,
    subcategories: [
      sub('digital-transformation', 'Digital Transformation Leadership', 13),
      sub('pmo', 'Project, Programme & PMO Leadership', 10),
      sub('change-mgmt', 'Change Management for Public Sector', 8),
      sub('csuite', 'Executive & C-Suite Briefings', 6),
      sub('agile-delivery', 'Agile & Delivery Leadership', 5),
    ],
  },
  {
    key: 'everyone',
    audience: 'Digital Skills for All Staff',
    icon: ICONS.everyone,
    subcategories: [
      sub('m365', 'Microsoft 365 for Government Teams', 22),
      sub('productivity', 'Productivity & Collaboration Tools', 18),
      sub('digital-literacy', 'Digital Literacy Foundations', 10),
    ],
  },
  {
    key: 'governance',
    audience: 'Governance, Risk & Compliance',
    icon: ICONS.governance,
    subcategories: [
      sub('info-security-standards', 'Information Security Standards (ISO 27001, NIST)', 16),
      sub('data-protection', 'Data Protection & Privacy (GDPR)', 11),
      sub('it-audit', 'IT Governance & Audit', 7),
    ],
  },
  {
    key: 'technical',
    audience: 'Cloud & Infrastructure',
    icon: ICONS.technical,
    subcategories: [
      sub('azure-gov', 'Microsoft Azure for Government', 28),
      sub('aws-govcloud', 'AWS GovCloud & Public Sector', 24),
      sub('hybrid-infra', 'Hybrid & On-Prem Infrastructure', 15),
      sub('networking', 'Networking & Systems Administration', 14),
    ],
  },
  {
    key: 'data-science',
    audience: 'Data, Analytics & AI',
    icon: ICONS.dataScience,
    subcategories: [
      sub('data-analytics', 'Data Analytics & BI', 20),
      sub('ai-automation', 'AI & Automation for Public Services', 16),
      sub('data-eng', 'Data Engineering', 12),
      sub('python-toolkits', 'Python & Data Toolkits', 6),
    ],
  },
  {
    key: 'business-functions',
    audience: 'Operations & Business Functions',
    icon: ICONS.bizFunctions,
    subcategories: [
      sub('finance-audit', 'Finance & Audit', 12),
      sub('procurement', 'Procurement & Contract Management', 9),
      sub('hr-workforce', 'HR & Workforce Development', 8),
      sub('comms-engagement', 'Communications & Citizen Engagement', 5),
    ],
  },
  {
    key: 'industries',
    audience: 'Sector-Specific Programmes',
    icon: ICONS.industries,
    subcategories: [
      sub('defence', 'Defence & Security-Cleared Training', 11),
      sub('healthcare-it', 'Healthcare & Public Health IT', 9),
      sub('local-gov', 'Local Government & Municipal Services', 7),
      sub('education-sector', 'Education Sector Training', 5),
    ],
  },
  {
    key: 'security-testing',
    audience: 'Cybersecurity & Critical Infrastructure',
    icon: ICONS.security,
    subcategories: [
      sub('ethical-hacking', 'Ethical Hacking & Penetration Testing', 18),
      sub('soc', 'Security Operations (SOC)', 14),
      sub('critical-infra', 'Critical Infrastructure Protection', 8),
      sub('incident-response', 'Incident Response & Digital Forensics', 7),
    ],
  },
  {
    key: 'specialist',
    audience: 'Specialist & Legacy Systems',
    icon: ICONS.specialist,
    subcategories: [
      sub('enterprise-platforms', 'Enterprise Platforms (SAP / Oracle)', 10),
      sub('legacy-modernisation', 'Legacy System Modernisation', 7),
      sub('edge-iot', 'Edge & IoT for Public Infrastructure', 4),
    ],
  },
]

function StepCard({ step, bonus, onEnquire }: { step: Step; index: number; bonus?: boolean; onEnquire: (step: Step) => void }) {
  const external = step.href.startsWith('http')
  const titleRef = useRef<HTMLParagraphElement>(null)
  const [showTip, setShowTip] = useState(false)
  return (
    <div
      style={{
        background: '#fff',
        border: bonus ? '1.5px solid rgba(251,191,36,0.35)' : '1.5px solid rgba(6,148,209,0.12)',
        borderRadius: 14,
        padding: '16px 16px 14px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'visible',
        minHeight: 250,
        boxShadow: '0 2px 10px rgba(6,148,209,0.07)',
        transition: 'box-shadow 0.25s ease, transform 0.2s ease',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.boxShadow = '0 8px 32px rgba(6,148,209,0.18), 0 2px 8px rgba(0,0,0,0.06)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.boxShadow = '0 2px 10px rgba(6,148,209,0.07)'
      }}
    >
      {/* Popular — top-right corner ribbon */}
      {step.popular && (
        <span style={{ position: 'absolute', top: 0, right: 0, display: 'inline-flex', alignItems: 'center', gap: 4, height: 20, fontSize: 9, fontWeight: 800, letterSpacing: '0.5px', textTransform: 'uppercase', padding: '0 10px 0 8px', borderRadius: '0 14px 0 10px', background: bonus ? '#fff7ed' : 'rgba(6,148,209,0.08)', border: bonus ? '1px solid #fbbf24' : '1px solid rgba(6,148,209,0.3)', color: bonus ? '#b45309' : '#0694D1', zIndex: 2 }}>
          <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2c0 0-5.5 6-5.5 10.5a5.5 5.5 0 0 0 11 0C17.5 8 12 2 12 2zm0 14a3 3 0 0 1-3-3c0-2.5 3-6 3-6s3 3.5 3 6a3 3 0 0 1-3 3z" /></svg>
          Popular
        </span>
      )}

      {/* Level — floating pill + save toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: -8, marginBottom: 6 }}>
        {step.level && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 9, fontWeight: 800, letterSpacing: '0.6px', textTransform: 'uppercase', padding: '4px 10px', borderRadius: 20, background: '#F1F4F8', border: '1px solid #E1E7EE', color: '#4a5568' }}>
            <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></svg>
            {step.level}
          </span>
        )}
        <SaveCourseButton courseId={step.code ?? step.title} courseTitle={step.title} size={22} />
      </div>

      {/* Title — with hover tooltip showing the full name when truncated */}
      <div
        style={{ position: 'relative' }}
        onMouseEnter={() => {
          const el = titleRef.current
          if (el && el.scrollHeight > el.clientHeight) setShowTip(true)
        }}
        onMouseLeave={() => setShowTip(false)}
      >
        <p
          ref={titleRef}
          style={{ fontSize: 14, fontWeight: 800, color: '#071e2e', lineHeight: 1.4, letterSpacing: '-0.01em', marginTop: 10, marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: 59 }}
        >
          {step.title}
        </p>
        {showTip && (
          <div
            role="tooltip"
            style={{ position: 'absolute', bottom: 'calc(100% + 8px)', left: 0, zIndex: 100, background: '#071e2e', color: '#fff', fontSize: 12, fontWeight: 600, lineHeight: 1.5, padding: '8px 12px', borderRadius: 8, border: '1px solid rgba(6,148,209,0.35)', boxShadow: '0 8px 24px rgba(0,0,0,0.3)', maxWidth: 260, whiteSpace: 'normal', pointerEvents: 'none' }}
          >
            {step.title}
            <span style={{ position: 'absolute', top: '100%', left: 16, width: 0, height: 0, border: '5px solid transparent', borderTopColor: '#071e2e' }} />
          </div>
        )}
      </div>

      {/* Download course outline */}
      <a
        href={step.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="hover:underline"
        style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: '#0694D1', marginBottom: 10 }}
      >
        <svg aria-hidden="true" focusable="false" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
        Download Course Outline
      </a>

      {/* Code + duration */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10, flexWrap: 'wrap' }}>
        {step.code && (
          <span style={{ display: 'inline-block', fontSize: 12, fontFamily: 'monospace', color: '#4a6275', background: '#f0f4f8', border: '1px solid #dde8f0', padding: '3px 8px', borderRadius: 6, fontWeight: 600 }}>
            {step.code}
          </span>
        )}
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 500, color: '#7a93a8' }}>
          <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
          {step.duration}
        </span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Divider */}
      <div style={{ height: 1, background: '#eef2f6' }} />

      {/* Enrolled + rating + price */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '10px 0 12px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {step.trained && (
            <>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 600, color: '#4a6375' }}>
                <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.5}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>
                {step.trained}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, fontWeight: 700, color: '#d97706' }}>
                <span style={{ fontSize: 10 }}>★</span>4.8
              </span>
            </>
          )}
        </span>
        {step.price && <span style={{ marginLeft: 'auto', fontSize: 16, fontWeight: 800, color: '#071e2e', letterSpacing: '-0.2px', whiteSpace: 'nowrap' }}>{step.price}</span>}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 7 }}>
        <a
          href={step.href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="hover:bg-[rgba(9,49,72,0.06)]"
          style={{ flex: 1, textAlign: 'center', padding: '6px 8px', borderRadius: 8, fontSize: 10.5, fontWeight: 700, border: '1.5px solid #093148', color: '#093148', background: '#fff', whiteSpace: 'nowrap' }}
        >
          View Course
        </a>
        <button
          type="button"
          onClick={() => onEnquire(step)}
          className="hover:brightness-125"
          style={{ flex: 1, textAlign: 'center', padding: '6px 8px', borderRadius: 8, fontSize: 10.5, fontWeight: 700, color: '#fff', background: 'linear-gradient(135deg, #093148 0%, #0d5280 100%)', boxShadow: '0 2px 8px rgba(9,49,72,0.3)', whiteSpace: 'nowrap', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          Enquire now
        </button>
      </div>
    </div>
  )
}

/* Animated hub-and-spoke graphic for the hero: central government building/shield hub connected to the 8 sector training tracks */
function GovHubSpokeGraphic() {
  const GOV_ICONS: Record<string, ReactNode> = {
    building: <path strokeLinecap="round" strokeLinejoin="round" d="M4 10l8-6 8 6M5 10v8M19 10v8M5 18h14M8 10v8M11.5 10v8M15 10v8" />,
    mapPin: <><path strokeLinecap="round" strokeLinejoin="round" d="M20 10c0 6.5-8 12-8 12s-8-5.5-8-12a8 8 0 1116 0z" /><circle cx="12" cy="10" r="2.5" /></>,
    shieldCheck: <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9.5 12.5l1.8 1.8 3.2-3.6" />,
    scales: <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M4 20h16M4 7h16M7 7l-3 6a3 3 0 006 0zM20 7l-3 6a3 3 0 006 0z" />,
    users: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m5-2.13a4 4 0 100-8 4 4 0 000 8zm6 1.13a4 4 0 100-8" />,
    file: <path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M8 13h8M8 17h8" />,
    lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 018 0v4" /></>,
    alertTriangle: <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L1 21h22L12 2zM12 9v5M12 17.5h.01" />,
  }
  const NODES: { key: string; label: string; icon: ReactNode }[] = [
    { key: 'central', label: 'Central Agencies', icon: GOV_ICONS.building },
    { key: 'state-local', label: 'State & Local', icon: GOV_ICONS.mapPin },
    { key: 'defence', label: 'Defence & Security', icon: GOV_ICONS.shieldCheck },
    { key: 'regulators', label: 'Regulators', icon: GOV_ICONS.scales },
    { key: 'public-bodies', label: 'Public Bodies', icon: GOV_ICONS.users },
    { key: 'procurement', label: 'Procurement', icon: GOV_ICONS.file },
    { key: 'cybersecurity', label: 'Cybersecurity', icon: GOV_ICONS.lock },
    { key: 'resilience', label: 'Disaster & Resilience', icon: GOV_ICONS.alertTriangle },
  ]
  const CX = 240
  const CY = 240
  const RN = 168
  const NODE_R = 25
  const positions = NODES.map((n, i) => {
    const angle = ((-90 + i * (360 / NODES.length)) * Math.PI) / 180
    return { ...n, x: CX + RN * Math.cos(angle), y: CY + RN * Math.sin(angle) }
  })
  return (
    <div className="relative mx-auto lg:mx-0 lg:ml-auto" style={{ maxWidth: 420, width: '100%' }}>
        <style>{`
          @keyframes govHubBreathe { 0%, 100% { opacity: 0.55; transform: scale(1); } 50% { opacity: 0.9; transform: scale(1.1); } }
          @keyframes govHubRing { 0% { r: 66; opacity: 0.5; } 100% { r: 112; opacity: 0; } }
          @keyframes govDotPulse { 0%, 100% { opacity: 0.55; transform: scale(1); } 50% { opacity: 1; transform: scale(1.7); } }
          .gov-hub-glow { transform-box: fill-box; transform-origin: center; animation: govHubBreathe 3.2s ease-in-out infinite; }
          .gov-hub-ring { transform-box: fill-box; transform-origin: center; animation: govHubRing 2.4s ease-out infinite; }
          .gov-spoke-dot { transform-box: fill-box; transform-origin: center; animation: govDotPulse 1.8s ease-in-out infinite; }
        `}</style>
        <svg viewBox="0 0 480 480" style={{ width: '100%', height: 'auto', position: 'relative', zIndex: 1, display: 'block' }}>
          <defs>
            <pattern id="govGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="rgba(56,189,248,0.08)" strokeWidth={1} />
            </pattern>
            <radialGradient id="govHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.55)" />
              <stop offset="100%" stopColor="rgba(34,211,238,0)" />
            </radialGradient>
            <linearGradient id="govHubCenterFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0b4a73" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="480" height="480" fill="url(#govGrid)" />
          <circle cx={CX} cy={CY} r={210} fill="none" stroke="rgba(56,189,248,0.25)" strokeWidth={1} strokeDasharray="4 6" />
          <circle cx={CX} cy={CY} r={130} fill="none" stroke="rgba(56,189,248,0.2)" strokeWidth={1} />
          <circle className="gov-hub-glow" cx={CX} cy={CY} r={126} fill="url(#govHubGlow)" />
          <circle className="gov-hub-ring" cx={CX} cy={CY} r={66} fill="none" stroke="#22d3ee" strokeWidth={1.5} />
          {positions.map((p, i) => {
            const midX = CX + (p.x - CX) * 0.55
            const midY = CY + (p.y - CY) * 0.55
            return (
              <g key={`line-${p.key}`}>
                <line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke="#38bdf8" strokeWidth={1.5} strokeOpacity={0.5} />
                <circle className="gov-spoke-dot" cx={midX} cy={midY} r={3.5} fill="#22d3ee" style={{ animationDelay: `${i * 0.15}s` }} />
              </g>
            )
          })}
          <circle cx={CX} cy={CY} r={66} fill="url(#govHubCenterFill)" stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
          <rect x={CX - 25} y={CY - 25} width={50} height={50} rx={10} fill="#04101f" />
          <svg x={CX - 16} y={CY - 16} width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8}>{GOV_ICONS.building}</svg>
          {positions.map((p) => (
            <g key={`node-${p.key}`}>
              <circle cx={p.x} cy={p.y} r={NODE_R} fill="#04101f" stroke="#22d3ee" strokeWidth={1.8} />
              <svg x={p.x - 9} y={p.y - 9} width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth={1.8}>{p.icon}</svg>
              <text x={p.x} y={p.y + NODE_R + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill="rgba(255,255,255,0.88)">{p.label}</text>
            </g>
          ))}
        </svg>
    </div>
  )
}

/* Decorative banner illustrations for the "related pages" cards — a small abstract scene per
   destination instead of a flat icon-in-a-circle. */
function RelatedPageBanner({ variant }: { variant: 'enterprise' | 'it' | 'ai' }) {
  if (variant === 'enterprise') {
    return (
      <svg viewBox="0 0 400 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rpEntBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a2540" /><stop offset="100%" stopColor="#0f3a5c" />
          </linearGradient>
          <linearGradient id="rpEntBadge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" /><stop offset="100%" stopColor="#0694D1" />
          </linearGradient>
        </defs>
        <rect width="400" height="160" fill="url(#rpEntBg)" />
        <circle cx="340" cy="20" r="80" fill="#38bdf8" opacity="0.12" />
        {/* skyline silhouette */}
        <g fill="#ffffff" opacity="0.08">
          <rect x="20" y="95" width="26" height="65" rx="2" />
          <rect x="52" y="70" width="30" height="90" rx="2" />
          <rect x="88" y="105" width="22" height="55" rx="2" />
        </g>
        {/* windows */}
        <g fill="#38bdf8" opacity="0.35">
          {[0, 1, 2].map(r => [0, 1].map(c => (
            <rect key={`${r}-${c}`} x={58 + c * 10} y={80 + r * 14} width="6" height="8" rx="1" />
          )))}
        </g>
        {/* briefcase badge */}
        <rect x="165" y="48" width="64" height="64" rx="18" fill="url(#rpEntBadge)" />
        <g transform="translate(180,62)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="0" y="8" width="34" height="24" rx="3" />
          <path d="M11 8V5a3 3 0 013-3h6a3 3 0 013 3v3" />
          <path d="M0 18h34" />
        </g>
        {/* shield check overlap */}
        <circle cx="236" cy="100" r="18" fill="#0d1b2a" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M236 92l6 2.4v4.8c0 3.6-2.7 6.6-6 7.2-3.3-0.6-6-3.6-6-7.2v-4.8z" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M233 100l2 2 4-4.4" stroke="#38bdf8" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (variant === 'it') {
    return (
      <svg viewBox="0 0 400 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rpItBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#072d44" /><stop offset="100%" stopColor="#0a3d5c" />
          </linearGradient>
          <linearGradient id="rpItBadge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4dd0e8" /><stop offset="100%" stopColor="#076D9D" />
          </linearGradient>
        </defs>
        <rect width="400" height="160" fill="url(#rpItBg)" />
        <circle cx="60" cy="140" r="90" fill="#4dd0e8" opacity="0.10" />
        {/* network lines */}
        <g stroke="#4dd0e8" strokeWidth="1.3" opacity="0.4">
          <line x1="40" y1="30" x2="150" y2="70" /><line x1="150" y1="70" x2="90" y2="130" />
          <line x1="150" y1="70" x2="250" y2="45" /><line x1="250" y1="45" x2="340" y2="90" />
          <line x1="250" y1="45" x2="300" y2="125" /><line x1="90" y1="130" x2="340" y2="90" />
        </g>
        <g fill="#4dd0e8">
          <circle cx="40" cy="30" r="4" /><circle cx="150" cy="70" r="4" /><circle cx="90" cy="130" r="4" />
          <circle cx="250" cy="45" r="4" /><circle cx="340" cy="90" r="4" /><circle cx="300" cy="125" r="4" />
        </g>
        {/* code-brackets badge */}
        <rect x="168" y="48" width="64" height="64" rx="18" fill="url(#rpItBadge)" />
        <g transform="translate(182,66)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 0L2 14l9 14" /><path d="M25 0l9 14-9 14" />
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 400 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="rpAiGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" /><stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rpAiBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#062240" /><stop offset="100%" stopColor="#093148" />
        </linearGradient>
        <linearGradient id="rpAiBadge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9" /><stop offset="100%" stopColor="#0891b2" />
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#rpAiBg)" />
      <circle cx="200" cy="80" r="70" fill="url(#rpAiGlow)" />
      {/* constellation */}
      <g stroke="#67e8f9" strokeWidth="1.3" opacity="0.5">
        <line x1="200" y1="80" x2="110" y2="35" /><line x1="200" y1="80" x2="290" y2="35" />
        <line x1="200" y1="80" x2="95" y2="120" /><line x1="200" y1="80" x2="305" y2="120" />
        <line x1="200" y1="80" x2="200" y2="20" />
      </g>
      <g fill="#67e8f9">
        <circle cx="110" cy="35" r="3.5" /><circle cx="290" cy="35" r="3.5" />
        <circle cx="95" cy="120" r="3.5" /><circle cx="305" cy="120" r="3.5" /><circle cx="200" cy="20" r="3.5" />
      </g>
      {/* mortarboard badge */}
      <rect x="168" y="48" width="64" height="64" rx="18" fill="url(#rpAiBadge)" />
      <g transform="translate(179,65)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 0L0 10l21 10 21-10z" />
        <path d="M7 14.5V22c0 2.2 6.3 4 14 4s14-1.8 14-4v-7.5" />
        <path d="M39 10v10" />
      </g>
    </svg>
  )
}

const RELATED_PAGES = [
  {
    title: 'Enterprise Training',
    desc: "Koenig's full enterprise training programme, including security-cleared, compliance-driven tracks for public sector and defence organisations.",
    href: '/enterprise',
    banner: 'enterprise' as const,
  },
  {
    title: 'Corporate IT Training Courses',
    desc: "Browse Koenig's full IT training catalogue if you can't find the course you need on this page.",
    href: '/corporate-it-training-courses',
    banner: 'it' as const,
  },
  {
    title: 'AI Learning Pathways',
    desc: 'Role-based AI training tracks — for teams who also need GenAI, MLOps, or AI governance skills.',
    href: '/ai-learning-pathways',
    banner: 'ai' as const,
  },
]

const FAQS = [
  { q: 'Do you deliver training on government or secure premises?', a: "Yes — alongside live online delivery, our Fly-Me-A-Trainer format brings an instructor to your site, including secure or access-controlled government facilities, for group training on your schedule." },
  { q: 'Do you accept purchase orders?', a: "Yes. Purchase orders and standard government invoicing terms are accepted — see our Payment Methods page for details, or raise it with your training advisor when scoping a programme." },
  { q: 'Can trainers work with security-cleared or restricted groups?', a: 'Koenig delivers security-cleared, compliance-driven training for public sector IT and defence organisations. Let us know your clearance and access requirements up front so we can match the right trainer and delivery format.' },
  { q: 'Can my department get a custom curriculum instead of standard courses?', a: "Yes — our Customised Programmes format builds a curriculum mapped to your tech stack, compliance obligations, and team structure, with hands-on labs built around your actual systems." },
  { q: 'How are the courses on this page organised?', a: "Pick a tab for your team's focus area (e.g. Leadership, Cloud & Infrastructure, Cybersecurity), then a category within it to see just the courses that match — filter further by level or duration if you need to narrow it down." },
]

const GOV_TESTIMONIALS = [
  { quote: "The Cloud & Infrastructure tab saved our procurement team weeks — instead of sourcing separate vendors for Azure Government and AWS GovCloud training, we found both under one filter and ran a single enquiry.", name: 'Rohan V.', role: 'IT Infrastructure Manager, State Government Department', pathway: 'Cloud & Infrastructure' },
  { quote: "As a compliance lead I needed ISO 27001 and NIST-aligned training without wading through generic IT content. The Governance, Risk & Compliance tab was exactly the filter I needed.", name: 'Meera J.', role: 'Risk & Compliance Officer, Public Sector Agency', pathway: 'Governance, Risk & Compliance' },
  { quote: "We used the Leadership tab to build a 6-week digital transformation track for our programme directors. No vendor jargon — just the strategic framing they needed before approving our modernisation roadmap. The sequencing into Change Management for Public Sector was exactly the order we needed.", name: 'David O.', role: 'Head of Digital Transformation, Municipal Government', pathway: 'Leadership & Programme Management' },
  { quote: "Most of our staff aren't IT specialists, just people who needed to use Microsoft 365 properly at work. The Digital Skills tab was the right level — practical, not overwhelming.", name: 'Aisha N.', role: 'Training Coordinator, Civil Service Department', pathway: 'Digital Skills for All Staff' },
  { quote: "Our security team needed SOC and incident response training specifically, not generic cybersecurity fundamentals we'd already covered. Being able to filter by category instead of browsing one long list made procurement approval painless.", name: 'Carlos R.', role: 'Security Operations Lead, Defence Contractor', pathway: 'Cybersecurity & Critical Infrastructure' },
  { quote: "Quick, simple, booked in minutes.", name: 'Priya S.', role: 'Procurement Officer, Public Sector Agency', pathway: 'Operations & Business Functions' },
  { quote: "Exactly the filter I needed.", name: 'Mei W.', role: 'Systems Administrator, Local Government', pathway: 'Specialist & Legacy Systems' },
  { quote: "Our L&D team used the Operations tab to run a department-wide contract management refresher. Every team got courses actually relevant to their function instead of one generic training day — completion rates went up compared to our last rollout.", name: 'James T.', role: 'Head of L&D, Government Agency', pathway: 'Operations & Business Functions' },
  { quote: "No wasted time, straight to the right category.", name: 'Ahmed R.', role: 'Network Engineer, Public Utility', pathway: 'Cloud & Infrastructure' },
  { quote: "Healthcare-specific IT training is hard to find for the public sector. The Sector Programmes tab's healthcare category had exactly the compliance-aware content our clinical systems team needed.", name: 'Sarah K.', role: 'Clinical IT Operations Lead, Public Health Authority', pathway: 'Sector-Specific Programmes' },
]

const LEARNING_FORMATS = [
  { name: 'Classroom Training',       badge: 'Most Popular',   desc: 'Traditional, instructor-led learning in popular global destinations.',                                                                           bullets: ['Hands-on lab sessions','Face-to-face with expert instructors','Global training centers'],       btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0a3d5c,#072d44)', img: '/images/home-banner/classroom-training.png',  icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
  { name: 'Live Online Classes',      badge: 'Best Value',     desc: 'Flexible virtual learning with expert instructors from the comfort of your own space.',                                                          bullets: ['Live instructor-led sessions','Interactive Q&A & labs','Train from anywhere'],                  btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0a3d5c,#072d44)', img: '/images/home-banner/Live-Online-Classes.png', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M15 10l4.553-2.277A1 1 0 0 1 21 8.649v6.7a1 1 0 0 1-1.447.894L15 14"/><rect x="1" y="6" width="14" height="12" rx="2"/></svg> },
  { name: 'Fly-Me-A-Trainer (FMAT)',  badge: 'Fastest',        desc: 'Flexible on-site learning for larger groups. Fly an expert to your location anywhere in the world.',                                            bullets: ['Expert trainer at your site','Custom schedule & pace','Any location worldwide'],                  btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0c4a72,#093148)', img: '/images/home-banner/FMAT.png',               icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 19-7z"/></svg> },
  { name: 'Flexi (Self-Paced)',       badge: 'Most Flexible',  desc: 'Self-paced learning with edited lectures, courseware, hands-on labs, and optional doubt clearing sessions.',                                    bullets: ['Edited video lectures','Hands-on labs & courseware','Optional doubt clearing sessions'],          btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0a3d5c,#072d44)', img: '/images/home-banner/Flexi.png',              icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
  { name: '1-on-1 Training',          badge: 'Most Focused',   desc: 'Dedicated instructor assigned exclusively to one employee for maximum focus.',                                                                    bullets: ['Personalised schedule','Instructor adapts to your pace','Max knowledge retention'],               btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0a3d5c,#072d44)', img: '/images/home-banner/1on1.png',               icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
  { name: 'Customised Programmes',    badge: 'Bespoke',        desc: 'Bespoke curricula tailored to your tech stack, business processes, and learning goals.',                                                          bullets: ['Custom content & pace','Multi-vendor programme design','Aligned to business KPIs'],               btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0a3d5c,#072d44)', img: '/images/home-banner/CT.png',                 icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> },
  { name: 'Webinar as a Service',     badge: 'New',            desc: 'Professionally hosted live webinars delivered to your global workforce at scale.',                                                               bullets: ['Expert-hosted live sessions','Interactive Q&A','Global audience delivery'],                       btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0c4a72,#093148)', img: '/images/home-banner/Waas.png',               icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M15 10l4.553-2.277A1 1 0 0 1 21 8.649v6.7a1 1 0 0 1-1.447.894L15 14"/><rect x="1" y="6" width="14" height="12" rx="2"/></svg> },
  { name: 'Qubits',                   badge: 'Assessment',     desc: 'AI-powered assessments to benchmark skills, identify gaps, and measure training ROI.',                                                           bullets: ['AI-driven skill benchmarking','Gap analysis reports','Training ROI measurement'],                 btnLabel: 'Learn More →', cardBg: 'linear-gradient(145deg,#0a3d5c,#072d44)', img: '/images/home-banner/Qubits.png',             icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> },
]

function LearningFormatsSlider() {
  const lfSliderRef = useRef<HTMLDivElement | null>(null)
  const lfTrackRef = useRef<HTMLDivElement | null>(null)
  const lfBusyRef = useRef(false)
  const lfAutoRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const lfSliderHoverRef = useRef(false)
  const [lfStart, setLfStart] = useState(0)
  const [lfHoveredCard, setLfHoveredCard] = useState<number | null>(null)
  const [lfMobileSlide, setLfMobileSlide] = useState(0)
  const lfMobileDragStart = useRef<number | null>(null)
  const lfMobileAutoRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const lfMobileSwipeStart = (x: number) => {
    lfMobileDragStart.current = x
    if (lfMobileAutoRef.current) clearInterval(lfMobileAutoRef.current)
  }
  const lfMobileSwipeEnd = (x: number) => {
    if (lfMobileDragStart.current === null) return
    const diff = lfMobileDragStart.current - x
    if (Math.abs(diff) > 40) setLfMobileSlide(s => diff > 0 ? Math.min(s + 1, LEARNING_FORMATS.length - 1) : Math.max(s - 1, 0))
    lfMobileDragStart.current = null
    lfMobileAutoRef.current = setInterval(() => setLfMobileSlide(s => (s + 1) % LEARNING_FORMATS.length), 3000)
  }

  const lfTriggerSlide = useCallback((forward: boolean) => {
    const track = lfTrackRef.current
    if (!track || lfBusyRef.current) return
    const card = track.children[0] as HTMLElement | undefined
    if (!card) return
    const amount = card.offsetWidth + 20
    lfBusyRef.current = true
    setLfHoveredCard(null)
    track.style.transition = 'none'
    track.style.transform = 'translateX(0px)'
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (lfSliderHoverRef.current) { lfBusyRef.current = false; return }
        track.style.transition = 'transform 0.55s cubic-bezier(0.4,0,0.2,1)'
        track.style.transform = `translateX(${forward ? -amount : amount}px)`
      })
    })
  }, [])

  const lfHandleTransitionEnd = useCallback(() => {
    const track = lfTrackRef.current
    if (!track) return
    const forward = track.style.transform.startsWith('translateX(-')
    track.style.transition = 'none'
    track.style.transform = 'translateX(0px)'
    lfBusyRef.current = false
    setLfHoveredCard(null)
    setLfStart(prev => forward ? (prev + 1) % LEARNING_FORMATS.length : (prev - 1 + LEARNING_FORMATS.length) % LEARNING_FORMATS.length)
  }, [])

  useEffect(() => {
    lfAutoRef.current = setInterval(() => {
      if (lfSliderHoverRef.current) return
      lfTriggerSlide(true)
    }, 3000)
    return () => { if (lfAutoRef.current) clearInterval(lfAutoRef.current) }
  }, [lfTriggerSlide])

  useEffect(() => {
    lfMobileAutoRef.current = setInterval(() => {
      setLfMobileSlide(s => (s + 1) % LEARNING_FORMATS.length)
    }, 3000)
    return () => { if (lfMobileAutoRef.current) clearInterval(lfMobileAutoRef.current) }
  }, [])

  return (
    <section className="relative overflow-hidden lfr-sec" style={{ background: 'linear-gradient(135deg,#061e30 0%,#093148 50%,#062240 100%)', padding: '35px clamp(16px,4vw,50px)' }}>
      <style>{`
        .lfr-flip-inner { transform-style: preserve-3d; }
        .lfr-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .lfr-back { transform: rotateY(180deg); }
        @keyframes lfrRipple { 0%{transform:translate(-50%,-50%) scale(0.25);opacity:0.55} 100%{transform:translate(-50%,-50%) scale(2.8);opacity:0} }
        .lfr-ring { position:absolute; border-radius:50%; pointer-events:none; border:1px solid rgba(6,148,209,0.35); animation:lfrRipple 5s ease-out infinite; }
        .lfr-ring.d1{animation-delay:0s} .lfr-ring.d2{animation-delay:1.6s} .lfr-ring.d3{animation-delay:3.2s}
        @keyframes lfrBtnGlow { 0%,100%{box-shadow:0 0 0 0 rgba(6,148,209,0),0 4px 14px rgba(6,148,209,0.3)} 50%{box-shadow:0 0 22px 7px rgba(6,148,209,0.5),0 4px 14px rgba(6,148,209,0.3)} }
        .lfr-btn-glow { animation:lfrBtnGlow 2.8s ease-in-out infinite; }
        .lfr-desktop { display:block; }
        .lfr-mobile  { display:none; }
        @media(max-width:992px) {
          .lfr-desktop-track > div { flex: 0 0 calc(50% - 10px)!important; }
        }
        @media(max-width:700px) {
          .lfr-sec { padding-top:24px!important; padding-bottom:24px!important; }
        }
        @media(max-width:640px) {
          .lfr-desktop { display:none!important; }
          .lfr-mobile  { display:block!important; }
          .lfr-sec     { padding-top:20px!important; padding-bottom:20px!important; }
        }
        @media(min-width:641px) and (max-width:1024px) {
          .lfr-desktop-track > div { flex: 0 0 calc(50% - 10px)!important; }
        }
        .lfr-nav-btn { width:32px; height:32px; border-radius:50%; border:1px solid rgba(6,148,209,0.4); background:rgba(6,148,209,0.12); color:#0694d1; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:14px; transition:background 0.2s; flex-shrink:0; }
        .lfr-nav-btn:hover { background:rgba(6,148,209,0.25); }
        .lfr-nav-btn:disabled { opacity:0.35; cursor:default; }
      `}</style>

      {/* Glow orbs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, left: '25%', width: 380, height: 380, borderRadius: '50%', opacity: 0.25, background: 'radial-gradient(circle,#0694d1,transparent 70%)', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: 0, right: '25%', width: 320, height: 320, borderRadius: '50%', opacity: 0.2, background: 'radial-gradient(circle,#076d9d,transparent 70%)', filter: 'blur(55px)' }} />
        <div style={{ position: 'absolute', top: '50%', left: 40, transform: 'translateY(-50%)', width: 200, height: 200, borderRadius: '50%', opacity: 0.15, background: 'radial-gradient(circle,#00a4ef,transparent 70%)', filter: 'blur(45px)' }} />
        <div style={{ position: 'absolute', top: '33%', right: 40, width: 180, height: 180, borderRadius: '50%', opacity: 0.15, background: 'radial-gradient(circle,#0694d1,transparent 70%)', filter: 'blur(40px)' }} />
        <div className="lfr-ring d1" style={{ top: '50%', left: '50%', width: 420, height: 420 }} />
        <div className="lfr-ring d2" style={{ top: '50%', left: '50%', width: 420, height: 420 }} />
        <div className="lfr-ring d3" style={{ top: '50%', left: '50%', width: 420, height: 420 }} />
      </div>

      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 35 }}>
          <span style={{ display: 'inline-block', background: 'rgba(6,148,209,0.18)', color: '#0694d1', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '6px 16px', borderRadius: 20, marginBottom: 12 }}>
            Learning Formats
          </span>
          <h2 style={{ fontSize: 'clamp(22px,3.5vw,36px)', fontWeight: 800, color: '#fff', lineHeight: 1.35, marginBottom: 12 }}>
            Learning That{' '}
            <span style={{ background: 'linear-gradient(90deg,#0694d1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Fits Your Life
            </span>
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, maxWidth: 560, margin: '0 auto' }}>
            Four formats. One quality standard. Every option comes with the same expert instructors, official courseware, and money-back guarantee.
          </p>
        </div>

        {/* ── DESKTOP slider ── */}
        <div
          ref={lfSliderRef}
          className="lfr-desktop"
          style={{ overflow: 'hidden' }}
          onMouseEnter={() => { lfSliderHoverRef.current = true }}
          onMouseLeave={() => { lfSliderHoverRef.current = false; setLfHoveredCard(null) }}
        >
          <div
            ref={lfTrackRef}
            className="lfr-desktop-track"
            style={{ display: 'flex', gap: 20 }}
            onTransitionEnd={e => { if (e.target === e.currentTarget) lfHandleTransitionEnd() }}
          >
            {Array.from({ length: 5 }, (_, i) => LEARNING_FORMATS[(lfStart + i) % LEARNING_FORMATS.length]).map((f, i) => (
              <div
                key={`${lfStart}-${i}`}
                style={{ flex: '0 0 calc(25% - 15px)' }}
                onMouseEnter={() => setLfHoveredCard(i)}
                onMouseLeave={() => setLfHoveredCard(null)}
              >
                <div className="lfr-flip" style={{ perspective: 1000, height: 320, cursor: 'pointer' }}>
                  <div className="lfr-flip-inner" style={{ position: 'relative', width: '100%', height: '100%', transform: lfHoveredCard === i ? 'rotateY(180deg)' : 'rotateY(0deg)', transition: lfHoveredCard === i ? 'transform 0.65s cubic-bezier(0.4,0.2,0.2,1)' : 'none' }}>
                    {/* FRONT */}
                    <div className="lfr-face" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 16, background: f.cardBg, border: '1px solid rgba(6,148,209,0.22)' }}>
                      <div style={{ position: 'relative', height: 130, flexShrink: 0, overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
                        <img src={f.img} alt={f.name} width={320} height={130} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} loading="lazy" decoding="async" />
                        <span style={{ position: 'absolute', left: 12, top: 12, fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 20, background: 'rgba(9,49,72,0.55)', backdropFilter: 'blur(6px)', color: '#fff', letterSpacing: '0.04em' }}>
                          {f.badge}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', padding: '14px 18px 0' }}>
                        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#fff', marginBottom: 6, lineHeight: 1.3, minHeight: 37, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{f.name}</h3>
                        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.55, fontWeight: 300, margin: 0, minHeight: 66, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{f.desc}</p>
                        <div style={{ paddingBottom: 14, paddingTop: 12 }}>
                          <RequestInfoModal
                            courseTitle={f.name}
                            courseCode="GOV-PS"
                            triggerLabel={f.btnLabel}
                            triggerClassName="lfr-btn-glow block w-full rounded-xl border-0 py-[10px] text-[13px] font-bold text-white cursor-pointer bg-[linear-gradient(135deg,#0694d1,#076d9d)]"
                          />
                        </div>
                      </div>
                    </div>
                    {/* BACK */}
                    <div className="lfr-face lfr-back" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', borderRadius: 16, padding: 20, background: f.cardBg, border: '1px solid rgba(6,148,209,0.35)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(6,148,209,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{f.icon}</div>
                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{f.name}</h3>
                      </div>
                      <div style={{ height: 1, background: 'rgba(6,148,209,0.25)', marginBottom: 16 }} />
                      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 auto', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                        {f.bullets.map(b => (
                          <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: 'rgba(255,255,255,0.78)', lineHeight: 1.4 }}>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" style={{ flexShrink: 0, marginTop: 2 }}><circle cx="8.5" cy="8.5" r="8" stroke="rgba(6,148,209,0.5)" strokeWidth="1" /><path d="M5.5 8.5l2 2 4-4" stroke="#0694d1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            {b}
                          </li>
                        ))}
                      </ul>
                      <RequestInfoModal
                        courseTitle={f.name}
                        courseCode="GOV-PS"
                        triggerLabel={f.btnLabel}
                        triggerClassName="lfr-btn-glow mt-5 block w-full rounded-xl border-0 py-[10px] text-[13px] font-bold text-white cursor-pointer bg-[linear-gradient(135deg,#0694d1,#076d9d)]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop ← counter → navigation */}
        <div className="lfr-desktop" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, marginTop: 24 }}>
          <button className="lfr-nav-btn" onClick={() => lfTriggerSlide(false)} aria-label="Previous">←</button>
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.75)', minWidth: 52, textAlign: 'center' }}>
            {String(lfStart + 1).padStart(2, '0')} / {String(LEARNING_FORMATS.length).padStart(2, '0')}
          </span>
          <button className="lfr-nav-btn" onClick={() => lfTriggerSlide(true)} aria-label="Next">→</button>
        </div>

        {/* ── MOBILE: 1 full-width card per slide ── */}
        <div className="lfr-mobile">
          <div
            onTouchStart={e => lfMobileSwipeStart(e.touches[0].clientX)}
            onTouchEnd={e => lfMobileSwipeEnd(e.changedTouches[0].clientX)}
            onMouseDown={e => lfMobileSwipeStart(e.clientX)}
            onMouseUp={e => lfMobileSwipeEnd(e.clientX)}
            onMouseLeave={e => { if (lfMobileDragStart.current !== null) lfMobileSwipeEnd(e.clientX) }}
            style={{ overflow: 'hidden', userSelect: 'none', cursor: 'grab' }}>
            <div style={{
              display: 'flex',
              width: `${LEARNING_FORMATS.length * 100}%`,
              transform: `translateX(-${(lfMobileSlide / LEARNING_FORMATS.length) * 100}%)`,
              transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1)',
              boxSizing: 'border-box',
              pointerEvents: 'none',
            }}>
              {LEARNING_FORMATS.map((f) => (
                <div key={f.name} style={{ width: `${100 / LEARNING_FORMATS.length}%`, flexShrink: 0 }}>
                  <div style={{ borderRadius: 16, overflow: 'hidden', background: f.cardBg, border: '1px solid rgba(6,148,209,0.22)', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ position: 'relative', height: 200, flexShrink: 0, overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
                      <img src={f.img} alt={f.name} width={400} height={200} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                      <span style={{ position: 'absolute', left: 12, top: 12, borderRadius: 999, padding: '4px 12px', fontSize: 11, fontWeight: 600, background: 'rgba(9,49,72,0.6)', backdropFilter: 'blur(6px)', color: '#fff', letterSpacing: '0.03em' }}>{f.badge}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '16px 16px 18px' }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 8, lineHeight: 1.3 }}>{f.name}</h3>
                      <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, flex: 1, margin: 0 }}>{f.desc}</p>
                      <RequestInfoModal
                        courseTitle={f.name}
                        courseCode="GOV-PS"
                        triggerLabel={f.btnLabel}
                        triggerClassName="lfr-btn-glow mt-4 w-full rounded-xl border-0 py-3 text-sm font-bold text-white cursor-pointer bg-[linear-gradient(135deg,#0694d1,#076d9d)]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Arrow nav + counter */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, marginTop: 20 }}>
            <button className="lfr-nav-btn" onClick={() => setLfMobileSlide(s => Math.max(s - 1, 0))} disabled={lfMobileSlide === 0} aria-label="Previous">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.75)', minWidth: 52, textAlign: 'center' }}>
              {String(lfMobileSlide + 1).padStart(2, '0')} / {String(LEARNING_FORMATS.length).padStart(2, '0')}
            </span>
            <button className="lfr-nav-btn" onClick={() => setLfMobileSlide(s => Math.min(s + 1, LEARNING_FORMATS.length - 1))} disabled={lfMobileSlide === LEARNING_FORMATS.length - 1} aria-label="Next">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

/* ── Page ────────────────────────────────────────────────────────── */
export default function GovernmentPublicSectorPage() {
  return (
    <Suspense fallback={null}>
      <GovernmentPublicSectorContent />
    </Suspense>
  )
}

function GovernmentPublicSectorContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const roleParam = searchParams.get('role')
  const catParam = searchParams.get('cat')
  const initialTab = Math.max(0, TABS.findIndex(t => t.key === roleParam))
  const [activeTab, setActiveTab] = useState(initialTab)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [enquiryStep, setEnquiryStep] = useState<Step | null>(null)
  const enquiryFormRef = useRef<HTMLDivElement | null>(null)
  const testiRowRef = useRef<HTMLDivElement | null>(null)
  const testiHoverRef = useRef(false)
  const [testiAtStart, setTestiAtStart] = useState(true)
  const [testiAtEnd, setTestiAtEnd] = useState(false)
  const updateTestiBounds = () => {
    const row = testiRowRef.current
    if (!row) return
    setTestiAtStart(row.scrollLeft <= 2)
    setTestiAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 2)
  }
  const scrollTesti = (dir: 'left' | 'right') => {
    const row = testiRowRef.current
    if (!row) return
    const card = row.children[0] as HTMLElement | undefined
    const amount = (card?.offsetWidth ?? 300) + 20
    row.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' })
  }
  useEffect(() => { updateTestiBounds() }, [])
  useEffect(() => {
    const id = setInterval(() => {
      if (testiHoverRef.current) return
      const row = testiRowRef.current
      if (!row) return
      const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2
      if (atEnd) row.scrollTo({ left: 0, behavior: 'smooth' })
      else scrollTesti('right')
    }, 4000)
    return () => clearInterval(id)
  }, [])
  const tab = TABS[activeTab]
  const initialSubs = catParam && catParam !== 'all'
    ? new Set(catParam.split(',').map(k => tab.subcategories.findIndex(s => s.key === k)).filter(i => i >= 0))
    : new Set<number>()
  const [activeSubs, setActiveSubs] = useState<Set<number>>(initialSubs)
  const [catSearch, setCatSearch] = useState('')
  const [courseSearch, setCourseSearch] = useState('')
  const [vendorFilter, setVendorFilter] = useState('')
  const [sortBy, setSortBy] = useState('')
  const [activeLevels, setActiveLevels] = useState<Set<string>>(new Set())
  const [activeDurations, setActiveDurations] = useState<Set<string>>(new Set())
  const selectedSubcats = Array.from(activeSubs).sort((a, b) => a - b).map(i => tab.subcategories[i])
  const logosScrollRef = useRef<HTMLDivElement | null>(null)
  const statsRef = useRef<HTMLDivElement | null>(null)
  const [statsActive, setStatsActive] = useState(false)
  useEffect(() => {
    if (!statsRef.current) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setStatsActive(true); obs.disconnect() }
    }, { threshold: 0.3 })
    obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  const toggleLevel = (lv: string) => setActiveLevels(prev => {
    const next = new Set(prev)
    next.has(lv) ? next.delete(lv) : next.add(lv)
    return next
  })
  const toggleDuration = (key: string) => setActiveDurations(prev => {
    const next = new Set(prev)
    next.has(key) ? next.delete(key) : next.add(key)
    return next
  })

  const syncSubsUrl = (subs: Set<number>) => {
    const cat = subs.size === 0 ? 'all' : Array.from(subs).sort((a, b) => a - b).map(i => tab.subcategories[i].key).join(',')
    router.replace(`/government-public-sector?role=${tab.key}&cat=${cat}`, { scroll: false })
  }
  const selectTab = (i: number) => {
    setActiveTab(i)
    setActiveSubs(new Set())
    setCatSearch('')
    setCourseSearch('')
    setVendorFilter('')
    setActiveLevels(new Set())
    setActiveDurations(new Set())
    router.replace(`/government-public-sector?role=${TABS[i].key}&cat=all`, { scroll: false })
  }
  const selectSub = (i: number) => {
    // -1 = "All" — clears every selected category
    if (i === -1) {
      setActiveSubs(new Set())
      setCourseSearch('')
      setVendorFilter('')
      syncSubsUrl(new Set())
      return
    }
    const next = new Set(activeSubs)
    next.has(i) ? next.delete(i) : next.add(i)
    setActiveSubs(next)
    syncSubsUrl(next)
    setCourseSearch('')
    setVendorFilter('')
  }

  const totalCount = tab.subcategories.reduce((sum, s) => sum + s.count, 0)
  const totalShown = tab.subcategories.reduce((sum, s) => sum + s.steps.length, 0)
  const allSteps = tab.subcategories.flatMap(s => s.steps)
  const baseSteps = selectedSubcats.length > 0 ? selectedSubcats.flatMap(s => s.steps) : allSteps
  const levelCounts = LEVELS.map(lv => ({ key: lv, label: lv, count: allSteps.filter(s => s.level === lv).length }))
  const facetsActive = activeLevels.size > 0 || activeDurations.size > 0
  const vendorOptions = Array.from(new Set(baseSteps.map(s => s.vendor).filter((v): v is string => !!v)))
  const searchedSteps = baseSteps
    .filter(s => !courseSearch || s.title.toLowerCase().includes(courseSearch.toLowerCase()))
    .filter(s => !vendorFilter || s.vendor === vendorFilter)
    .filter(s => activeLevels.size === 0 || (s.level != null && activeLevels.has(s.level)))
    .filter(s => activeDurations.size === 0 || activeDurations.has(durationBucket(s.duration)))
  const priceNum = (p?: string) => {
    const n = p ? parseInt(p.replace(/[^\d]/g, ''), 10) : NaN
    return Number.isNaN(n) ? null : n
  }
  const sortedSteps = [...searchedSteps].sort((a, b) => {
    if (sortBy === 'price-asc' || sortBy === 'price-desc') {
      const na = priceNum(a.price)
      const nb = priceNum(b.price)
      if (na === null && nb === null) return 0
      if (na === null) return 1
      if (nb === null) return -1
      return sortBy === 'price-asc' ? na - nb : nb - na
    }
    return (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
  })
  const selectedCount = selectedSubcats.reduce((sum, s) => sum + s.count, 0)
  const selectedShown = selectedSubcats.reduce((sum, s) => sum + s.steps.length, 0)
  const remainingCount = selectedSubcats.length > 0 ? selectedCount - selectedShown : totalCount - totalShown
  const catLabel = selectedSubcats.length === 0
    ? `All ${tab.audience}`
    : selectedSubcats.length === 1
      ? selectedSubcats[0].label
      : `${selectedSubcats.length} categories selected`
  const catDesc = selectedSubcats.length === 0
    ? `Browse all ${tab.audience} courses across every category`
    : selectedSubcats.length === 1
      ? `Browse ${selectedSubcats[0].label} courses in the ${tab.audience} track`
      : `Browse ${selectedSubcats.map(s => s.label).join(', ')} courses in the ${tab.audience} track`
  const showingCount = (courseSearch || facetsActive) ? sortedSteps.length : (selectedSubcats.length > 0 ? selectedCount : totalCount)
  const filteredCats = tab.subcategories
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => s.label.toLowerCase().includes(catSearch.toLowerCase()))

  const CARDS_PER_PAGE = 9
  const [page, setPage] = useState(0)
  useEffect(() => { setPage(0) }, [activeTab, activeSubs, courseSearch, vendorFilter, sortBy, activeLevels, activeDurations])
  useEffect(() => { setEnquiryStep(null) }, [activeTab, activeSubs, page])
  useEffect(() => {
    if (enquiryStep) enquiryFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [enquiryStep])
  const totalPages = Math.max(1, Math.ceil(sortedSteps.length / CARDS_PER_PAGE))
  const pagedSteps = sortedSteps.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE)
  const isLastPage = page === totalPages - 1

  return (
    <div>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="px-4 lg:px-[50px]" style={{ background: 'radial-gradient(ellipse at 55% 40%, #0D3F5A 0%, #071B2E 45%, #040C18 100%)', position: 'relative', overflow: 'hidden' }}>
        <div className="mx-auto max-w-7xl relative pt-[36px] pb-[36px] sm:pt-[48px] sm:pb-[48px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 mb-5 text-xs sm:text-sm font-bold uppercase" style={{ color: '#38bdf8', letterSpacing: '0.12em' }}>
              <svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9.5 12.5l1.8 1.8 3.2-3.6" /></svg>
              Government & Public Sector Training
            </div>
            <h1 className="font-extrabold leading-[1.1] mb-6 mx-auto lg:mx-0" style={{ fontSize: 'clamp(25px, 4vw, 42px)', color: '#fff', maxWidth: 920 }}>
              Secure, compliance-driven training<br className="sm:hidden" /> for government and public sector teams.
            </h1>
            <p className="text-sm sm:text-base mb-9 mx-auto lg:mx-0" style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, maxWidth: 620 }}>
              From cloud migration to cybersecurity, procurement to leadership — delivered live online or on-site at your facility, with purchase orders accepted and security-cleared trainers available on request.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <RequestInfoModal
                courseTitle="Government & Public Sector Training"
                courseCode="GOV-PS"
                triggerLabel="Get Free Advice"
                triggerClassName="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white transition-all hover:opacity-90 active:scale-[0.98] bg-[#1DA7E0] shadow-[0_8px_24px_rgba(29,167,224,0.35)]"
              />
              <a href="#pathways" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10 active:scale-[0.98]" style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.4)' }}>
                Browse training tracks
                <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m-7-7l7 7 7-7" /></svg>
              </a>
            </div>
          </div>
          <GovHubSpokeGraphic />
        </div>
      </section>

      {/* ── TRUSTED BY ───────────────────────────────────────────── */}
      <section className="bg-white overflow-hidden px-4 md:px-8 lg:px-[50px] py-5 sm:py-[35px]">
        <style>{`
          @keyframes aiLpTrustedScroll { from { transform: translateX(0) } to { transform: translateX(-50%) } }
          .ai-lp-trusted-track { display: flex; width: max-content; animation: aiLpTrustedScroll 38s linear infinite; }
          .ai-lp-trusted-track:hover { animation-play-state: paused; }
          .ai-lp-trusted-track-mobile { display: flex; align-items: center; gap: 1rem; width: max-content; animation: aiLpTrustedScroll 65s linear infinite; }
        `}</style>

        <div className="mx-auto max-w-7xl">
          <div className="text-center" style={{ marginBottom: '16px' }}>
            <h2 className="font-bold text-koenig-dark" style={{ fontSize: '22px' }}>
              Trusted by <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">global companies</span> across various industries
            </h2>
          </div>
        </div>

        {/* Desktop marquee */}
        <div
          className="relative hidden lg:block overflow-x-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <div className="ai-lp-trusted-track items-center gap-2 py-2">
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((c, i) => (
              <div key={i} className="flex shrink-0 items-center justify-center px-2">
                <img
                  src={`/images/trusted-logos/${encodeURIComponent(c.img)}`}
                  alt={c.name}
                  className="h-14 w-auto object-contain"
                  style={{ filter: 'drop-shadow(0 2px 6px rgba(6,148,209,0.12))' }}
                  title={c.name}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile auto-scroll strip — touch pauses/resumes */}
        <div
          className="relative lg:hidden overflow-x-hidden py-2 px-2"
          style={{
            touchAction: 'pan-y',
            maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          }}
          onTouchStart={() => { if (logosScrollRef.current) logosScrollRef.current.style.animationPlayState = 'paused' }}
          onTouchEnd={() => { if (logosScrollRef.current) logosScrollRef.current.style.animationPlayState = 'running' }}
          onTouchCancel={() => { if (logosScrollRef.current) logosScrollRef.current.style.animationPlayState = 'running' }}
        >
          <div ref={logosScrollRef} className="ai-lp-trusted-track-mobile">
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((c, i) => (
              <div key={i} className="flex shrink-0 items-center justify-center">
                <img
                  src={`/images/trusted-logos/${encodeURIComponent(c.img)}`}
                  alt={c.name}
                  className="h-10 w-auto object-contain"
                  title={c.name}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────── */}
      <div ref={statsRef} className="bg-white px-4 md:px-8 lg:px-[50px]" style={{ paddingBottom: '40px' }}>
        <div className="mx-auto max-w-7xl px-6 py-6" style={{ background: '#EBF8FE', borderRadius: '0 1.5rem 0 1.5rem' }}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5 lg:gap-8">
            {GOV_STATS.map((s, i) => (
              <div key={s.label} className={`flex flex-col items-center text-center${i === 4 ? ' col-span-2 sm:col-span-1' : ''}`}>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg, #076d9d, #0694d1)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8}>{s.icon}</svg>
                </div>
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-koenig-dark">
                  <CountUp end={s.end} suffix={s.suffix} duration={1800 + i * 150} active={statsActive} />
                </div>
                <div className="mt-1 text-sm font-medium text-koenig-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PATHWAYS ─────────────────────────────────────────────── */}
      <section
        id="pathways"
        className="px-4 lg:px-[50px]"
        style={{ background: '#EEF2FB' }}
      >
        <div className="relative mx-auto max-w-7xl pt-[50px] pb-[50px] sm:pt-[70px] sm:pb-[70px]">
          <div className="text-center mb-8">
            <h2 className="font-extrabold text-[26px] sm:text-[38px] leading-tight mb-3" style={{ color: '#0d1b2a' }}>Find training for your department</h2>
            <p className="text-sm sm:text-base mx-auto sm:whitespace-nowrap" style={{ color: '#5b7690' }}>
              Select a tab for your team's focus area, then a category, to see its matching courses.
            </p>
          </div>

          {/* Tabs + sidebar + content — all one bordered card, tabs as its top strip */}
          <div style={{ border: '1px solid #e3eef4', borderRadius: 20, boxShadow: '0 4px 32px rgba(6,148,209,0.06), 0 1px 4px rgba(0,0,0,0.04)', background: '#fff' }}>
            {/* Top-level tabs — role-wise and tech-wise groupings */}
            <style>{`
              .ai-lp-tab { cursor: pointer; }
              .ai-lp-tab:not(.ai-lp-tab-active):hover,
              .ai-lp-tab:not(.ai-lp-tab-active):focus-visible {
                background: #e6f6fd !important;
                border-color: #0694D1 !important;
                box-shadow: 0 4px 14px rgba(6,148,209,0.18);
                transform: translateY(-1px);
              }
            `}</style>
            <div role="tablist" aria-label="Choose a tab" className="flex flex-wrap justify-center gap-3" style={{ padding: '16px 18px', borderBottom: '1px solid #e3eef4' }}>
              {TABS.map((t, i) => {
                const isActive = i === activeTab
                return (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    id={`tab-${t.key}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${t.key}`}
                    onClick={() => selectTab(i)}
                    className={`ai-lp-tab${isActive ? ' ai-lp-tab-active' : ''} inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-bold transition-all`}
                    style={isActive
                      ? { background: 'linear-gradient(135deg,#0694D1,#076D9D)', color: '#fff', boxShadow: '0 8px 20px rgba(6,148,209,0.30)' }
                      : { background: '#f7fbfd', color: '#0d1b2a', border: '1.5px solid #e3eef4' }}
                  >
                    <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isActive ? '#fff' : '#0694D1'} strokeWidth={1.8}>{t.icon}</svg>
                    {t.audience}
                  </button>
                )
              })}
            </div>

            {/* Selected tab — sidebar + content, styled to match the Microsoft page's cert catalog layout (app/microsoft) */}
            <div
              id={`panel-${tab.key}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.key}`}
              className="grid grid-cols-1 lg:grid-cols-[248px_1fr] items-start"
            >
              {/* SIDEBAR — technology/category selector */}
            <div className="lg:sticky lg:top-24 self-start" style={{ background: '#fff', borderRight: '1px solid #e3eef4', width: '100%' }}>
              <div style={{ padding: '10px 14px 8px' }}>
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span
                    title={tab.audience}
                    className="text-[10px] font-extrabold uppercase whitespace-nowrap overflow-hidden text-ellipsis"
                    style={{ color: '#0694D1', letterSpacing: '2px', maxWidth: '100%', flexShrink: 1 }}
                  >
                    {tab.audience}
                  </span>
                  <span style={{ flex: 1, minWidth: 10, height: 1, background: 'linear-gradient(to right, rgba(6,148,209,0.25), transparent)', borderRadius: 1 }} />
                </div>
                <div className="flex items-center gap-1.5" style={{ background: '#f7fbfd', border: '1px solid #e3eef4', borderRadius: 8, padding: '5px 8px' }}>
                  <svg aria-hidden="true" focusable="false" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: '#7a93a8' }}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                  <input
                    type="text"
                    placeholder="Search category…"
                    value={catSearch}
                    onChange={e => setCatSearch(e.target.value)}
                    className="flex-1 min-w-0 text-[11.5px] bg-transparent outline-none"
                    style={{ color: '#0d1b2a' }}
                  />
                  {catSearch && (
                    <button type="button" onClick={() => setCatSearch('')} aria-label="Clear" className="flex-shrink-0" style={{ color: '#7a93a8', fontSize: 13, lineHeight: 1 }}>×</button>
                  )}
                </div>
              </div>

              <div role="tablist" aria-label={`Choose a ${tab.audience} category`} style={{ padding: '2px 0 10px' }}>
                {!catSearch && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSubs.size === 0}
                    aria-controls={`panel-${tab.key}`}
                    onClick={() => selectSub(-1)}
                    className="flex items-center gap-2 text-left whitespace-nowrap"
                    style={{
                      width: '100%',
                      padding: '7px 14px 7px 11px',
                      background: activeSubs.size === 0 ? 'linear-gradient(90deg, rgba(6,148,209,0.10), rgba(6,148,209,0.03))' : 'transparent',
                      borderLeft: `3px solid ${activeSubs.size === 0 ? '#0694D1' : 'transparent'}`,
                      transition: 'background 0.18s',
                    }}
                    onMouseEnter={e => { if (activeSubs.size !== 0) (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.06)' }}
                    onMouseLeave={e => { if (activeSubs.size !== 0) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                  >
                    <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={activeSubs.size === 0 ? '#0694D1' : '#7a93a8'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
                    </svg>
                    <span
                      title={`All ${tab.audience}`}
                      className="flex-1 text-[13px] overflow-hidden text-ellipsis"
                      style={{ fontWeight: activeSubs.size === 0 ? 700 : 600, color: activeSubs.size === 0 ? '#0694D1' : '#0d1b2a', minWidth: 0 }}
                    >
                      All {tab.audience}
                    </span>
                    <span
                      className="flex-shrink-0 rounded-full text-[11px] font-bold"
                      style={{ minWidth: 28, textAlign: 'center', padding: '2px 8px', background: activeSubs.size === 0 ? 'rgba(6,148,209,0.12)' : '#f7fbfd', border: `1px solid ${activeSubs.size === 0 ? 'rgba(6,148,209,0.3)' : '#e3eef4'}`, color: activeSubs.size === 0 ? '#0694D1' : '#7a93a8' }}
                    >
                      {totalCount}
                    </span>
                  </button>
                )}

                {filteredCats.map(({ s, i }) => {
                  const isActive = activeSubs.has(i)
                  return (
                    <button
                      key={s.key}
                      type="button"
                      role="tab"
                      id={`cat-${s.key}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${tab.key}`}
                      onClick={() => selectSub(i)}
                      className="flex items-center gap-2 text-left whitespace-nowrap"
                      style={{
                        width: '100%',
                        padding: '7px 14px 7px 11px',
                        background: isActive ? 'linear-gradient(90deg, rgba(6,148,209,0.10), rgba(6,148,209,0.03))' : 'transparent',
                        borderLeft: `3px solid ${isActive ? '#0694D1' : 'transparent'}`,
                        transition: 'background 0.18s',
                      }}
                      onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.06)' }}
                      onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                    >
                      <span
                        className="flex-shrink-0 flex items-center justify-center"
                        style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${isActive ? '#0694D1' : 'rgba(6,148,209,0.3)'}`, background: isActive ? '#0694D1' : 'rgba(6,148,209,0.06)' }}
                      >
                        {isActive && <svg width="9" height="9" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>}
                      </span>
                      <span className="flex-1 text-[13px]" style={{ fontWeight: isActive ? 700 : 600, color: isActive ? '#0694D1' : '#0d1b2a', whiteSpace: 'normal' }}>
                        {s.label}
                      </span>
                      <span
                        className="flex-shrink-0 rounded-full text-[11px] font-bold"
                        style={{ minWidth: 28, textAlign: 'center', padding: '2px 8px', background: isActive ? 'rgba(6,148,209,0.12)' : '#f7fbfd', border: `1px solid ${isActive ? 'rgba(6,148,209,0.3)' : '#e3eef4'}`, color: isActive ? '#0694D1' : '#7a93a8' }}
                      >
                        {s.count}
                      </span>
                    </button>
                  )
                })}
                {catSearch && filteredCats.length === 0 && (
                  <p className="text-[12px] px-3.5 py-2" style={{ color: '#7a93a8' }}>No categories match &quot;{catSearch}&quot;.</p>
                )}

                {/* LEVEL filter */}
                <div style={{ height: 1, margin: '4px 12px', background: '#e3eef4' }} />
                <div className="flex items-center gap-1.5 px-3.5" style={{ padding: '6px 14px 5px' }}>
                  <span className="text-[10px] font-extrabold uppercase whitespace-nowrap" style={{ color: '#0694D1', letterSpacing: '2px' }}>Level</span>
                  <span style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(6,148,209,0.25), transparent)', borderRadius: 1 }} />
                </div>
                <div className="flex flex-col" style={{ padding: '2px 12px 8px' }}>
                  {levelCounts.map(lv => {
                    const isActive = activeLevels.has(lv.key)
                    return (
                      <button
                        key={lv.key}
                        type="button"
                        onClick={() => toggleLevel(lv.key)}
                        className="flex items-center gap-2 text-left rounded"
                        style={{ padding: '4px 4px', background: 'transparent' }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.05)'}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                      >
                        <span
                          className="flex-shrink-0 flex items-center justify-center"
                          style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${isActive ? '#0694D1' : '#b0c8d8'}`, background: isActive ? '#0694D1' : '#fff' }}
                        >
                          {isActive && <svg width="9" height="9" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>}
                        </span>
                        <span className="flex-1 text-[13px] font-semibold" style={{ color: isActive ? '#0694D1' : '#0d1b2a' }}>{lv.label}</span>
                        <span className="text-[11px] font-semibold" style={{ color: '#7a93a8' }}>{lv.count}</span>
                      </button>
                    )
                  })}
                </div>

                {/* DURATION filter */}
                <div style={{ height: 1, margin: '4px 12px', background: '#e3eef4' }} />
                <div className="flex items-center gap-1.5" style={{ padding: '6px 14px 5px' }}>
                  <span className="text-[10px] font-extrabold uppercase whitespace-nowrap" style={{ color: '#0694D1', letterSpacing: '2px' }}>Duration</span>
                  <span style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(6,148,209,0.25), transparent)', borderRadius: 1 }} />
                </div>
                <div className="flex flex-col" style={{ padding: '2px 12px 8px' }}>
                  {DURATION_OPTS.map(d => {
                    const isActive = activeDurations.has(d.key)
                    return (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => toggleDuration(d.key)}
                        className="flex items-center gap-2 text-left rounded"
                        style={{ padding: '4px 4px', background: 'transparent' }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.05)'}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                      >
                        <span
                          className="flex-shrink-0 flex items-center justify-center"
                          style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${isActive ? '#0694D1' : '#b0c8d8'}`, background: isActive ? '#0694D1' : '#fff' }}
                        >
                          {isActive && <svg width="9" height="9" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>}
                        </span>
                        <span className="flex-1 text-[13px] font-semibold" style={{ color: isActive ? '#0694D1' : '#0d1b2a' }}>{d.label}</span>
                        <span className="text-[11px] font-semibold" style={{ color: '#7a93a8' }}>{d.sub}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* CONTENT — title/desc + search/sort bar + course grid */}
            <div style={{ background: '#fff', minWidth: 0, width: '100%' }}>
              <div className="flex flex-wrap items-center justify-between gap-3" style={{ padding: '12px 16px 10px', borderBottom: '1px solid rgba(6,148,209,0.10)' }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#071e2e', lineHeight: 1.2 }}>{catLabel}</div>
                  <div style={{ fontSize: 12, color: '#6b8299', marginTop: 3, lineHeight: 1.4 }}>{catDesc}</div>
                </div>
                <RequestInfoModal
                  courseTitle={catLabel}
                  courseCode="GOV-PS"
                  triggerLabel="Request More Info"
                  triggerClassName="flex-shrink-0 whitespace-nowrap rounded-lg bg-[#0694D1] px-3.5 py-[7px] text-xs font-bold text-white shadow-[0_3px_10px_rgba(6,148,209,0.30)] hover:brightness-110"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2" style={{ padding: '10px 14px', borderBottom: '1px solid #e3eef4' }}>
                <div className="flex items-center gap-2" style={{ flex: '1 1 220px', minWidth: 180, background: '#F0F6FB', border: '1.5px solid #B5D4F4', borderRadius: 8, padding: '6px 11px' }}>
                  <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0078D4" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                  <input
                    type="text"
                    placeholder={`Search ${tab.audience} courses…`}
                    value={courseSearch}
                    onChange={e => setCourseSearch(e.target.value)}
                    className="flex-1 min-w-0 text-[12.5px] bg-transparent outline-none"
                    style={{ color: '#1a2d3e' }}
                  />
                  {courseSearch && (
                    <button type="button" onClick={() => setCourseSearch('')} aria-label="Clear" className="flex-shrink-0" style={{ color: '#6b8299', fontSize: 13, lineHeight: 1 }}>×</button>
                  )}
                </div>
                <select
                  value={vendorFilter}
                  onChange={e => setVendorFilter(e.target.value)}
                  className="flex-shrink-0"
                  style={{ fontSize: 12, fontWeight: 600, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 8, padding: '6px 10px' }}
                >
                  <option value="">All Vendors</option>
                  {vendorOptions.map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="flex-shrink-0"
                  style={{ fontSize: 12, fontWeight: 600, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 8, padding: '6px 10px' }}
                >
                  <option value="">Sort: Popular</option>
                  <option value="price-asc">Fees: Low to High</option>
                  <option value="price-desc">Fees: High to Low</option>
                </select>
                <span className="text-[12px] whitespace-nowrap flex-shrink-0" style={{ color: '#7a93a8', fontWeight: 500 }}>
                  Showing {showingCount} courses
                </span>
              </div>

              {(activeSubs.size > 0 || vendorFilter || activeLevels.size > 0 || activeDurations.size > 0) && (
                <div className="flex flex-wrap items-center gap-2" style={{ padding: '10px 14px', borderBottom: '1px solid #e3eef4', background: '#f7fbfd' }}>
                  <span className="text-[12px] font-semibold flex-shrink-0" style={{ color: '#4a6275' }}>Active filters:</span>
                  {selectedSubcats.map((s) => {
                    const origIndex = tab.subcategories.findIndex(c => c.key === s.key)
                    return (
                      <span key={s.key} className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                        {s.label}
                        <button type="button" onClick={() => selectSub(origIndex)} aria-label={`Remove ${s.label} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                      </span>
                    )
                  })}
                  {vendorFilter && (
                    <span className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                      {vendorFilter}
                      <button type="button" onClick={() => setVendorFilter('')} aria-label={`Remove ${vendorFilter} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                    </span>
                  )}
                  {Array.from(activeLevels).map(lv => (
                    <span key={lv} className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                      {lv}
                      <button type="button" onClick={() => toggleLevel(lv)} aria-label={`Remove ${lv} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                    </span>
                  ))}
                  {Array.from(activeDurations).map(key => {
                    const opt = DURATION_OPTS.find(d => d.key === key)
                    return (
                      <span key={key} className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                        {opt ? opt.label : key}
                        <button type="button" onClick={() => toggleDuration(key)} aria-label={`Remove ${key} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                      </span>
                    )
                  })}
                  <button
                    type="button"
                    onClick={() => { setActiveSubs(new Set()); syncSubsUrl(new Set()); setVendorFilter(''); setActiveLevels(new Set()); setActiveDurations(new Set()) }}
                    className="text-[12px] font-bold hover:underline flex-shrink-0"
                    style={{ color: '#0694D1' }}
                  >
                    Clear all
                  </button>
                </div>
              )}

              <div style={{ padding: '16px 18px 24px' }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {pagedSteps.map((s, i) => (
                    <StepCard key={`${s.title}-${page}-${i}`} step={s} index={i + 1} onEnquire={setEnquiryStep} />
                  ))}
                  {isLastPage && !courseSearch && !facetsActive && remainingCount > 0 && (
                    <StepCard
                      step={{ title: `+${remainingCount} more ${catLabel} courses`, duration: 'Full list coming soon', price: 'Browse courses', href: '#' }}
                      index={pagedSteps.length + 1}
                      bonus
                      onEnquire={setEnquiryStep}
                    />
                  )}
                </div>

                {enquiryStep && (
                  <div ref={enquiryFormRef} style={{ marginTop: 24, position: 'relative', borderRadius: 16, overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setEnquiryStep(null)}
                      aria-label="Close enquiry form"
                      style={{ position: 'absolute', top: 12, right: 12, zIndex: 10, width: 30, height: 30, borderRadius: '50%', background: 'rgba(9,49,72,0.08)', border: 'none', color: '#093148', cursor: 'pointer', fontSize: 14 }}
                    >
                      ✕
                    </button>
                    <RequestInfoForm courseTitle={enquiryStep.title} courseCode={enquiryStep.code ?? 'GOV-PS'} />
                  </div>
                )}

                {sortedSteps.length === 0 && (
                  <div className="text-center py-10">
                    <p className="text-sm mb-2" style={{ color: '#7a93a8' }}>
                      {courseSearch ? <>No courses match &quot;{courseSearch}&quot;.</> : 'No courses match the selected filters.'}
                    </p>
                    <a href="/corporate-it-training-courses" className="text-sm font-bold hover:underline" style={{ color: '#0694D1' }}>
                      Browse all courses →
                    </a>
                  </div>
                )}

                {/* Pagination — matches the Microsoft page's pill pagination style */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center" style={{ padding: '20px 0 4px' }}>
                    <div
                      className="inline-flex items-center gap-0.5"
                      style={{ background: '#fff', border: '1.5px solid #E2EBF6', borderRadius: 999, padding: '6px 8px', boxShadow: '0 2px 10px rgba(6,148,209,0.06)' }}
                    >
                      <button
                        type="button"
                        disabled={page === 0}
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        className="flex items-center gap-1"
                        style={{ height: 36, padding: '0 12px', borderRadius: 999, border: 'none', background: 'transparent', fontSize: 13, fontWeight: 700, color: page === 0 ? '#B9C6D6' : '#0694D1', cursor: page === 0 ? 'not-allowed' : 'pointer' }}
                      >
                        <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                        Prev
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i).map(i => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setPage(i)}
                          style={{
                            minWidth: 36, height: 36, padding: '0 4px', borderRadius: 10,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: `1.5px solid ${i === page ? '#0b2545' : 'transparent'}`,
                            background: 'transparent',
                            fontSize: 13, fontWeight: i === page ? 800 : 600,
                            color: i === page ? '#0b2545' : '#0694D1',
                          }}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        type="button"
                        disabled={page === totalPages - 1}
                        onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                        className="flex items-center gap-1"
                        style={{ height: 36, padding: '0 12px', borderRadius: 999, border: 'none', background: 'transparent', fontSize: 13, fontWeight: 700, color: page === totalPages - 1 ? '#B9C6D6' : '#0694D1', cursor: page === totalPages - 1 ? 'not-allowed' : 'pointer' }}
                      >
                        Next
                        <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                      </button>
                    </div>
                  </div>
                )}

                <div
                  className="flex flex-wrap items-center justify-between gap-4"
                  style={{ marginTop: 16, padding: '18px 22px', borderRadius: 14, background: 'linear-gradient(90deg, #eaf6fd, #f5fbff)', border: '1px solid #d7ecf9' }}
                >
                  <div>
                    <p className="font-bold text-[15px]" style={{ color: '#0d1b2a', marginBottom: 4 }}>Not sure which batch or format suits you?</p>
                    <p className="text-[13px]" style={{ color: '#5b7690' }}>Tell us your goal and schedule — a Koenig training advisor will help you choose the right option.</p>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-3">
                    <RequestInfoModal
                      courseTitle={catLabel}
                      courseCode="GOV-PS"
                      triggerLabel="Talk to a Training Advisor"
                      triggerClassName="whitespace-nowrap rounded-[10px] bg-[#0694D1] px-[22px] py-[11px] text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(6,148,209,0.3)] hover:brightness-110"
                    />
                    <a
                      href="/corporate-it-training-courses"
                      className="hover:brightness-110"
                      style={{ padding: '11px 22px', fontSize: 13, fontWeight: 700, borderRadius: 10, background: '#fff', color: '#0694D1', whiteSpace: 'nowrap', border: '1.5px solid #B5D4F4' }}
                    >
                      Browse All Courses
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ── REQUEST MORE INFO — same form as az-104/ai-learning-pathways, always open on the page ── */}
      <RequestInfoForm courseTitle="Government & Public Sector Training" courseCode="GOV-PS" />

      {/* ── CASE STUDIES ─────────────────────────────────────────── */}
      <section className="px-4 lg:px-[50px] py-[50px] sm:py-[64px]" style={{ background: '#fff' }}>
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-extrabold text-[26px] sm:text-[38px] leading-tight mb-3" style={{ color: '#0d1b2a' }}>Customised training in secure environments</h2>
            <p className="text-sm sm:text-base mx-auto" style={{ color: '#5b7690', maxWidth: 620 }}>
              How Koenig has trained government and defence teams.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
            <div className="rounded-2xl p-7" style={{ background: '#f7fbfd', border: '1px solid #DCEEFB', borderLeft: '5px solid #0694D1' }}>
              <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: '#0694D1', letterSpacing: '1.4px' }}>Case Study · Government Institution</p>
              <h3 className="font-bold text-xl mb-4" style={{ color: '#0d1b2a' }}>Offline Network Training for High-Security Government Environments</h3>
              <dl className="text-sm" style={{ color: '#33475b', lineHeight: 1.7 }}>
                <dt className="font-bold mt-2.5" style={{ color: '#0d3f5a' }}>Challenge</dt>
                <dd>Advanced routing, switching and DNS training under strict security protocols, with clearances and paperwork at every stage.</dd>
                <dt className="font-bold mt-2.5" style={{ color: '#0d3f5a' }}>What Koenig delivered</dt>
                <dd>In-person, on-site training with offline labs and no internet. Courseware, quotes and compliance forms were reviewed and approved before hand-over.</dd>
                <dt className="font-bold mt-2.5" style={{ color: '#0d3f5a' }}>Result</dt>
                <dd>15 professionals trained under offline conditions, every module customised to the client&apos;s confidentiality requirements.</dd>
              </dl>
              <a
                href="https://www.koenig-solutions.com/assets/media/Customized_Training_Page_Case_Studies/Offline%20Network%20Training%20for%20High-Security%20Government%20Environments%20-%20Case%20Study.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-5 rounded-lg text-sm font-bold transition-colors hover:bg-[#0694D1]/10"
                style={{ color: '#0694D1', border: '1.5px solid #0694D1', padding: '9px 16px' }}
              >
                Read Case Study
                <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" /></svg>
              </a>
            </div>
            <div className="flex flex-col gap-5">
              <div className="rounded-2xl p-6" style={{ background: '#f7fbfd', border: '1px solid #DCEEFB' }}>
                <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: '#0694D1', letterSpacing: '1.2px' }}>Government Defence Organisation</p>
                <h4 className="font-bold text-base mb-2" style={{ color: '#0d1b2a' }}>On-Premise Power BI for High-Security Environments</h4>
                <p className="text-sm mb-3" style={{ color: '#5b7690', lineHeight: 1.6 }}>Power BI Report Server training on secure, on-premise data. 5 defence personnel, 15-day classroom course in Germany.</p>
                <a
                  href="https://www.koenig-solutions.com/assets/media/Customized_Training_Page_Case_Studies/On-Premise%20Power%20BI%20Training%20for%20High-Security%20Environments%20-%20Case%20Study.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg text-sm font-bold transition-colors hover:bg-[#0694D1]/10"
                  style={{ color: '#0694D1', border: '1.5px solid #0694D1', padding: '9px 16px' }}
                >
                  Read Case Study
                  <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" /></svg>
                </a>
              </div>
              <div className="rounded-2xl p-6" style={{ background: '#f7fbfd', border: '1px solid #DCEEFB' }}>
                <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: '#0694D1', letterSpacing: '1.2px' }}>Government Contractor</p>
                <h4 className="font-bold text-base mb-2" style={{ color: '#0d1b2a' }}>Cloud Migration Kickoff with Azure &amp; AWS Training</h4>
                <p className="text-sm mb-3" style={{ color: '#5b7690', lineHeight: 1.6 }}>About 60 technical staff and project managers trained on Azure and AWS fundamentals before moving government projects from VMware.</p>
                <a
                  href="https://www.koenig-solutions.com/assets/media/Customized_Training_Page_Case_Studies/Cloud%20Migration%20Kickoff%20with%20Azure%20and%20AWS%20Training%20-%20Case%20Study.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg text-sm font-bold transition-colors hover:bg-[#0694D1]/10"
                  style={{ color: '#0694D1', border: '1.5px solid #0694D1', padding: '9px 16px' }}
                >
                  Read Case Study
                  <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED PAGES ─────────────────────────────────────────── */}
      <section className="px-4 lg:px-[50px]" style={{ background: '#fff' }}>
        <div className="mx-auto max-w-7xl pt-[50px] pb-[50px] sm:pt-[70px] sm:pb-[70px]">
          <div className="text-center mb-10">
            <h2 className="font-extrabold text-[26px] sm:text-[38px] leading-tight mb-3" style={{ color: '#0d1b2a' }}>More ways to train your teams</h2>
            <p className="text-sm sm:text-base mx-auto" style={{ color: '#5b7690', maxWidth: 560 }}>
              This page is the government and public sector route in. These are Koenig&apos;s other relevant programmes, for when you need something more specific.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RELATED_PAGES.map(r => {
              const isExternal = r.href.startsWith('http')
              return (
                <a
                  key={r.href}
                  href={r.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ border: '1px solid #e3eef4', background: '#fff', display: 'flex', flexDirection: 'column', height: '100%', boxShadow: '0 4px 20px rgba(13,27,42,0.08)' }}
                >
                  <span className="relative block flex-shrink-0 overflow-hidden" style={{ height: 160 }}>
                    <RelatedPageBanner variant={r.banner} />
                  </span>
                  <span className="block p-5 flex-1">
                    <p className="font-bold text-base mb-2" style={{ color: '#0d1b2a' }}>{r.title}</p>
                    <p className="text-sm mb-3" style={{ color: '#5b7690', lineHeight: 1.6 }}>{r.desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: '#0694D1' }}>
                      Explore
                      <svg aria-hidden="true" focusable="false" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" /></svg>
                    </span>
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── LEARNING THAT FITS YOUR LIFE ──────────────────────────── */}
      <LearningFormatsSlider />

      {/* ── PROCUREMENT & COMPLIANCE ─────────────────────────────── */}
      <section className="px-4 lg:px-[50px] py-[50px] sm:py-[64px]" style={{ background: '#fff' }}>
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-extrabold text-[26px] sm:text-[38px] leading-tight mb-3" style={{ color: '#0d1b2a' }}>Built for government procurement</h2>
            <p className="text-sm sm:text-base mx-auto" style={{ color: '#5b7690', maxWidth: 620 }}>
              Security-cleared, compliance-driven training for public sector IT and defence organisations, with procurement handled the way your department needs it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Purchase Orders Accepted',
                desc: 'Raise a PO and pay on your standard invoicing terms — no card payment required up front.',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-5 9l2 2 4-4" />,
              },
              {
                title: 'Security-Cleared Trainers',
                desc: 'Compliance-driven training for public sector IT and defence organisations, with cleared trainers available on request.',
                icon: <><path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><rect x="9.5" y="11" width="5" height="4" rx="1" /><path strokeLinecap="round" d="M10.5 11V9.5a1.5 1.5 0 013 0V11" /></>,
              },
              {
                title: 'Compliance-Ready Reporting',
                desc: 'Attendance, completion, and assessment records formatted for your audit and compliance trail.',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m-7-8h.01M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />,
              },
              {
                title: 'On-Site or Secure Delivery',
                desc: 'Live online as standard, or an instructor at your facility — including access-controlled government sites — via Fly-Me-A-Trainer.',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V11l5 3v-3l5 3v-3l5 3v7H3zM7 21v-4M12 21v-4M17 21v-4" />,
              },
            ].map(c => (
              <div key={c.title} style={{ background: '#f7fbfd', border: '1px solid #DCEEFB', borderRadius: 16, padding: '22px 20px', boxShadow: '0 4px 20px rgba(6,148,209,0.08)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex items-center justify-center rounded-xl flex-shrink-0" style={{ width: 40, height: 40, background: 'rgba(6,148,209,0.12)' }}>
                    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={1.8}>{c.icon}</svg>
                  </span>
                  <p className="font-bold text-base" style={{ color: '#0d1b2a' }}>{c.title}</p>
                </div>
                <p className="text-sm" style={{ color: '#5b7690', lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>
          <div
            className="flex flex-wrap items-center justify-between gap-4"
            style={{ marginTop: 28, padding: '18px 22px', borderRadius: 14, background: 'linear-gradient(90deg, #eaf6fd, #f5fbff)', border: '1px solid #d7ecf9' }}
          >
            <div>
              <p className="font-bold text-[15px]" style={{ color: '#0d1b2a', marginBottom: 4 }}>Need a framework agreement or a tailored contract?</p>
              <p className="text-[13px]" style={{ color: '#5b7690' }}>Tell us your department's procurement process — a training advisor will work out the right contracting path.</p>
            </div>
            <RequestInfoModal
              courseTitle="Government & Public Sector Training"
              courseCode="GOV-PS"
              triggerLabel="Talk to a Training Advisor"
              triggerClassName="flex-shrink-0 whitespace-nowrap rounded-[10px] bg-[#0694D1] px-[22px] py-[11px] text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(6,148,209,0.3)] hover:brightness-110"
            />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS — horizontal scroll ─────────────────────── */}
      <section className="px-4 lg:px-[50px] py-[50px] sm:py-[64px]" style={{ background: '#f7fbfd' }}>
        <style>{`
          .ailp-testi-row { scrollbar-width: none; }
          .ailp-testi-row::-webkit-scrollbar { display: none; }
        `}</style>
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-extrabold text-[26px] sm:text-[38px] leading-tight mb-3" style={{ color: '#0d1b2a' }}>What public sector teams say about training with Koenig</h2>
            <p className="text-sm sm:text-base mx-auto" style={{ color: '#5b7690', maxWidth: 560 }}>
              Real feedback from government and public sector teams who booked training through this page.
            </p>
          </div>
          <div
            ref={testiRowRef}
            className="ailp-testi-row flex gap-5 overflow-x-auto"
            style={{ scrollSnapType: 'x mandatory', paddingBottom: 8 }}
            onMouseEnter={() => { testiHoverRef.current = true }}
            onMouseLeave={() => { testiHoverRef.current = false }}
            onScroll={updateTestiBounds}
          >
            {GOV_TESTIMONIALS.map(t => {
              return (
                <div
                  key={t.name}
                  className="flex-shrink-0"
                  style={{ width: 300, scrollSnapAlign: 'start', borderRadius: 16, overflow: 'hidden', background: '#fff', border: '1px solid #DCEEFB', boxShadow: '0 2px 12px rgba(6,148,209,0.07)', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '18px 18px 14px' }}>
                    <div style={{ marginBottom: 8, fontSize: 13, color: '#FBBF24' }}>★★★★★</div>
                    <p style={{ margin: '0 0 14px', fontSize: 13, lineHeight: 1.7, color: '#2d4a6a', flex: 1, display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>&quot;{t.quote}&quot;</p>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#0d1b2a', lineHeight: 1.3 }}>{t.name}</p>
                      <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: '#0694D1' }}>{t.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between" style={{ borderTop: '1px solid #E8F4FA', background: '#F8FCFF', padding: '10px 18px' }}>
                    <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: '#0d1b2a' }}>{t.pathway} Learner</p>
                    <span style={{ background: '#E8F4FA', color: '#0569a8', borderRadius: 20, padding: '2px 10px', fontSize: 11, fontWeight: 700 }}>✓ Verified</span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex items-center justify-center" style={{ gap: 16, marginTop: 20 }}>
            <button
              type="button"
              onClick={() => scrollTesti('left')}
              disabled={testiAtStart}
              aria-label="Previous"
              style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(6,148,209,0.3)', background: 'rgba(6,148,209,0.08)', color: '#0694D1', cursor: testiAtStart ? 'default' : 'pointer', opacity: testiAtStart ? 0.35 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <button
              type="button"
              onClick={() => scrollTesti('right')}
              disabled={testiAtEnd}
              aria-label="Next"
              style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(6,148,209,0.3)', background: 'rgba(6,148,209,0.08)', color: '#0694D1', cursor: testiAtEnd ? 'default' : 'pointer', opacity: testiAtEnd ? 0.35 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="px-4 lg:px-[50px] relative overflow-hidden pt-[50px] pb-[50px] sm:pt-[70px] sm:pb-[70px]" style={{ background: '#f0f9ff' }}>
        <div className="pointer-events-none absolute left-0 bottom-0 h-[450px] w-[450px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,148,209,0.30) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(77,191,239,0.28) 0%, transparent 70%)' }} />

        <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10 lg:gap-16">
          <div className="lg:sticky lg:top-24 self-start">
            <h2 className="font-extrabold text-[28px] sm:text-[36px] leading-tight mb-4" style={{ color: '#0d1b2a' }}>
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base mb-8" style={{ color: '#5b7690' }}>
              Still deciding which pathway fits? A learning advisor can map one to your team in a 15-minute call.
            </p>
            <RequestInfoModal
              courseTitle="Government & Public Sector Training"
              courseCode="GOV-PS"
              triggerLabel="Talk to an Advisor"
              triggerClassName="inline-block rounded-lg bg-[#0694D1] px-6 py-3 text-sm font-bold tracking-wide text-white transition-all hover:opacity-90 active:scale-[0.98]"
            />
          </div>

          <div className="rounded-3xl px-6 sm:px-8" style={{ background: '#fff', boxShadow: '0 20px 50px rgba(6,148,209,0.12)' }}>
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className={i !== FAQS.length - 1 ? 'border-b' : ''} style={{ borderColor: '#e9f2f8' }}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left">
                    <span className="font-bold text-base sm:text-lg leading-snug" style={{ color: '#0d1b2a' }}>{f.q}</span>
                    <span className="flex-shrink-0 flex items-center justify-center rounded-full" style={{ width: 32, height: 32, background: '#e3f3fb', color: '#0694D1' }}>
                      {isOpen
                        ? <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.5}><path strokeLinecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
                        : <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.5}><path strokeLinecap="round" d="M12 5v14M5 12h14"/></svg>}
                    </span>
                  </button>
                  <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows 0.35s ease' }}>
                    <div style={{ overflow: 'hidden' }}>
                      <div className="rounded-xl p-5 mb-5 text-sm sm:text-base" style={{ background: '#f7fbfd', border: '1px solid #e3eef4', color: '#33475b', lineHeight: 1.7 }}>
                        {f.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA banner */}
      <section className="px-4 lg:px-[50px] py-[50px] sm:py-[64px]" style={{ background: 'radial-gradient(ellipse at 50% 30%, #0D3F5A 0%, #071B2E 55%, #040C18 100%)' }}>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-extrabold text-[26px] sm:text-[34px] leading-tight mb-3" style={{ color: '#fff' }}>
            Still not sure which pathway fits your role?
          </h2>
          <p className="text-sm sm:text-base mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Talk to a learning advisor — they&apos;ll map the right pathway to your team in a 15-minute call.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <RequestInfoModal
              courseTitle="Government & Public Sector Training"
              courseCode="GOV-PS"
              triggerLabel="Get Free Advice"
              triggerClassName="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white transition-all hover:opacity-90 active:scale-[0.98] bg-[#1DA7E0] shadow-[0_8px_24px_rgba(29,167,224,0.35)]"
            />
            <a href="#pathways" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10 active:scale-[0.98]" style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.4)' }}>
              Browse Pathways
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
