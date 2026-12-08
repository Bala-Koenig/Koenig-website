'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SiteFooter from '@/components/SiteFooter'
import { NewCourseCard } from '@/components/NewCourseCard'
import { RequestInfoModal } from '@/components/RequestInfoModal'
import { LearningFormatsSlider } from '@/components/LearningFormatsSlider'
import { RequestInfoForm } from '@/components/RequestInfoForm'
import { NEW_COURSES, TECH_ORDER, LEVEL_ORDER, LEVEL_LABEL, DURATION_OPTS, durationBucket, parsePrice } from '@/lib/new-courses-data'

const ALL_VENDORS = '__all__'
const PAGE_SIZE = 12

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

const NEW_COURSES_TESTIMONIALS = [
  { quote: "I check this page every couple of weeks — caught the AZ-104 refresh the same week it went live and got a batch booked before it filled up.", name: 'Rohit M.', role: 'Cloud Infrastructure Lead' },
  { quote: "Filtering by vendor first and then technology got me to the right course in under a minute, instead of scrolling through the full catalogue.", name: 'Lena F.', role: 'IT Training Coordinator', noAvatar: true },
  { quote: "Our training team uses the duration filter to find half-day and one-day courses we can slot into a single sprint without pulling engineers off a project for a week.", name: 'Daniyal K.', role: 'Engineering Manager' },
  { quote: "The 'New' badge is genuinely useful — I don't have to guess what's recently added, it's right there on the card.", name: 'Priya S.', role: 'Learning & Development Specialist', noAvatar: true },
  { quote: "Enquired on a course directly from the card, had a call booked with an advisor the same day, and had pricing for our whole team within 24 hours.", name: 'Carlos R.', role: 'Procurement Manager' },
  { quote: "Being able to sort by price while comparing a few newly added security courses saved a lot of back-and-forth with our finance team.", name: 'Mei W.', role: 'Security Operations Lead', noAvatar: true },
]

const FAQS = [
  { q: 'How often are new courses added?', a: 'Koenig adds 100+ new courses a month across Microsoft, AI, security, and other vendor tracks. This page is updated as soon as a new course goes live so you can find it before it appears anywhere else.' },
  { q: 'What does the "New" badge mean?', a: 'Courses added within the last 10 days are marked "New". Everything on this page is sorted newest-first by default so the latest additions are always at the top.' },
  { q: 'Can I filter by vendor or technology?', a: 'Yes — use the sidebar to filter by vendor (e.g. Microsoft, Koenig Original) or by technology area (e.g. Data & AI, Cloud, Security). You can combine a vendor filter with one or more technology filters.' },
  { q: 'Do these courses include Classroom and Self-Paced options?', a: "Yes — each course card shows its available format (Classroom, Live Online, Self-Paced, or similar). If you need a different delivery format for a specific course, enquire and our team will confirm what's available." },
  { q: 'Can my organisation get a custom quote for a new course?', a: 'Yes — click Enquire Now on any course card to request pricing for individual or enterprise/group training, including customised delivery schedules.' },
]

function VendorIcon({ all, active }: { all?: boolean; active?: boolean }) {
  const stroke = active ? '#0694D1' : '#7a93a8'
  if (all) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <path d="M20 7h-9m9 5H9m11 5H9M4 7h.01M4 12h.01M4 17h.01" />
    </svg>
  )
}

