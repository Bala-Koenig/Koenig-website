'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SiteFooter from '@/components/SiteFooter'

/* ─── Icons (inline SVG, stroke-based, matches site convention) ─── */

function Icon({ path, size = 22 }: { path: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      {path}
    </svg>
  )
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`mb-3 inline-block rounded-full border px-4 py-1 text-xs font-bold uppercase tracking-widest ${
        dark ? 'border-koenig-blue/40 bg-koenig-blue/10 text-[#38bdf8]' : 'border-koenig-blue/20 bg-koenig-blue/10 text-koenig-blue'
      }`}
    >
      {children}
    </span>
  )
}

const ICONS = {
  doc: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="13" y2="17" /></>,
  convert: <><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></>,
  video: <><rect x="2" y="5" width="14" height="14" rx="2" /><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" /><path d="M16 9.5 22 7v10l-6-2.5" /></>,
  translate: <><path d="M5 8h8M9 5v3m0 0c0 3-2 6-6 7m9-7c-1 3-3 5-5 6m8 5-3-7-3 7m1.5-2h3" /></>,
  upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></>,
  check: <polyline points="20 6 9 17 4 12" />,
  monitor: <><rect x="2" y="4" width="20" height="13" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></>,
  film: <><rect x="2" y="3" width="20" height="18" rx="2" /><line x1="7" y1="3" x2="7" y2="21" /><line x1="17" y1="3" x2="17" y2="21" /><line x1="2" y1="9" x2="22" y2="9" /><line x1="2" y1="15" x2="22" y2="15" /></>,
  team: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.3 2.9-6 6.5-6s6.5 2.7 6.5 6" /><path d="M16 4.3a3.5 3.5 0 0 1 0 6.9" /><path d="M21.5 20c0-2.8-2.1-5.1-5-5.8" /></>,
  slides: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  plug: <><path d="M9 2v4M15 2v4M7 10h10v3a5 5 0 0 1-10 0z" /><path d="M12 18v4" /></>,
  coin: <><circle cx="12" cy="12" r="9" /><path d="M12 7v10M9.5 9.5c0-1.4 1.1-2.2 2.5-2.2s2.5.8 2.5 2c0 2.2-5 1.4-5 3.7 0 1.2 1.1 2 2.5 2s2.5-.8 2.5-2.2" /></>,
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.5-8.98A5.5 5.5 0 0 1 17.3 8 4 4 0 0 1 17 18H7z" />,
  shield: <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3z" />,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /><rect x="9" y="9" width="6" height="6" rx="1" /></>,
  briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path d="M2 13h20" /></>,
  clipboardCheck: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1z" /><path d="m9 13 2 2 4-4" /></>,
  help: <><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  build: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
  cursor: <><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" /><path d="M13 13l6 6" /></>,
  layout: <><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></>,
  quiz: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4" /><line x1="12" y1="16.5" x2="12.01" y2="16.5" /></>,
  zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
}

/* ─── Data ─── */

const NEED_POINTS = [
  { icon: ICONS.team, title: 'No in-house content team', desc: 'You need training material but no one on the team builds e-learning content.' },
  { icon: ICONS.slides, title: 'Material stuck in slides and documents', desc: 'Good knowledge already exists — it just needs turning into something learners can actually use.' },
  { icon: ICONS.plug, title: 'Content that must work in the system you already use', desc: 'You have an LMS in place, and whatever we build has to work in it, not replace it.' },
]

const SERVICES = [
  { icon: ICONS.cursor, title: 'Interactive e-learning modules', desc: 'Self-paced lessons with activities.', featured: true },
  { icon: ICONS.layout, title: 'Instructional design', desc: 'Turning raw material into a structured course.' },
  { icon: ICONS.quiz, title: 'Assessments and quizzes', desc: 'Knowledge checks and final tests.' },
  { icon: ICONS.zap, title: 'Microlearning', desc: 'Short, focused lessons.' },
  { icon: ICONS.doc, title: 'Custom courses', desc: 'Built from your documents, slides, SOPs or expert inputs.' },
  { icon: ICONS.convert, title: 'Content conversion', desc: 'PPTs, PDFs and existing videos turned into e-learning modules.' },
  { icon: ICONS.video, title: 'Video content', desc: 'Finished video files you can use directly — no LMS needed.' },
  { icon: ICONS.translate, title: 'Translation', desc: 'Your courses in other languages.' },
  { icon: ICONS.upload, title: 'LMS upload', desc: 'We upload the content into your LMS and test it.' },
]

