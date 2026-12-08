'use client'

import Link from 'next/link'
import { SaveCourseButton } from '@/components/SaveCourseButton'
import { RequestInfoModal } from '@/components/RequestInfoModal'
import type { RelevantCourse } from '@/lib/experts-data'

const LEVEL_ICON: Record<string, React.ReactNode> = {
  fund: <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V12" /><path d="M5 3a7 7 0 0 0 7 7 7 7 0 0 0 7-7" /></svg>,
  assoc: <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>,
  expert: <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 7l4 9h12l4-9-6 4-4-6-4 6z" /></svg>,
}
const LEVEL_LABEL: Record<string, string> = { fund: 'Beginner', assoc: 'Intermediate', expert: 'Advanced' }
const LEVEL_BADGE: Record<string, string> = {
  fund: 'bg-gradient-to-br from-[#4DBFEF] to-[#0694D1] text-white',
  assoc: 'bg-gradient-to-br from-[#0694D1] to-[#076D9D] text-white',
  expert: 'bg-gradient-to-br from-[#076D9D] to-[#062238] text-white',
}

export function RelevantCourseCard({ course }: { course: RelevantCourse }) {
  const urgent = course.seats <= 3

  return (
    <div
      className="group relative flex h-full flex-col rounded-xl bg-white p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
      style={{ border: '1px solid #CAEFFF', boxShadow: '0 4px 16px rgba(0, 164, 239, 0.10)' }}
    >
      {course.hot && (
        <span className="absolute right-0 top-0 z-[1] inline-flex items-center gap-1 whitespace-nowrap rounded-bl-xl rounded-tr-xl px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-white" style={{ background: 'linear-gradient(135deg,#0694D1,#22d3ee)', boxShadow: '-2px 2px 8px rgba(6,148,209,0.28)' }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2c0 0-5.5 6-5.5 10.5a5.5 5.5 0 0 0 11 0C17.5 8 12 2 12 2zm0 14a3 3 0 0 1-3-3c0-2.5 3-6 3-6s3 3.5 3 6a3 3 0 0 1-3 3z" /></svg>
          Popular
        </span>
      )}

      {/* Row 1 — level badge | save toggle | seats left */}
      <div className="mb-3 flex items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide whitespace-nowrap ${LEVEL_BADGE[course.tier]}`}>
          {LEVEL_ICON[course.tier]}
          {LEVEL_LABEL[course.tier]}
        </span>
        <SaveCourseButton courseId={course.code} courseTitle={course.title} size={22} />
        <span className={`${urgent ? 'animate-pulse' : ''} rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${urgent ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
          {course.seats} seats left
        </span>
      </div>

      {/* Row 2 — course name */}
      <h3 className="mb-3 text-sm sm:text-base font-semibold text-koenig-navy transition-colors group-hover:text-koenig-blue">{course.title}</h3>

      {/* Row 3 — hrs | tech */}
      <div className="mb-2 flex items-center justify-between gap-2 text-sm text-koenig-gray">
        <span className="flex items-center gap-1">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
          {course.days * 8} Hrs ({course.days} days)
        </span>
        <span className="flex items-center gap-1 truncate text-koenig-gray/70">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
          {course.tech}
        </span>
      </div>

      {/* Row 4 — Download Syllabus | vendor */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <RequestInfoModal
          courseTitle={course.title}
          courseCode={course.code}
          triggerClassName="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-[#046fa3]"
          triggerLabel={
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#0694D1' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              <span style={{ color: '#0694D1' }}>Download Syllabus</span>
            </>
          }
        />
        <span className="flex items-center gap-1 truncate text-sm text-koenig-gray/70">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
          {course.vendor}
        </span>
      </div>

      {/* Row 5 — enrolled/rating | price */}
      <div className="mt-auto border-t pt-3.5" style={{ borderColor: '#CAEFFF' }}>
        <div className="mb-2.5 flex items-baseline justify-between">
          <span className="flex items-center gap-1 text-sm text-koenig-gray">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            {course.enrolled}
            <svg width="11" height="11" viewBox="0 0 24 24" fill="rgba(217,158,11,0.85)" className="ml-1"><path d="M12 2l2.9 6.26 6.9.6-5.2 4.53 1.58 6.76L12 16.9l-6.18 3.25 1.58-6.76-5.2-4.53 6.9-.6z" /></svg>
            <span className="font-medium" style={{ color: 'rgba(217,158,11,0.85)' }}>{course.rating}</span>
          </span>
          <span className="text-sm sm:text-base font-bold" style={{ color: '#0694d1' }}>{course.price}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={course.href}
            className="flex-1 rounded-lg border py-1.5 text-center text-sm font-semibold transition-all hover:bg-[#0694d1]/5"
            style={{ borderColor: '#0694D1', color: '#0694D1' }}
          >
            View Course
          </Link>
          <RequestInfoModal
            courseTitle={course.title}
            courseCode={course.code}
            triggerClassName="flex-1 rounded-lg bg-gradient-to-br from-[#0694d1] to-[#076D9D] py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-lg"
            triggerLabel="Enquire Now"
          />
        </div>
      </div>
    </div>
  )
}