export default function NewCoursesPage() {
  const [vendorFilter, setVendorFilter] = useState<string>(ALL_VENDORS)
  const [techFilter, setTechFilter] = useState<Set<string>>(new Set())
  const [levelFilter, setLevelFilter] = useState<Set<string>>(new Set())
  const [durationFilter, setDurationFilter] = useState<Set<string>>(new Set())
  const [vendorSearch, setVendorSearch] = useState('')
  const [courseSearch, setCourseSearch] = useState('')
  const [sort, setSort] = useState<'newest' | 'price'>('newest')
  const [page, setPage] = useState(1)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const logosScrollRef = useRef<HTMLDivElement | null>(null)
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

  const vendors = useMemo(() => {
    const counts = new Map<string, number>()
    for (const c of NEW_COURSES) counts.set(c.vendor, (counts.get(c.vendor) ?? 0) + 1)
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
  }, [])

  const technologies = useMemo(() => {
    const counts = new Map<string, number>()
    for (const c of NEW_COURSES) counts.set(c.technology, (counts.get(c.technology) ?? 0) + 1)
    return TECH_ORDER.filter((t) => counts.has(t)).map((name) => ({ name, count: counts.get(name)! }))
  }, [])

  const levels = useMemo(() => {
    const counts = new Map<string, number>()
    for (const c of NEW_COURSES) counts.set(c.level, (counts.get(c.level) ?? 0) + 1)
    return LEVEL_ORDER.map((key) => ({ key, label: LEVEL_LABEL[key], count: counts.get(key) ?? 0 }))
  }, [])

  const durations = useMemo(() => {
    const counts = new Map<string, number>()
    for (const c of NEW_COURSES) {
      const key = durationBucket(c.days)
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
    return DURATION_OPTS.map((d) => ({ ...d, count: counts.get(d.key) ?? 0 }))
  }, [])

  const filteredVendors = useMemo(
    () => vendors.filter((v) => v.name.toLowerCase().includes(vendorSearch.trim().toLowerCase())),
    [vendors, vendorSearch]
  )

  const courses = useMemo(() => {
    let list = NEW_COURSES
    if (vendorFilter !== ALL_VENDORS) list = list.filter((c) => c.vendor === vendorFilter)
    if (techFilter.size > 0) list = list.filter((c) => techFilter.has(c.technology))
    if (levelFilter.size > 0) list = list.filter((c) => levelFilter.has(c.level))
    if (durationFilter.size > 0) list = list.filter((c) => durationFilter.has(durationBucket(c.days)))
    if (courseSearch.trim()) {
      const q = courseSearch.trim().toLowerCase()
      list = list.filter((c) => c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q))
    }
    const sorted = [...list]
    if (sort === 'newest') sorted.sort((a, b) => a.addedDaysAgo - b.addedDaysAgo)
    else sorted.sort((a, b) => parsePrice(a.price) - parsePrice(b.price))
    return sorted
  }, [vendorFilter, techFilter, levelFilter, durationFilter, courseSearch, sort])

  useEffect(() => {
    setPage(1)
  }, [vendorFilter, techFilter, levelFilter, durationFilter, courseSearch, sort])

  const totalPages = Math.max(Math.ceil(courses.length / PAGE_SIZE), 1)
  const pagedCourses = useMemo(
    () => courses.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [courses, page]
  )

  function toggleTech(name: string) {
    setTechFilter((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }

  function toggleLevel(key: string) {
    setLevelFilter((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function toggleDuration(key: string) {
    setDurationFilter((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const hasActiveFilters = vendorFilter !== ALL_VENDORS || techFilter.size > 0 || levelFilter.size > 0 || durationFilter.size > 0

  function clearAllFilters() {
    setVendorFilter(ALL_VENDORS)
    setTechFilter(new Set())
    setLevelFilter(new Set())
    setDurationFilter(new Set())
  }

  return (
    <div>
      <Navbar />

      {/* ── BREADCRUMB ───────────────────────────────────────────── */}
      <div className="border-b border-koenig-border bg-white px-4 py-3 lg:px-[50px]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs text-koenig-muted">
          <Link href="/" className="hover:text-koenig-blue">Home</Link>
          <span>/</span>
          <span className="text-koenig-dark">New Courses</span>
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 py-8 lg:px-[50px] sm:py-10" style={{ background: 'linear-gradient(135deg,#061e30 0%,#093148 50%,#062240 100%)' }}>
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: 'radial-gradient(circle at 80% 10%, rgba(6,148,209,0.25), transparent 55%)' }} />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:text-left">
          <div className="lg:max-w-3xl">
            <span className="mb-4 inline-block rounded-full border border-koenig-blue/40 bg-koenig-blue/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
              Updated Weekly
            </span>
            <h1 className="text-2xl font-extrabold text-white sm:text-4xl">New Courses</h1>
            <p className="mt-3 text-sm text-white/65 sm:text-base">
              A filterable, always-current feed of the courses Koenig has most recently added — browse by vendor or technology, see level, duration, format and price at a glance.
            </p>
          </div>
          <div className="grid flex-shrink-0 grid-cols-2 gap-3 sm:gap-4">
            {[
              { label: 'Courses added', value: `${NEW_COURSES.length}+` },
              { label: 'Vendors', value: `${vendors.length}` },
              { label: 'Technology areas', value: `${technologies.length}` },
              { label: 'Added monthly', value: '100+' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-center sm:px-6">
                <div className="text-xl font-extrabold text-white sm:text-2xl">{s.value}</div>
                <div className="mt-0.5 text-[11px] uppercase tracking-wide text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY ───────────────────────────────────────────── */}
      <section className="bg-white overflow-hidden px-4 md:px-8 lg:px-[50px] py-5 sm:py-[35px]">
        <style>{`
          @keyframes newCoursesTrustedScroll { from { transform: translateX(0) } to { transform: translateX(-50%) } }
          .nc-trusted-track { display: flex; width: max-content; animation: newCoursesTrustedScroll 38s linear infinite; }
          .nc-trusted-track:hover { animation-play-state: paused; }
          .nc-trusted-track-mobile { display: flex; align-items: center; gap: 1rem; width: max-content; animation: newCoursesTrustedScroll 65s linear infinite; }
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
          <div className="nc-trusted-track items-center gap-2 py-2">
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((c, i) => (
              <div key={i} className="flex shrink-0 items-center justify-center px-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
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
          <div ref={logosScrollRef} className="nc-trusted-track-mobile">
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((c, i) => (
              <div key={i} className="flex shrink-0 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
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

      {/* ── CATALOG ──────────────────────────────────────────────── */}
      <section className="px-4 py-10 lg:px-[50px] sm:py-14" style={{ background: '#EEF2FB' }}>
        <div className="mx-auto max-w-7xl">
          <div style={{ border: '1px solid #e3eef4', borderRadius: 20, boxShadow: '0 4px 32px rgba(6,148,209,0.06), 0 1px 4px rgba(0,0,0,0.04)', background: '#fff' }}>
            <div className="grid grid-cols-1 lg:grid-cols-[248px_1fr] items-start">

              {/* SIDEBAR — vendor + technology filters */}
              <div className="lg:sticky lg:top-24 self-start" style={{ background: '#fff', borderRight: '1px solid #e3eef4', width: '100%' }}>
                <div style={{ padding: '10px 14px 8px' }}>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <span className="text-[10px] font-extrabold uppercase whitespace-nowrap" style={{ color: '#0694D1', letterSpacing: '2px' }}>Vendors</span>
                    <span style={{ flex: 1, minWidth: 10, height: 1, background: 'linear-gradient(to right, rgba(6,148,209,0.25), transparent)', borderRadius: 1 }} />
                  </div>
                  <div className="flex items-center gap-1.5" style={{ background: '#f7fbfd', border: '1px solid #e3eef4', borderRadius: 8, padding: '5px 8px' }}>
                    <svg aria-hidden="true" focusable="false" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: '#7a93a8' }}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                    <input
                      type="text"
                      placeholder="Search Vendor…"
                      value={vendorSearch}
                      onChange={(e) => setVendorSearch(e.target.value)}
                      className="flex-1 min-w-0 text-[11.5px] bg-transparent outline-none"
                      style={{ color: '#0d1b2a' }}
                    />
                    {vendorSearch && (
                      <button type="button" onClick={() => setVendorSearch('')} aria-label="Clear" className="flex-shrink-0" style={{ color: '#7a93a8', fontSize: 13, lineHeight: 1 }}>×</button>
                    )}
                  </div>
                </div>

                <div style={{ padding: '2px 0 10px' }}>
                  <button
                    type="button"
                    onClick={() => setVendorFilter(ALL_VENDORS)}
                    className="flex items-center gap-2 text-left whitespace-nowrap"
                    style={{
                      width: '100%',
                      padding: '7px 14px 7px 11px',
                      background: vendorFilter === ALL_VENDORS ? 'linear-gradient(90deg, rgba(6,148,209,0.10), rgba(6,148,209,0.03))' : 'transparent',
                      borderLeft: `3px solid ${vendorFilter === ALL_VENDORS ? '#0694D1' : 'transparent'}`,
                      transition: 'background 0.18s',
                    }}
                    onMouseEnter={(e) => { if (vendorFilter !== ALL_VENDORS) (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.06)' }}
                    onMouseLeave={(e) => { if (vendorFilter !== ALL_VENDORS) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                  >
                    <VendorIcon all active={vendorFilter === ALL_VENDORS} />
                    <span className="flex-1 text-[13px] overflow-hidden text-ellipsis" style={{ fontWeight: vendorFilter === ALL_VENDORS ? 700 : 600, color: vendorFilter === ALL_VENDORS ? '#0694D1' : '#0d1b2a' }}>
                      All Courses
                    </span>
                    <span className="flex-shrink-0 rounded-full text-[11px] font-bold" style={{ minWidth: 28, textAlign: 'center', padding: '2px 8px', background: vendorFilter === ALL_VENDORS ? 'rgba(6,148,209,0.12)' : '#f7fbfd', border: `1px solid ${vendorFilter === ALL_VENDORS ? 'rgba(6,148,209,0.3)' : '#e3eef4'}`, color: vendorFilter === ALL_VENDORS ? '#0694D1' : '#7a93a8' }}>
                      {NEW_COURSES.length}
                    </span>
                  </button>

                  {filteredVendors.map((v) => {
                    const isActive = vendorFilter === v.name
                    return (
                      <button
                        key={v.name}
                        type="button"
                        onClick={() => setVendorFilter(v.name)}
                        className="flex items-center gap-2 text-left whitespace-nowrap"
                        style={{
                          width: '100%',
                          padding: '7px 14px 7px 11px',
                          background: isActive ? 'linear-gradient(90deg, rgba(6,148,209,0.10), rgba(6,148,209,0.03))' : 'transparent',
                          borderLeft: `3px solid ${isActive ? '#0694D1' : 'transparent'}`,
                          transition: 'background 0.18s',
                        }}
                        onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.06)' }}
                        onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                      >
                        <VendorIcon active={isActive} />
                        <span className="flex-1 text-[13px] truncate" style={{ fontWeight: isActive ? 700 : 600, color: isActive ? '#0694D1' : '#0d1b2a' }}>
                          {v.name}
                        </span>
                        <span className="flex-shrink-0 rounded-full text-[11px] font-bold" style={{ minWidth: 28, textAlign: 'center', padding: '2px 8px', background: isActive ? 'rgba(6,148,209,0.12)' : '#f7fbfd', border: `1px solid ${isActive ? 'rgba(6,148,209,0.3)' : '#e3eef4'}`, color: isActive ? '#0694D1' : '#7a93a8' }}>
                          {v.count}
                        </span>
                      </button>
                    )
                  })}
                  {filteredVendors.length === 0 && (
                    <p className="text-[12px] px-3.5 py-2" style={{ color: '#7a93a8' }}>No vendors match &quot;{vendorSearch}&quot;.</p>
                  )}

                  {/* TECHNOLOGY filter */}
                  <div style={{ height: 1, margin: '4px 12px', background: '#e3eef4' }} />
                  <div className="flex items-center gap-1.5 px-3.5" style={{ padding: '6px 14px 5px' }}>
                    <span className="text-[10px] font-extrabold uppercase whitespace-nowrap" style={{ color: '#0694D1', letterSpacing: '2px' }}>Relevant Technology</span>
                    <span style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(6,148,209,0.25), transparent)', borderRadius: 1 }} />
                  </div>
                  <div className="flex flex-col" style={{ padding: '2px 12px 8px' }}>
                    {technologies.map((t) => {
                      const isActive = techFilter.has(t.name)
                      return (
                        <button
                          key={t.name}
                          type="button"
                          onClick={() => toggleTech(t.name)}
                          className="flex items-center gap-2 text-left rounded"
                          style={{ padding: '4px 4px', background: 'transparent' }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.05)' }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                        >
                          <span className="flex-shrink-0 flex items-center justify-center" style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${isActive ? '#0694D1' : '#b0c8d8'}`, background: isActive ? '#0694D1' : '#fff' }}>
                            {isActive && <svg width="9" height="9" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>}
                          </span>
                          <span className="flex-1 text-[13px] font-semibold" style={{ color: isActive ? '#0694D1' : '#0d1b2a' }}>{t.name}</span>
                          <span className="text-[11px] font-semibold" style={{ color: '#7a93a8' }}>{t.count}</span>
                        </button>
                      )
                    })}
                  </div>

                  {/* LEVEL filter */}
                  <div style={{ height: 1, margin: '4px 12px', background: '#e3eef4' }} />
                  <div className="flex items-center gap-1.5 px-3.5" style={{ padding: '6px 14px 5px' }}>
                    <span className="text-[10px] font-extrabold uppercase whitespace-nowrap" style={{ color: '#0694D1', letterSpacing: '2px' }}>Level</span>
                    <span style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(6,148,209,0.25), transparent)', borderRadius: 1 }} />
                  </div>
                  <div className="flex flex-col" style={{ padding: '2px 12px 8px' }}>
                    {levels.map((lv) => {
                      const isActive = levelFilter.has(lv.key)
                      return (
                        <button
                          key={lv.key}
                          type="button"
                          onClick={() => toggleLevel(lv.key)}
                          className="flex items-center gap-2 text-left rounded"
                          style={{ padding: '4px 4px', background: 'transparent' }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.05)' }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                        >
                          <span className="flex-shrink-0 flex items-center justify-center" style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${isActive ? '#0694D1' : '#b0c8d8'}`, background: isActive ? '#0694D1' : '#fff' }}>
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
                  <div className="flex items-center gap-1.5 px-3.5" style={{ padding: '6px 14px 5px' }}>
                    <span className="text-[10px] font-extrabold uppercase whitespace-nowrap" style={{ color: '#0694D1', letterSpacing: '2px' }}>Duration</span>
                    <span style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(6,148,209,0.25), transparent)', borderRadius: 1 }} />
                  </div>
                  <div className="flex flex-col" style={{ padding: '2px 12px 8px' }}>
                    {durations.map((d) => {
                      const isActive = durationFilter.has(d.key)
                      return (
                        <button
                          key={d.key}
                          type="button"
                          onClick={() => toggleDuration(d.key)}
                          className="flex items-center gap-2 text-left rounded"
                          style={{ padding: '4px 4px', background: 'transparent' }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(6,148,209,0.05)' }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                        >
                          <span className="flex-shrink-0 flex items-center justify-center" style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${isActive ? '#0694D1' : '#b0c8d8'}`, background: isActive ? '#0694D1' : '#fff' }}>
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

              {/* CONTENT — toolbar + course grid */}
              <div style={{ background: '#fff', minWidth: 0, width: '100%' }}>
                <div className="flex flex-wrap items-center gap-2" style={{ padding: '10px 14px', borderBottom: '1px solid #e3eef4' }}>
                  <div className="flex items-center gap-2" style={{ flex: '1 1 220px', minWidth: 180, background: '#F0F6FB', border: '1.5px solid #B5D4F4', borderRadius: 8, padding: '6px 11px' }}>
                    <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0078D4" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                    <input
                      type="text"
                      placeholder="Search courses…"
                      value={courseSearch}
                      onChange={(e) => setCourseSearch(e.target.value)}
                      className="flex-1 min-w-0 text-[12.5px] bg-transparent outline-none"
                      style={{ color: '#1a2d3e' }}
                    />
                    {courseSearch && (
                      <button type="button" onClick={() => setCourseSearch('')} aria-label="Clear" className="flex-shrink-0" style={{ color: '#6b8299', fontSize: 13, lineHeight: 1 }}>×</button>
                    )}
                  </div>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as 'newest' | 'price')}
                    className="flex-shrink-0"
                    style={{ fontSize: 12, fontWeight: 600, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 8, padding: '6px 10px' }}
                  >
                    <option value="newest">Sort: Newest</option>
                    <option value="price">Fees: Low to High</option>
                  </select>
                  <span className="text-[12px] whitespace-nowrap flex-shrink-0" style={{ color: '#7a93a8', fontWeight: 500 }}>
                    {courses.length === 0
                      ? 'Showing 0 courses'
                      : `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, courses.length)} of ${courses.length} course${courses.length === 1 ? '' : 's'}`}
                  </span>
                </div>

                {hasActiveFilters && (
                  <div className="flex flex-wrap items-center gap-2" style={{ padding: '10px 14px', borderBottom: '1px solid #e3eef4', background: '#f7fbfd' }}>
                    <span className="text-[12px] font-semibold flex-shrink-0" style={{ color: '#4a6275' }}>Active filters:</span>
                    {vendorFilter !== ALL_VENDORS && (
                      <span className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                        {vendorFilter}
                        <button type="button" onClick={() => setVendorFilter(ALL_VENDORS)} aria-label={`Remove ${vendorFilter} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                      </span>
                    )}
                    {Array.from(techFilter).map((t) => (
                      <span key={t} className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                        {t}
                        <button type="button" onClick={() => toggleTech(t)} aria-label={`Remove ${t} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                      </span>
                    ))}
                    {Array.from(levelFilter).map((lv) => (
                      <span key={lv} className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                        {LEVEL_LABEL[lv as keyof typeof LEVEL_LABEL]}
                        <button type="button" onClick={() => toggleLevel(lv)} aria-label={`Remove ${lv} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                      </span>
                    ))}
                    {Array.from(durationFilter).map((key) => {
                      const opt = DURATION_OPTS.find((d) => d.key === key)
                      return (
                        <span key={key} className="inline-flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 700, color: '#185FA5', background: '#fff', border: '1.5px solid #B5D4F4', borderRadius: 999, padding: '4px 6px 4px 12px' }}>
                          {opt ? opt.label : key}
                          <button type="button" onClick={() => toggleDuration(key)} aria-label={`Remove ${key} filter`} className="flex items-center justify-center rounded-full hover:bg-[rgba(6,148,209,0.12)]" style={{ width: 18, height: 18, color: '#185FA5' }}>×</button>
                        </span>
                      )
                    })}
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-[12px] font-bold hover:underline flex-shrink-0"
                      style={{ color: '#0694D1' }}
                    >
                      Clear all
                    </button>
                  </div>
                )}

                <div style={{ padding: '16px 18px 24px' }}>
                  {courses.length === 0 ? (
                    <div className="rounded-xl px-6 py-16 text-center" style={{ border: '1px solid #e3eef4' }}>
                      <p className="text-sm font-semibold" style={{ color: '#0d1b2a' }}>No courses match your filters.</p>
                      <p className="mt-1 text-sm" style={{ color: '#7a93a8' }}>Try clearing a filter or searching a different term.</p>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {pagedCourses.map((c) => <NewCourseCard key={c.code} course={c} />)}
                      </div>

                      {totalPages > 1 && (
                        <div className="mt-6 flex justify-center">
                          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-koenig-border bg-white p-1.5 shadow-sm">
                            <button
                              type="button"
                              onClick={() => setPage((p) => Math.max(p - 1, 1))}
                              disabled={page === 1}
                              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold disabled:cursor-not-allowed"
                              style={{ color: page === 1 ? '#aebfcc' : '#0694D1' }}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                              Previous
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) =>
                              p === page ? (
                                <span
                                  key={p}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold"
                                  style={{ border: '1.5px solid #093148', color: '#093148' }}
                                >
                                  {p}
                                </span>
                              ) : (
                                <button
                                  key={p}
                                  type="button"
                                  onClick={() => setPage(p)}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold"
                                  style={{ color: '#0694D1' }}
                                >
                                  {p}
                                </button>
                              )
                            )}
                            <button
                              type="button"
                              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                              disabled={page === totalPages}
                              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold disabled:cursor-not-allowed"
                              style={{ color: page === totalPages ? '#aebfcc' : '#0694D1' }}
                            >
                              Next
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="mt-6 flex flex-col items-center gap-4 rounded-xl border border-koenig-border bg-koenig-light p-5 sm:flex-row sm:justify-between">
                        <div className="text-center sm:text-left">
                          <p className="text-sm font-bold text-koenig-dark">Not sure which batch or format suits you?</p>
                          <p className="mt-1 text-sm text-koenig-muted">Tell us your goal and schedule — a Koenig training advisor will help you choose the right option.</p>
                        </div>
                        <div className="flex flex-shrink-0 flex-col gap-2 sm:flex-row">
                          <RequestInfoModal
                            courseTitle="New Courses"
                            courseCode="NEW-COURSES"
                            triggerClassName="whitespace-nowrap rounded-lg bg-koenig-blue px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-koenig-accent"
                            triggerLabel="Talk to a Training Advisor"
                          />
                          <Link
                            href="/corporate-it-training-courses"
                            className="whitespace-nowrap rounded-lg border border-koenig-blue px-5 py-2.5 text-center text-sm font-bold text-koenig-blue transition hover:bg-koenig-blue/5"
                          >
                            Browse All Courses
                          </Link>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── REQUEST MORE INFO — same form as az-104/government-public-sector, always open on the page ── */}
      <RequestInfoForm courseTitle="New Courses" courseCode="NEW-COURSES" />

      {/* ── LEARNING OPTIONS ─────────────────────────────────────── */}
      <LearningFormatsSlider />

      {/* ── TESTIMONIALS — horizontal scroll ─────────────────────── */}
      <section className="px-4 lg:px-[50px] py-[50px] sm:py-[64px]" style={{ background: '#f7fbfd' }}>
        <style>{`
          .nc-testi-row { scrollbar-width: none; }
          .nc-testi-row::-webkit-scrollbar { display: none; }
        `}</style>
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-extrabold text-[26px] sm:text-[38px] leading-tight mb-3" style={{ color: '#0d1b2a' }}>What learners say about finding courses here</h2>
            <p className="text-sm sm:text-base mx-auto" style={{ color: '#5b7690', maxWidth: 560 }}>
              Real feedback from people who found their course on this page and booked a batch.
            </p>
          </div>
          <div
            ref={testiRowRef}
            className="nc-testi-row flex gap-5 overflow-x-auto"
            style={{ scrollSnapType: 'x mandatory', paddingBottom: 8 }}
            onMouseEnter={() => { testiHoverRef.current = true }}
            onMouseLeave={() => { testiHoverRef.current = false }}
            onScroll={updateTestiBounds}
          >
            {NEW_COURSES_TESTIMONIALS.map((t) => (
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
                  <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: '#0d1b2a' }}>New Courses</p>
                  <span style={{ background: '#E8F4FA', color: '#0569a8', borderRadius: 20, padding: '2px 10px', fontSize: 11, fontWeight: 700 }}>✓ Verified</span>
                </div>
              </div>
            ))}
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
              Still not sure which course or format fits? A learning advisor can map one to your goals in a 15-minute call.
            </p>
            <RequestInfoModal
              courseTitle="New Courses"
              courseCode="NEW-COURSES"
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
            Still not sure which new course fits your goals?
          </h2>
          <p className="text-sm sm:text-base mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Talk to a learning advisor — they&apos;ll match the right course and format to your team in a 15-minute call.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <RequestInfoModal
              courseTitle="New Courses"
              courseCode="NEW-COURSES"
              triggerLabel="Get Free Advice"
              triggerClassName="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white transition-all hover:opacity-90 active:scale-[0.98] bg-[#1DA7E0] shadow-[0_8px_24px_rgba(29,167,224,0.35)]"
            />
            <Link href="/corporate-it-training-courses" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10 active:scale-[0.98]" style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.4)' }}>
              Browse All Courses
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