const SUBJECT_AREAS = [
  { label: 'IT', icon: ICONS.monitor },
  { label: 'Cloud', icon: ICONS.cloud },
  { label: 'Cybersecurity', icon: ICONS.shield },
  { label: 'Data and AI', icon: ICONS.chip },
  { label: 'Business and professional skills', icon: ICONS.briefcase },
  { label: 'Compliance', icon: ICONS.clipboardCheck },
]

const HOW_IT_WORKS = [
  { label: 'Discuss scope', icon: ICONS.team },
  { label: 'Plan the content', icon: ICONS.slides },
  { label: 'Build', icon: ICONS.build },
  { label: 'Your review', icon: ICONS.eye },
  { label: 'Deliver', sub: '(LMS upload or files to use directly)', icon: ICONS.upload },
]

const HOW_START_DELAY = 300
const HOW_STEP_DELAY = 900

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Do we need to use LearNova LMS?',
    a: (
      <>
        Content-only works with any LMS you already have. If you don&apos;t have one yet, we also offer{' '}
        <a href="https://www.koenig-solutions.com/learnova" className="font-semibold text-koenig-blue hover:underline">LearNova</a>, our own LMS — happy to set that up for you too.
      </>
    ),
  },
  { q: 'Which package formats do you support?', a: 'SCORM 1.2, SCORM 2004, xAPI and cmi5.' },
  { q: 'Can you upload the content into our LMS?', a: 'Yes, and we test it there.' },
  { q: 'We do not have an LMS. Can we still use the content?', a: 'Yes — as video, interactive web courses (HTML5), or documents and slides.' },
  { q: 'Can you work from our existing material?', a: 'Yes.' },
  { q: 'Can you translate the courses?', a: 'Yes. Tell us the languages you need.' },
]

const CONTENT_FORMAT_OPTIONS = ['My LMS', 'Files to use directly', 'Both', 'Not sure', 'I also need an LMS'] as const
type ContentFormat = (typeof CONTENT_FORMAT_OPTIONS)[number]

