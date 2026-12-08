'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { SaveCourseButton } from '@/components/SaveCourseButton'
import { RequestInfoModal } from '@/components/RequestInfoModal'
import { LEVEL_LABEL, type NewCourse } from '@/lib/new-courses-data'

export function NewCourseCard({ course }: { course: NewCourse }) {
  const isNew = course.addedDaysAgo <= 10
  const titleRef = useRef<HTMLParagraphElement>(null)
  const [showTip, setShowTip] = useState(false)

  return (
    <div
      style={{
        background: '#fff',
        border: '1.5px solid rgba(6,148,209,0.12)',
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
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(6,148,209,0.18), 0 2px 8px rgba(0,0,0,0.06)' }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 10px rgba(6,148,209,0.07)' }}
    >
      {/* Popular / New — top-right corner ribbon */}
      {(course.hot || isNew) && (
        <span style={{ position: 'absolute', top: 0, right: 0, display: 'inline-flex', alignItems: 'center', gap: 4, height: 20, fontSize: 9, fontWeight: 800, letterSpacing: '0.5px', textTransform: 'uppercase', padding: '0 10px 0 8px', borderRadius: '0 14px 0 10px', background: 'rgba(6,148,209,0.08)', border: '1px solid rgba(6,148,209,0.3)', color: '#0694D1', zIndex: 2 }}>
          <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2c0 0-5.5 6-5.5 10.5a5.5 5.5 0 0 0 11 0C17.5 8 12 2 12 2zm0 14a3 3 0 0 1-3-3c0-2.5 3-6 3-6s3 3.5 3 6a3 3 0 0 1-3 3z" /></svg>
          {isNew ? 'New' : 'Popular'}
        </span>
      )}

      {/* Level — floating pill + save toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: -8, marginBottom: 6 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 9, fontWeight: 800, letterSpacing: '0.6px', textTransform: 'uppercase', padding: '4px 10px', borderRadius: 20, background: '#F1F4F8', border: '1px solid #E1E7EE', color: '#4a5568' }}>
          <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></svg>
          {LEVEL_LABEL[course.level]}
        </span>
        <SaveCourseButton courseId={course.code} courseTitle={course.title} size={22} />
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
          {course.title}
        </p>
        {showTip && (
          <div
            role="tooltip"
            style={{ position: 'absolute', bottom: 'calc(100% + 8px)', left: 0, zIndex: 100, background: '#071e2e', color: '#fff', fontSize: 12, fontWeight: 600, lineHeight: 1.5, padding: '8px 12px', borderRadius: 8, border: '1px solid rgba(6,148,209,0.35)', boxShadow: '0 8px 24px rgba(0,0,0,0.3)', maxWidth: 260, whiteSpace: 'normal', pointerEvents: 'none' }}
          >
            {course.title}
            <span style={{ position: 'absolute', top: '100%', left: 16, width: 0, height: 0, border: '5px solid transparent', borderTopColor: '#071e2e' }} />
          </div>
        )}
      </div>

      {/* Download Syllabus */}
      <RequestInfoModal
        courseTitle={course.title}
        courseCode={course.code}
        triggerClassName="mb-[10px] inline-flex items-center gap-[5px] self-start text-xs font-bold text-[#0694D1] hover:underline"
        triggerLabel={
          <>
            <svg aria-hidden="true" focusable="false" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            Download Syllabus
          </>
        }
      />

      {/* Code + duration */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10, flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-block', fontSize: 12, fontFamily: 'monospace', color: '#4a6275', background: '#f0f4f8', border: '1px solid #dde8f0', padding: '3px 8px', borderRadius: 6, fontWeight: 600 }}>
          {course.code}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 500, color: '#7a93a8' }}>
          <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
          {course.days * 8} Hrs ({course.days} {course.days === 1 ? 'day' : 'days'})
        </span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Divider */}
      <div style={{ height: 1, background: '#eef2f6' }} />

      {/* Enrolled + rating + price */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '10px 0 12px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 600, color: '#4a6375' }}>
            <svg aria-hidden="true" focusable="false" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#0694D1" strokeWidth={2.5}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>
            {course.enrolled}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, fontWeight: 700, color: '#d97706' }}>
            <span style={{ fontSize: 10 }}>★</span>{course.rating}
          </span>
        </span>
        <span style={{ marginLeft: 'auto', fontSize: 16, fontWeight: 800, color: '#071e2e', letterSpacing: '-0.2px', whiteSpace: 'nowrap' }}>{course.price}</span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 7 }}>
        <Link
          href={course.href}
          className="hover:bg-[rgba(9,49,72,0.06)]"
          style={{ flex: 1, textAlign: 'center', padding: '6px 8px', borderRadius: 8, fontSize: 10.5, fontWeight: 700, border: '1.5px solid #093148', color: '#093148', background: '#fff', whiteSpace: 'nowrap' }}
        >
          View Course
        </Link>
        <RequestInfoModal
          courseTitle={course.title}
          courseCode={course.code}
          triggerClassName="flex-1 whitespace-nowrap rounded-lg bg-[#093148] px-2 py-[6px] text-center text-[10.5px] font-bold text-white shadow-[0_2px_8px_rgba(9,49,72,0.3)] transition hover:brightness-125"
          triggerLabel="Enquire now"
        />
      </div>
    </div>
  )
}
