'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SiteFooter from '@/components/SiteFooter'
import { CATEGORIES, getAllExpertsFlat, type Expert } from '@/lib/experts-data'

function ExpertCard({ expert, avatar }: { expert: Expert; avatar: string }) {
  return (
    <Link
      href={`/experts/${expert.slug}`}
      className="group flex h-28 items-center gap-3 rounded-2xl border border-koenig-border bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Dummy headshot placeholder — swap for the real photo once available */}
      <span className="relative h-16 w-16 flex-shrink-0">
        <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-koenig-light">
          <Image src={avatar} alt={expert.name} width={64} height={64} className="h-full w-full object-cover" />
        </span>
        <span className="absolute -bottom-1 -left-1 flex h-5 w-5 items-center justify-center rounded-md bg-[#0A66C2] text-white ring-2 ring-white transition-transform group-hover:scale-110">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.56V9h3.554v11.452z"/>
          </svg>
        </span>
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-bold text-koenig-dark">{expert.name}</span>
          <span className="inline-flex flex-shrink-0 items-center rounded-full bg-koenig-light px-2 py-0.5 text-[10px] font-bold text-koenig-accent">
            {expert.experienceYears}+ Yrs
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-xs leading-snug text-koenig-muted">{expert.role}</p>
      </div>
    </Link>
  )
}

export default function ExpertsPage() {
  const flatExperts = getAllExpertsFlat()
  const [moreOpen, setMoreOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(CATEGORIES.length)
  const moreRef = useRef<HTMLDivElement>(null)
  const navRowRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const moreMeasureRef = useRef<HTMLButtonElement>(null)
  const visibleCategories = CATEGORIES.slice(0, visibleCount)
  const overflowCategories = CATEGORIES.slice(visibleCount)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const GAP = 8 // gap-2

    function recalc() {
      const row = navRowRef.current
      const measure = measureRef.current
      const moreBtn = moreMeasureRef.current
      if (!row || !measure || !moreBtn) return

      const available = row.offsetWidth
      const widths = Array.from(measure.children).map((el) => (el as HTMLElement).offsetWidth)
      const moreWidth = moreBtn.offsetWidth

      const totalAll = widths.reduce((a, b) => a + b, 0) + GAP * Math.max(widths.length - 1, 0)
      if (totalAll <= available) {
        setVisibleCount(CATEGORIES.length)
        return
      }

      const budget = available - moreWidth - GAP - 4 // small buffer for count-digit width variance
      let used = 0
      let count = 0
      for (let i = 0; i < widths.length; i++) {
        const next = used + (count > 0 ? GAP : 0) + widths[i]
        if (next > budget) break
        used = next
        count++
      }
      setVisibleCount(Math.max(count, 1))
    }

    // Run once after layout settles, then keep re-measuring whenever the row's
    // size changes — covers window resizes, font swaps, and zoom changes that
    // a one-off "resize"-only listener would miss and leave pills clipped.
    const raf = requestAnimationFrame(recalc)
    const row = navRowRef.current
    const observer = row ? new ResizeObserver(recalc) : null
    if (row && observer) observer.observe(row)
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(recalc).catch(() => {})
    }

    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
    }
  }, [])

  return (
    <div>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 lg:px-[50px]" style={{ background: 'radial-gradient(ellipse at 50% 30%, #0D3F5A 0%, #071B2E 45%, #040C18 100%)' }}>
        {/* Faint grid pattern, faded out toward the edges */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.12) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse at 50% 30%, black 0%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 0%, transparent 75%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl py-[48px] sm:py-[64px] text-center">
          <span className="mb-4 inline-block rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest" style={{ border: '1px solid rgba(6,148,209,0.55)', background: 'rgba(6,148,209,0.12)', color: '#38bdf8' }}>
            Experts &amp; Authors
          </span>
          <h1 className="font-extrabold leading-tight text-[28px] sm:text-[40px]" style={{ color: '#fff' }}>
            Meet the Experts Behind Koenig&apos;s Content &amp; Training
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Every course, blog post and training session at Koenig is built by certified trainers and subject-matter experts —
            grouped below by the technology and domain they specialise in.
          </p>
        </div>
      </section>

      {/* ── CATEGORY QUICK NAV ───────────────────────────────────── */}
      <div className="border-b border-koenig-border bg-white px-4 lg:px-[50px]">
        {/* Note: the pills live in their own overflow-hidden wrapper (clipped for the
            measurement trick below); the More button + its dropdown sit outside that
            wrapper as a sibling so the open dropdown panel never gets clipped. */}
        <div ref={navRowRef} className="mx-auto flex max-w-7xl flex-nowrap items-center justify-center gap-2 py-5">
          <div className="relative flex min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden">
            {/* Hidden measuring row — same pill markup, used to compute how many fit before the "More" dropdown */}
            <div ref={measureRef} className="pointer-events-none absolute left-0 top-0 flex items-center gap-2" style={{ visibility: 'hidden', whiteSpace: 'nowrap' }}>
              {CATEGORIES.map((cat) => (
                <span key={cat.slug} className="rounded-full border border-koenig-border px-4 py-1.5 text-xs font-semibold">{cat.label}</span>
              ))}
            </div>

            {visibleCategories.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="flex-shrink-0 rounded-full border border-koenig-border px-4 py-1.5 text-xs font-semibold text-koenig-dark transition-colors hover:border-koenig-blue hover:text-koenig-blue"
              >
                {cat.label}
              </a>
            ))}
          </div>

          {/* Hidden measuring clone of the More button — kept outside the clipped wrapper too, purely for width measurement */}
          <button ref={moreMeasureRef} type="button" tabIndex={-1} className="pointer-events-none absolute inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold opacity-0" style={{ whiteSpace: 'nowrap' }}>
            More
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px]">9</span>
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
          </button>

          {overflowCategories.length > 0 && (
            <div ref={moreRef} className="relative flex-shrink-0">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                  moreOpen
                    ? 'border-koenig-blue bg-koenig-blue text-white'
                    : 'border-koenig-blue/40 bg-koenig-light text-koenig-blue hover:border-koenig-blue hover:bg-koenig-blue/10'
                }`}
              >
                More
                <span className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${moreOpen ? 'bg-white/20 text-white' : 'bg-koenig-blue text-white'}`}>
                  {overflowCategories.length}
                </span>
                <svg className={`h-3 w-3 transition-transform ${moreOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {moreOpen && (
                <div className="absolute left-1/2 top-full z-20 mt-2 w-60 max-h-72 -translate-x-1/2 overflow-y-auto rounded-xl border border-koenig-border bg-white py-1.5 shadow-lg">
                  {overflowCategories.map((cat) => (
                    <a
                      key={cat.slug}
                      href={`#${cat.slug}`}
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2 text-left text-xs font-semibold text-koenig-dark transition-colors hover:bg-koenig-light hover:text-koenig-blue"
                    >
                      {cat.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── CATEGORY SECTIONS ────────────────────────────────────── */}
      <div className="bg-koenig-light px-4 lg:px-[50px] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-14">
          {CATEGORIES.map((cat) => (
            <section key={cat.slug} id={cat.slug} className="scroll-mt-6">
              <h2 className="mb-5 text-xl font-bold text-koenig-dark sm:text-2xl">{cat.label}</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.experts.map((expert) => {
                  const flat = flatExperts.find((e) => e.slug === expert.slug)
                  return (
                    <ExpertCard
                      key={expert.slug}
                      expert={expert}
                      avatar={flat?.avatar ?? '/images/headshots/headshot-1.webp'}
                    />
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