const PAGE_NAV = [
  { href: '#services', label: 'Services' },
  { href: '#delivery', label: 'Delivery' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#faqs', label: 'FAQs' },
]

export default function ContentServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = PAGE_NAV
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => !!el)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const howRef = useRef<HTMLDivElement>(null)
  const [howVisible, setHowVisible] = useState(false)

  useEffect(() => {
    const el = howRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHowVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    contentFormat: 'My LMS' as ContentFormat,
    lmsName: '',
    topics: '',
    hours: '',
    languages: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [previewSubmitted, setPreviewSubmitted] = useState(false)

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((p) => ({ ...p, [key]: value }))
    setPreviewSubmitted(false)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid work email.'
    if (!form.company.trim()) nextErrors.company = 'Please enter your company name.'
    if (!form.topics.trim()) nextErrors.topics = 'Please tell us the topics you need content for.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setPreviewSubmitted(false)
      return
    }

    // TODO (backend): wire this up to the CRM/RMS or a mail service. This is a
    // design-only preview — no data is sent or stored anywhere.
    setPreviewSubmitted(true)
  }

  const showLmsName = form.contentFormat === 'My LMS' || form.contentFormat === 'Both'
  const needsLearnova = form.contentFormat === 'I also need an LMS'

  const inputStyle: React.CSSProperties = {
    background: '#fff',
    border: '1.5px solid #C7D9E8',
    color: '#093148',
    boxShadow: '0 1px 3px rgba(6,148,209,0.06)',
  }
  const inputCls = 'cs-field w-full rounded-xl px-4 py-[11px] text-sm placeholder-koenig-muted/70 outline-none transition-all'
  const labelCls = 'mb-1.5 block text-sm font-medium text-koenig-dark'

  return (
    <div>
      <Navbar />

      {/* ── BREADCRUMB ───────────────────────────────────────────── */}
      <div className="border-b border-koenig-border bg-white px-4 py-3 lg:px-[50px]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs text-koenig-muted">
          <Link href="/" className="hover:text-koenig-blue">Home</Link>
          <span>/</span>
          <span className="text-koenig-dark">Content Services</span>
        </div>
      </div>

      {/* ── IN-PAGE QUICK NAV ────────────────────────────────────── */}
      <div className="sticky top-0 z-20 border-b border-koenig-border bg-white/95 px-4 py-2.5 backdrop-blur lg:px-[50px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="hidden gap-9 sm:flex">
            {PAGE_NAV.map((n) => {
              const isActive = activeSection === n.href.slice(1)
              return (
                <a
                  key={n.href}
                  href={n.href}
                  className={`relative pb-1 text-sm font-semibold transition ${isActive ? 'text-koenig-blue' : 'text-koenig-gray hover:text-koenig-blue'}`}
                >
                  {n.label}
                  <span
                    className="absolute -bottom-[1px] left-0 h-[2px] w-full rounded-full bg-koenig-blue transition-transform duration-300 ease-out"
                    style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                </a>
              )
            })}
          </div>
          <a
            href="#enquiry"
            className="ml-auto whitespace-nowrap rounded-lg bg-koenig-blue px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-koenig-accent sm:text-sm sm:px-5 sm:py-2.5"
          >
            Discuss your content
          </a>
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 py-12 lg:px-[50px] sm:py-16" style={{ background: 'linear-gradient(135deg,#061e30 0%,#093148 50%,#062240 100%)' }}>
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: 'radial-gradient(circle at 80% 10%, rgba(6,148,209,0.25), transparent 55%)' }} />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <Eyebrow dark>Content-Only Services</Eyebrow>
            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Your platform, your way. <span className="text-[#38bdf8]">We build the content.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/65 sm:text-base lg:mx-0">
              Custom learning content — including interactive e-learning modules — ready for your LMS or delivered as video, interactive web courses, or documents you can use directly.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <a href="#enquiry" className="w-full rounded-lg bg-koenig-blue px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-koenig-blue/30 transition hover:bg-koenig-accent sm:w-auto">
                Discuss your content
              </a>
              <a href="#delivery" className="text-sm font-semibold text-white/75 underline-offset-4 transition hover:text-white hover:underline">
                See delivery options
              </a>
            </div>
          </div>

          {/* Illustration: content flowing to two destinations — an LMS and ready-to-use files */}
          <div className="mx-auto w-full max-w-sm">
            <div
              className="relative rounded-2xl border border-white/15 p-5 sm:p-6"
              style={{ background: 'rgba(255,255,255,0.04)', boxShadow: '0 20px 50px rgba(0,0,0,0.25)' }}
            >
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#38bdf8]/15 text-[#38bdf8]">
                  <Icon path={ICONS.doc} size={18} />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Your Content</p>
                  <p className="text-[11px] text-white/50">Docs, slides, SOPs, expert input</p>
                </div>
              </div>

              <div className="relative my-3 flex items-center justify-center" aria-hidden="true">
                <svg width="100%" height="36" viewBox="0 0 220 36" fill="none" className="text-white/25">
                  <path d="M110 0v10M110 10c0 10-40 8-80 16M110 10c0 10 40 8 80 16" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
                  <path d="M26 24l4 2-1 4.5M194 24l-4 2 1 4.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-4 text-center transition hover:border-[#38bdf8]/40 hover:bg-white/[0.14]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
                    <Icon path={ICONS.monitor} size={18} />
                  </span>
                  <p className="text-xs font-bold text-white">Your LMS</p>
                  <p className="text-[10px] text-white/50">SCORM · xAPI · cmi5</p>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-4 text-center transition hover:border-[#38bdf8]/40 hover:bg-white/[0.14]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
                    <Icon path={ICONS.film} size={18} />
                  </span>
                  <p className="text-xs font-bold text-white">Files to Use Directly</p>
                  <p className="text-[10px] text-white/50">Video · Web · Docs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE NEED ─────────────────────────────────────────────── */}
      <section className="px-4 py-12 lg:px-[50px] sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <Eyebrow>The Challenge</Eyebrow>
          <div className="mt-6 grid grid-cols-1 gap-5 text-left sm:grid-cols-3">
            {NEED_POINTS.map((p) => (
              <div
                key={p.title}
                className="group rounded-2xl bg-white p-5 transition-all duration-300 hover:-translate-y-1"
                style={{ border: '1.5px solid rgba(6,148,209,0.12)', boxShadow: '0 2px 10px rgba(6,148,209,0.07)' }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-koenig-blue/10 text-koenig-blue transition-colors group-hover:bg-koenig-blue group-hover:text-white">
                    <Icon path={p.icon} />
                  </span>
                  <p className="text-sm font-bold text-koenig-dark">{p.title}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-koenig-muted">{p.desc}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-8 text-xl font-bold text-koenig-dark sm:text-2xl">You know what your people need to learn. We build it.</h2>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <section id="services" className="scroll-mt-20 px-4 py-12 lg:px-[50px] sm:py-16" style={{ background: '#EEF2FB' }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <Eyebrow>What We Build</Eyebrow>
            <h2 className="text-xl font-bold text-koenig-dark sm:text-2xl">E-learning services</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-koenig-muted">Everything needed to turn what you know into content your team can use.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="group relative rounded-2xl bg-white p-6 transition-all duration-300 hover:-translate-y-1"
                style={
                  s.featured
                    ? { border: '1.5px solid rgba(6,148,209,0.45)', boxShadow: '0 8px 28px rgba(6,148,209,0.18)', background: 'linear-gradient(180deg, rgba(6,148,209,0.05), #fff 55%)' }
                    : { border: '1.5px solid rgba(6,148,209,0.12)', boxShadow: '0 2px 10px rgba(6,148,209,0.07)' }
                }
              >
                {s.featured && (
                  <span
                    className="absolute right-5 top-5 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white"
                    style={{ background: 'linear-gradient(135deg,#0694D1,#076D9D)' }}
                  >
                    Most Popular
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#0694D1,#076D9D)' }}>
                    <Icon path={s.icon} />
                  </span>
                  <p className="text-base font-bold text-koenig-dark">{s.title}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-koenig-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DELIVERY OPTIONS ─────────────────────────────────────── */}
      <section id="delivery" className="scroll-mt-20 relative overflow-hidden px-4 py-12 lg:px-[50px] sm:py-16" style={{ background: 'linear-gradient(135deg,#061e30 0%,#093148 50%,#062240 100%)' }}>
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: 'radial-gradient(circle at 15% 90%, rgba(6,148,209,0.25), transparent 55%)' }} />
        <div className="relative mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <Eyebrow dark>Choose Your Format</Eyebrow>
            <h2 className="text-xl font-bold text-white sm:text-2xl">Delivery options</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/65">Two ways to receive your content — pick whichever fits how your team actually learns.</p>
          </div>

          <div style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: 20, boxShadow: '0 20px 50px rgba(0,0,0,0.25)', background: 'rgba(255,255,255,0.03)' }} className="p-5 sm:p-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div
                className="relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7"
                style={{ border: '1.5px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.04)' }}
              >
                <span className="absolute right-5 top-5 rounded-full border border-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white/70">
                  Needs an LMS
                </span>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#0694D1,#076D9D)' }}>
                    <Icon path={ICONS.plug} />
                  </span>
                  <p className="text-lg font-extrabold text-white">For your LMS</p>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {['SCORM 1.2', 'SCORM 2004', 'xAPI', 'cmi5'].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                      <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-[#38bdf8]/15 text-[#38bdf8]"><Icon path={ICONS.check} size={10} /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-white/50">Tested in your LMS. We can upload it for you.</p>
              </div>

              <div
                className="relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7"
                style={{ border: '1.5px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.04)' }}
              >
                <span className="absolute right-5 top-5 rounded-full border border-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white/70">
                  Works anywhere
                </span>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Icon path={ICONS.film} />
                  </span>
                  <p className="text-lg font-extrabold text-white">Use it directly</p>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {['Videos (MP4)', 'Interactive web courses (HTML5) — for your website or intranet', 'Documents and slides — guides and trainer decks'].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                      <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-white"><Icon path={ICONS.check} size={10} /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-white/50">
                  Choose an LMS package if you need completion or score tracking.
                </p>
              </div>
            </div>

            <p className="mt-6 text-center text-sm font-semibold text-white">
              Not sure which you need? We will help you choose.
            </p>
          </div>
        </div>
      </section>

      {/* ── LEARNOVA CROSS-LINK ──────────────────────────────────── */}
      <section className="px-4 py-10 lg:px-[50px]">
        <div
          className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl px-6 py-6 text-center sm:flex-row sm:text-left"
          style={{ border: '1.5px solid rgba(6,148,209,0.15)', background: 'linear-gradient(135deg, rgba(6,148,209,0.05), rgba(7,109,157,0.05))' }}
        >
          <div>
            <p className="text-sm font-bold text-koenig-dark">Need the platform too?</p>
            <p className="mt-1 text-sm text-koenig-muted">LearNova is our full LMS — it pairs naturally with the content we build here.</p>
          </div>
          <a
            href="https://www.koenig-solutions.com/learnova"
            className="flex-shrink-0 whitespace-nowrap rounded-lg bg-koenig-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-koenig-accent"
          >
            See LearNova →
          </a>
        </div>
      </section>

      {/* ── SUBJECT AREAS ────────────────────────────────────────── */}
      <section className="px-4 py-12 lg:px-[50px] sm:py-16" style={{ background: '#EEF2FB' }}>
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-xl font-bold text-koenig-dark sm:text-2xl">Subject areas</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {SUBJECT_AREAS.map((s) => (
              <span
                key={s.label}
                className="group flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-koenig-dark transition hover:border-koenig-blue hover:text-koenig-blue"
                style={{ border: '1.5px solid #e3eef4' }}
              >
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-koenig-blue/10 text-koenig-blue transition-colors group-hover:bg-koenig-blue group-hover:text-white">
                  <Icon path={s.icon} size={13} />
                </span>
                {s.label}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <p className="text-sm text-koenig-muted">Have another topic?</p>
            <a
              href="#enquiry"
              className="rounded-lg border border-koenig-blue px-4 py-1.5 text-sm font-semibold text-koenig-blue transition hover:bg-koenig-blue hover:text-white"
            >
              Tell us about it.
            </a>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section id="how-it-works" className="scroll-mt-20 px-4 py-12 lg:px-[50px] sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="text-xl font-bold text-koenig-dark sm:text-2xl">How it works</h2>
          </div>
          <style>{`
            @keyframes csStepIconPop {
              0% { opacity: 0; transform: scale(0.3) translateY(6px); }
              55% { opacity: 1; transform: scale(1.2) translateY(-2px); }
              75% { transform: scale(0.95) translateY(0); }
              100% { opacity: 1; transform: scale(1) translateY(0); }
            }
            @keyframes csStepIconLoop {
              0%, 100% { transform: scale(1) translateY(0); }
              50% { transform: scale(1.12) translateY(-3px); }
            }
          `}</style>
          <div ref={howRef} className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
            {/* track + traveling progress line (desktop only) — lights up one circle at a time */}
            <div className="pointer-events-none absolute left-[22px] right-[22px] top-[22px] hidden h-0.5 sm:block" style={{ background: 'rgba(6,148,209,0.12)' }} />
            <div
              className="pointer-events-none absolute left-[22px] top-[22px] hidden h-0.5 sm:block"
              style={{
                background: 'linear-gradient(to right,#0694D1,#076D9D)',
                boxShadow: '0 0 8px rgba(6,148,209,0.6)',
                width: howVisible ? 'calc(100% - 44px)' : '0%',
                transition: `width ${HOW_STEP_DELAY * (HOW_IT_WORKS.length - 1)}ms linear`,
                transitionDelay: howVisible ? `${HOW_START_DELAY}ms` : '0ms',
              }}
            />

            {HOW_IT_WORKS.map((step, i) => {
              const reachDelay = HOW_START_DELAY + i * HOW_STEP_DELAY
              return (
                <div
                  key={step.label}
                  className="relative z-10 flex flex-1 items-center gap-4 transition-all duration-[400ms] ease-out sm:flex-col sm:items-center sm:gap-3 sm:text-center"
                  style={{
                    opacity: howVisible ? 1 : 0,
                    transform: howVisible ? 'translateY(0)' : 'translateY(16px)',
                  }}
                >
                  {/* icon above the circle — pops in when this step is reached, then keeps bouncing on a loop */}
                  <span
                    className="mb-2 hidden h-9 w-9 items-center justify-center rounded-full text-koenig-blue sm:flex"
                    style={{
                      background: '#e7f3fb',
                      opacity: howVisible ? 1 : 0,
                      transform: howVisible ? 'scale(1)' : 'scale(0.3)',
                      animationName: howVisible ? 'csStepIconPop, csStepIconLoop' : 'none',
                      animationDuration: '700ms, 1600ms',
                      animationTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1), ease-in-out',
                      animationDelay: `${reachDelay}ms, ${reachDelay + 700}ms`,
                      animationIterationCount: '1, infinite',
                      animationFillMode: 'both, both',
                    }}
                  >
                    <Icon path={step.icon} size={18} />
                  </span>
                  <div className="flex items-center sm:w-full sm:justify-center">
                    <span
                      className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white transition-transform duration-300 hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg,#0694D1,#076D9D)',
                        boxShadow: '0 4px 14px rgba(6,148,209,0.35)',
                      }}
                    >
                      {i + 1}
                      {/* gray "not reached yet" mask — fades out one circle at a time to reveal the blue circle beneath */}
                      <span
                        className="absolute inset-0 flex items-center justify-center rounded-full"
                        style={{
                          background: '#e7eef4',
                          color: '#90a3b0',
                          opacity: howVisible ? 0 : 1,
                          transition: 'opacity 550ms ease-out',
                          transitionDelay: `${reachDelay}ms`,
                        }}
                      >
                        {i + 1}
                      </span>
                    </span>
                  </div>
                  <div
                    className="transition-all duration-[400ms] ease-out"
                    style={{
                      opacity: howVisible ? 1 : 0,
                      transform: howVisible ? 'translateY(0)' : 'translateY(6px)',
                      transitionDelay: `${reachDelay}ms`,
                    }}
                  >
                    <p className="text-sm font-bold text-koenig-dark">{step.label}</p>
                    {step.sub && <p className="text-xs text-koenig-muted">{step.sub}</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── PRICING NOTE ─────────────────────────────────────────── */}
      <section className="px-4 py-8 lg:px-[50px]" style={{ background: '#EEF2FB' }}>
        <div className="mx-auto flex max-w-3xl items-center justify-center gap-3 rounded-xl border border-koenig-border bg-white px-5 py-4 text-center sm:text-left">
          <span className="hidden h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-koenig-blue/10 text-koenig-blue sm:flex">
            <Icon path={ICONS.coin} size={18} />
          </span>
          <p className="text-sm font-semibold text-koenig-dark">
            Priced per hour of content. Final pricing is agreed once the scope is finalised.
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section id="faqs" className="scroll-mt-20 relative overflow-hidden px-4 lg:px-[50px] pt-[50px] pb-[50px] sm:pt-[70px] sm:pb-[70px]" style={{ background: '#ffffff' }}>
        <div className="pointer-events-none absolute left-0 bottom-0 h-[450px] w-[450px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,148,209,0.30) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(77,191,239,0.28) 0%, transparent 70%)' }} />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
          <div className="self-start text-center lg:sticky lg:top-24 lg:text-left">
            <h2 className="mb-4 text-[28px] font-extrabold leading-tight sm:text-[36px]" style={{ color: '#0d1b2a' }}>
              FAQs
            </h2>
            <p className="mb-8 text-sm sm:text-base" style={{ color: '#5b7690' }}>
              Still have a question about how the content service works? Get in touch and we will answer it directly.
            </p>
            <a
              href="#enquiry"
              className="inline-block rounded-lg bg-[#0694D1] px-6 py-3 text-sm font-bold tracking-wide text-white transition-all hover:opacity-90 active:scale-[0.98]"
            >
              Discuss your content
            </a>
          </div>

          <div className="rounded-3xl px-6 sm:px-8" style={{ background: '#fff', border: '1px solid #e3eef4', boxShadow: '0 20px 50px rgba(6,148,209,0.12)' }}>
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i
              return (
                <div key={f.q} className={i !== FAQS.length - 1 ? 'border-b' : ''} style={{ borderColor: '#e9f2f8' }}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left" aria-expanded={isOpen}>
                    <span className="text-base font-bold leading-snug sm:text-lg" style={{ color: '#0d1b2a' }}>{f.q}</span>
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full" style={{ background: '#e3f3fb', color: '#0694D1' }}>
                      {isOpen
                        ? <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.5}><path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
                        : <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.5}><path strokeLinecap="round" d="M12 5v14M5 12h14" /></svg>}
                    </span>
                  </button>
                  <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows 0.35s ease' }}>
                    <div style={{ overflow: 'hidden' }}>
                      <div className="mb-5 rounded-xl p-5 text-sm sm:text-base" style={{ background: '#f7fbfd', border: '1px solid #e3eef4', color: '#33475b', lineHeight: 1.7 }}>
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

      {/* ── ENQUIRY FORM ─────────────────────────────────────────── */}
      <section
        id="enquiry"
        className="scroll-mt-20 px-[15px] py-[15px] sm:px-4 sm:py-10 lg:px-[50px]"
        style={{ background: 'radial-gradient(ellipse at 68% 48%, rgba(6,148,209,0.10) 0%, rgba(6,148,209,0.04) 38%, transparent 65%), #F3FAFD' }}
      >
        <style>{`
          .cs-field:focus {
            border-color: #0694D1 !important;
            box-shadow: 0 10px 20px -8px rgba(6,148,209,0.35), 0 0 0 3px rgba(6,148,209,0.15) !important;
          }
        `}</style>
        <div className="mx-auto max-w-2xl">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-koenig-blue/15 bg-white p-6 sm:p-8"
            style={{ boxShadow: '0 0 80px 10px rgba(6,148,209,0.2), 0 25px 50px -12px rgba(0,0,0,0.2)' }}
          >
            <div className="mb-6 text-center">
              <Eyebrow>Let&apos;s Talk</Eyebrow>
              <h2 className="text-2xl font-bold text-koenig-dark">Discuss your content</h2>
              <p className="mt-1.5 text-sm text-koenig-muted">Tell us what you need — we will come back with how we would approach it.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="cs-name" className={labelCls}>Name <span className="text-red-500">*</span></label>
                <input
                  id="cs-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  className={inputCls}
                  style={inputStyle}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-xs font-semibold text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="cs-email" className={labelCls}>Work email <span className="text-red-500">*</span></label>
                <input
                  id="cs-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  className={inputCls}
                  style={inputStyle}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-1 text-xs font-semibold text-red-500">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="cs-company" className={labelCls}>Company <span className="text-red-500">*</span></label>
                <input
                  id="cs-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => set('company', e.target.value)}
                  className={inputCls}
                  style={inputStyle}
                  aria-invalid={!!errors.company}
                />
                {errors.company && <p className="mt-1 text-xs font-semibold text-red-500">{errors.company}</p>}
              </div>
              <div>
                <label htmlFor="cs-format" className={labelCls}>How do you want the content?</label>
                <div className="relative">
                  <select
                    id="cs-format"
                    value={form.contentFormat}
                    onChange={(e) => set('contentFormat', e.target.value as ContentFormat)}
                    className="cs-field w-full appearance-none rounded-xl px-4 py-[11px] text-sm outline-none transition-all"
                    style={{ ...inputStyle, color: '#093148' }}
                  >
                    {CONTENT_FORMAT_OPTIONS.map((o) => <option key={o} value={o} style={{ background: '#fff', color: '#093148' }}>{o}</option>)}
                  </select>
                  <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-koenig-muted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                </div>
              </div>
            </div>

            {needsLearnova && (
              <div className="mt-3 rounded-xl border border-koenig-blue/20 bg-koenig-blue/5 p-4 text-center sm:text-left">
                <p className="text-sm font-semibold text-koenig-dark">Looking for a platform as well as content?</p>
                <p className="mt-1 text-sm text-koenig-muted">LearNova is our full LMS. You can explore it directly, or keep filling this form and we will help you set up both together.</p>
                <a
                  href="https://www.koenig-solutions.com/learnova"
                  className="mt-3 inline-block rounded-lg bg-koenig-blue px-4 py-2 text-sm font-bold text-white transition hover:bg-koenig-accent"
                >
                  Go to LearNova
                </a>
              </div>
            )}

            {showLmsName && (
              <div className="mt-3">
                <label htmlFor="cs-lms" className={labelCls}>LMS name <span className="font-normal text-koenig-muted">(optional)</span></label>
                <input
                  id="cs-lms"
                  type="text"
                  value={form.lmsName}
                  onChange={(e) => set('lmsName', e.target.value)}
                  placeholder="e.g. Moodle, Cornerstone, SAP SuccessFactors"
                  className={inputCls}
                  style={inputStyle}
                />
              </div>
            )}

            <div className="mt-3">
              <label htmlFor="cs-topics" className={labelCls}>Topics <span className="text-red-500">*</span></label>
              <input
                id="cs-topics"
                type="text"
                value={form.topics}
                onChange={(e) => set('topics', e.target.value)}
                placeholder="e.g. Cloud security onboarding, compliance refresher"
                className={inputCls}
                style={inputStyle}
                aria-invalid={!!errors.topics}
              />
              {errors.topics && <p className="mt-1 text-xs font-semibold text-red-500">{errors.topics}</p>}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="cs-hours" className={labelCls}>Estimated hours of content <span className="font-normal text-koenig-muted">(optional)</span></label>
                <input
                  id="cs-hours"
                  type="number"
                  min={0}
                  value={form.hours}
                  onChange={(e) => set('hours', e.target.value)}
                  className={inputCls}
                  style={inputStyle}
                />
              </div>
              <div>
                <label htmlFor="cs-languages" className={labelCls}>Languages <span className="font-normal text-koenig-muted">(optional)</span></label>
                <input
                  id="cs-languages"
                  type="text"
                  value={form.languages}
                  onChange={(e) => set('languages', e.target.value)}
                  placeholder="e.g. French, Spanish"
                  className={inputCls}
                  style={inputStyle}
                />
              </div>
            </div>

            <div className="mt-3">
              <label htmlFor="cs-message" className={labelCls}>Message <span className="font-normal text-koenig-muted">(optional)</span></label>
              <textarea
                id="cs-message"
                rows={4}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                className="cs-field w-full resize-none rounded-xl px-4 py-3 text-[13px] text-koenig-dark placeholder-koenig-muted/70 outline-none transition-all"
                style={inputStyle}
              />
            </div>

            <button type="submit" className="mt-6 w-full rounded-xl bg-koenig-blue py-4 text-base font-bold text-white transition hover:bg-koenig-accent active:scale-[0.99]">
              Send enquiry
            </button>

            {previewSubmitted && (
              <p role="status" className="mt-4 rounded-xl border border-koenig-blue/25 bg-koenig-blue/5 px-4 py-3 text-center text-sm font-semibold text-koenig-dark">
                Preview only: your enquiry has not been sent.
              </p>
            )}
          </form>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
