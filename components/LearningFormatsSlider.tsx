'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { RequestInfoModal } from '@/components/RequestInfoModal'

/* Mirrors the "Learning Formats" slider section on app/government-public-sector/page.tsx — same data, same carousel mechanics, same visual design. */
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

export function LearningFormatsSlider() {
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
                            courseCode="NEW-COURSES"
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
                        courseCode="NEW-COURSES"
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
                        courseCode="NEW-COURSES"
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
