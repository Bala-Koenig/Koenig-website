import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import SiteFooter from '@/components/SiteFooter'
import { RelevantCourseCard } from '@/components/RelevantCourseCard'
import { findExpertBySlug, getAllExpertsFlat } from '@/lib/experts-data'

export function generateStaticParams() {
  return getAllExpertsFlat().map((e) => ({ slug: e.slug }))
}

export default async function ExpertDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const expert = findExpertBySlug(slug)
  if (!expert) notFound()

  return (
    <div>
      <Navbar />

      {/* ── BREADCRUMB ───────────────────────────────────────────── */}
      <div className="border-b border-koenig-border bg-white px-4 py-3 lg:px-[50px]">
        <div className="mx-auto flex max-w-5xl items-center gap-2 text-xs text-koenig-muted">
          <Link href="/experts" className="hover:text-koenig-blue">Experts &amp; Authors</Link>
          <span>/</span>
          <span className="text-koenig-dark">{expert.name}</span>
        </div>
      </div>

      {/* ── PROFILE HEADER ───────────────────────────────────────── */}
      <section className="px-4 py-10 lg:px-[50px] sm:py-14" style={{ background: 'radial-gradient(ellipse at 50% 30%, #0D3F5A 0%, #071B2E 45%, #040C18 100%)' }}>
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <span className="relative h-28 w-28 flex-shrink-0 sm:h-32 sm:w-32">
            <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full ring-4 ring-white/10">
              <Image src={expert.avatar} alt={expert.name} width={128} height={128} className="h-full w-full object-cover" />
            </span>
            <a
              href={expert.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#0A66C2] text-white ring-4 ring-[#071B2E] transition-transform hover:scale-110"
              aria-label={`${expert.name} on LinkedIn`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.56V9h3.554v11.452z"/>
              </svg>
            </a>
          </span>
          <div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h1 className="text-2xl font-extrabold text-white sm:text-3xl">{expert.name}</h1>
              <span className="inline-flex flex-shrink-0 items-center rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-[#38bdf8]">
                {expert.experienceYears}+ Yrs
              </span>
            </div>
            <p className="mt-2 text-sm text-white/65 sm:text-base">{expert.role}</p>
            <span className="mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest" style={{ border: '1px solid rgba(6,148,209,0.55)', background: 'rgba(6,148,209,0.12)', color: '#38bdf8' }}>
              {expert.category.label}
            </span>
          </div>
        </div>
      </section>

      {/* ── BIO ──────────────────────────────────────────────────── */}
      <section className="bg-white px-4 py-10 lg:px-[50px] sm:py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-lg font-bold text-koenig-dark sm:text-xl">About</h2>
          <p className="text-sm leading-relaxed text-koenig-gray sm:text-base">{expert.bio}</p>
        </div>
      </section>

      {/* ── RELEVANT COURSES ─────────────────────────────────────── */}
      {expert.category.relevantCourses.length > 0 && (
        <section className="bg-koenig-light px-4 py-10 lg:px-[50px] sm:py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-5 text-lg font-bold text-koenig-dark sm:text-xl">Relevant Courses</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {expert.category.relevantCourses.map((course) => (
                <RelevantCourseCard key={course.code} course={course} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  )
}
