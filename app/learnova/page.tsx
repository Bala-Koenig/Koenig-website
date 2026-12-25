'use client'
import { useEffect, useRef, useState } from 'react'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import LearnovaPricingCards from './components/pricing-cards'
import { WhatMakesItDifferent } from './components/what-makes-it-different'
import { DemoModalProvider, useDemoModal } from './components/demo-modal'
import { FaqAccordion } from './components/faq-accordion'
import { InquiryForm } from './components/inquiry-form'
import { getClip, TOUR_CHAPTERS, TOUR_DURATION_SEC } from './lib/clips'
import { pushEvent } from './lib/tracking'

/* ── Flags: empty, hidden slots — flip to true once real content exists. ── */
const SHOW_LOGOS = false

const PROOF_STATS = [
  { value: '33+', label: 'Years of workforce training experience' },
  { value: 'Global', label: 'Training delivery across distributed teams' },
  { value: 'AI + Human', label: 'Custom content creation when you need it' },
  { value: 'Dedicated', label: 'Customer Success support from onboarding onward' },
]

/* Hero's Assess → Map → Learn → Validate → Measure cycle diagram copy,
   matching the live page's hero visual. */
const CYCLE_STEPS = [
  { icon: 'lv-i-target', label: 'Assess', sub: 'Establish Readiness' },
  { icon: 'lv-i-map', label: 'Map', sub: 'Connect Skills to Roles' },
  { icon: 'lv-i-book', label: 'Learn', sub: 'Personalize the Journey' },
  { icon: 'lv-i-award', label: 'Validate', sub: 'Prove Application' },
  { icon: 'lv-i-chart', label: 'Measure', sub: 'See Remaining Gaps' },
]

/* ── Icon sprite, matching the live page's inline symbol defs ── */
function IconSprite() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
      <symbol id="lv-i-map" viewBox="0 0 24 24"><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M8 6h8M7 8l4 8M17 8l-4 8" /></symbol>
      <symbol id="lv-i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" /><path d="m9 14-2 7 5-3 5 3-2-7" /></symbol>
      <symbol id="lv-i-chart" viewBox="0 0 24 24"><path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7" /></symbol>
      <symbol id="lv-i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></symbol>
      <symbol id="lv-i-book" viewBox="0 0 24 24"><path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4z" /><path d="M20 4h-6a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h6V4z" /></symbol>
      <symbol id="lv-i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></symbol>
    </svg>
  )
}

/* ── Hero's right-side "one connected cycle" diagram: SVG orbit rings +
   spokes + a sweeping arc, with five floating node cards around a center
   badge — ported 1:1 from the live page's markup and CSS. */
function HeroCycleDiagram() {
  return (
    <div className="lv-orbit">
      <svg className="lv-orbit-svg" viewBox="0 0 600 600" aria-hidden="true">
        <circle className="lv-orbit-halo" cx="300" cy="300" r="250" />
        <circle className="lv-orbit-ring" cx="300" cy="300" r="220" />
        <circle className="lv-orbit-ring lv-inner" cx="300" cy="300" r="145" />
        <line className="lv-orbit-spoke" x1="300" y1="300" x2="300" y2="78" />
        <line className="lv-orbit-spoke" x1="300" y1="300" x2="510" y2="225" />
        <line className="lv-orbit-spoke" x1="300" y1="300" x2="435" y2="480" />
        <line className="lv-orbit-spoke" x1="300" y1="300" x2="165" y2="480" />
        <line className="lv-orbit-spoke" x1="300" y1="300" x2="90" y2="225" />
        <circle className="lv-orbit-sweep" cx="300" cy="300" r="220" />
        <circle className="lv-orbit-dot" cx="300" cy="78" r="4" />
        <circle className="lv-orbit-dot" cx="510" cy="225" r="4" />
        <circle className="lv-orbit-dot" cx="435" cy="480" r="4" />
        <circle className="lv-orbit-dot" cx="165" cy="480" r="4" />
        <circle className="lv-orbit-dot" cx="90" cy="225" r="4" />
      </svg>
      <div className="lv-orbit-core">
        <span>LEARNOVA</span>
        <strong>Skills-First<br />Learning</strong>
        <small>One Connected Cycle</small>
      </div>
      {CYCLE_STEPS.map((s, i) => (
        <div className={`lv-node lv-n${i + 1}`} key={s.label}>
          <div className="lv-node-icon"><svg className="lv-i" width="17" height="17"><use href={`#${s.icon}`} /></svg></div>
          <div><b>{s.label}</b><small>{s.sub}</small></div>
        </div>
      ))}
    </div>
  )
}

/* ── Full demo tour section ──────────────────────────────────── */
function FullTourSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const clip = getClip('T')
  const { open } = useDemoModal()
  const [activeChapter, setActiveChapter] = useState(0)
  const seekTo = (atSec: number) => {
    if (videoRef.current) { videoRef.current.currentTime = atSec; videoRef.current.play().catch(() => {}) }
  }
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const bounds = TOUR_CHAPTERS.map((c, i) => i < TOUR_CHAPTERS.length - 1 ? TOUR_CHAPTERS[i + 1].atSec : TOUR_DURATION_SEC)
    const onTimeUpdate = () => {
      const t = video.currentTime
      let idx = 0
      for (let i = 0; i < TOUR_CHAPTERS.length; i++) {
        if (t >= TOUR_CHAPTERS[i].atSec && t < bounds[i]) { idx = i; break }
        if (t >= bounds[i]) idx = Math.min(i + 1, TOUR_CHAPTERS.length - 1)
      }
      setActiveChapter(idx)
    }
    video.addEventListener('timeupdate', onTimeUpdate)
    return () => video.removeEventListener('timeupdate', onTimeUpdate)
  }, [])
  if (!clip) return null
  return (
    <section className="lv-full-tour" id="full-tour">
      <div className="px-4 lg:px-[50px]">
        <div className="container mx-auto max-w-7xl">
          <div className="lv-section-head">
            <span className="lv-kicker">Product Tour</span>
            <h2>See the whole platform in about 9 minutes</h2>
          </div>
          <div className="lv-full-tour-card">
            <div className="lv-full-tour-player">
              {clip.src ? (
                <video ref={videoRef} className="lv-full-tour-video" src={clip.src} poster={clip.poster ?? undefined} controls playsInline preload="metadata" aria-label={clip.title} onPlay={() => pushEvent('video_play', { clip_id: 'T' })} />
              ) : (
                <div className="lv-clip-placeholder" style={{ aspectRatio: '16/9' }}>
                  <span className="lv-clip-placeholder-title">{clip.title}</span>
                  <span className="lv-clip-placeholder-sub">Video coming soon</span>
                </div>
              )}
            </div>
            <p className="lv-tour-chapters-hint">Jump to any chapter &mdash; click to skip the video there</p>
            <div className="lv-tour-chapters lv-tour-chapters-inline" role="list" aria-label="Tour chapters">
              {TOUR_CHAPTERS.map((c, i) => (
                <button key={c.label} type="button" role="listitem" className={`lv-tour-chapter${i === activeChapter ? ' lv-tour-chapter-active' : ''}`} onClick={() => seekTo(c.atSec)} disabled={!clip.src}>
                  {c.label}
                </button>
              ))}
            </div>
            <div className="lv-full-tour-cta">
              <button type="button" className="lv-cta lv-cta-primary" onClick={() => open({ location: 'full_tour_section' })}>Book a Free Demo</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Hero ─────────────────────────────────────────────────────── */
function Hero() {
  const { open } = useDemoModal()
  return (
    <section className="lv-hero">
      <div className="px-4 lg:px-[50px]">
        <div className="container mx-auto max-w-7xl">
          <div className="lv-hero-content">
            <div className="lv-eyebrow">LearNova by Koenig</div>
            <h1 className="lv-hero-h1">Enterprise Learning, Built Around Every Learner</h1>
            <p className="lv-hero-copy">Assess skills before training, personalize the journey, and measure what changes after &mdash; all within one enterprise LMS.</p>
            <div className="lv-hero-ctas">
              <a className="lv-cta lv-cta-primary" href="#request" onClick={(e) => { e.preventDefault(); open({ location: 'hero' }) }}>Book a Free Demo <span className="lv-cta-arrow" aria-hidden="true">&rarr;</span></a>
              <a className="lv-cta lv-cta-secondary" href="#plans">Plans &amp; Pricing <span className="lv-cta-arrow" aria-hidden="true">&darr;</span></a>
            </div>
            {SHOW_LOGOS && <div className="lv-trust-logos" />}
          </div>
          <div className="lv-hero-visual">
            <HeroCycleDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Page ────────────────────────────────────────────────────── */
function LearnovaPageInner() {
  const { open } = useDemoModal()
  return (
    <div className="lv-page">
      <Navbar />
      <IconSprite />

      <style>{`
        .lv-page{--lv-blue:#0694d1;--lv-blue-dark:#057fb4;--lv-ink:#113347;--lv-navy:#071c2a;--lv-muted:#607785;--lv-line:#dce8ee;font-family:'GTWalsheimPro','GT Walsheim Pro',Arial,sans-serif;color:var(--lv-ink);-webkit-font-smoothing:antialiased}
        .lv-page *,.lv-page *:before,.lv-page *:after{box-sizing:border-box}
        .lv-page section{scroll-margin-top:70px}
        #plans{scroll-margin-top:70px}
        .lv-page svg.lv-i{stroke:currentColor;fill:none;stroke-width:1.8}

        /* Hero */
        .lv-hero{position:relative;overflow:hidden;background:var(--lv-navy);color:#fff;padding:40px 0}
        .lv-hero:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 74% 48%,rgba(6,148,209,.15),transparent 28%),radial-gradient(circle at 15% 75%,rgba(6,148,209,.08),transparent 33%),linear-gradient(115deg,#071c2a 0%,#082435 55%,#071b29 100%);pointer-events:none}
        .lv-hero:after{content:"";position:absolute;inset:0;opacity:.2;background-image:linear-gradient(rgba(118,190,220,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(118,190,220,.12) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 52%,#000 100%);mask-image:linear-gradient(to right,transparent 0,#000 52%,#000 100%);pointer-events:none}
        .lv-hero .container{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:40px}
        .lv-hero-content{max-width:720px}
        .lv-eyebrow{display:inline-flex;align-items:center;gap:10px;color:#75c9eb;font-size:13px;font-weight:700;letter-spacing:.08em}
        .lv-eyebrow:before{content:"";width:28px;height:1px;background:#75c9eb}
        .lv-hero-h1{margin:14px 0 16px;font-size:clamp(34px,5vw,56px);font-weight:700;line-height:1.05;letter-spacing:-.03em;max-width:600px;color:#fff}
        .lv-hero-copy{max-width:520px;font-size:16px;line-height:1.62;color:#bad0db;margin:0}
        .lv-hero-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:26px}
        .lv-cta,.lv-cta:hover,.lv-cta:focus{height:44px;border-radius:10px;padding:0 18px;display:inline-flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:14px;text-decoration:none;transition:transform .22s ease,box-shadow .22s ease,background .22s ease,border-color .22s ease}
        .lv-cta-primary,.lv-cta-primary:hover,.lv-cta-primary:focus{background:var(--lv-blue);color:#fff;box-shadow:0 12px 28px rgba(6,148,209,.2)}
        .lv-cta-primary:hover{transform:translateY(-2px);box-shadow:0 16px 34px rgba(6,148,209,.28)}
        .lv-cta-secondary,.lv-cta-secondary:hover,.lv-cta-secondary:focus{border:1px solid rgba(255,255,255,.24);background:rgba(255,255,255,.045);color:#eaf7fc}
        .lv-cta-secondary:hover{transform:translateY(-2px);border-color:rgba(117,201,235,.55);background:rgba(255,255,255,.07)}
        .lv-cta-arrow{transition:transform .22s ease}
        .lv-cta:hover .lv-cta-arrow{transform:translateX(3px)}

        /* Hero cycle diagram — radial ring of five nodes around a center badge */
        .lv-hero-visual{display:grid;grid-template-columns:minmax(0,1fr);place-items:center;position:relative}
        .lv-orbit{position:relative;width:min(470px,calc(100% - 16px));aspect-ratio:1}
        .lv-orbit-svg{position:absolute;top:0;left:0;width:100%;height:100%;overflow:visible}
        .lv-orbit-ring{fill:none;stroke:rgba(144,205,229,.2);stroke-width:1}
        .lv-orbit-ring.lv-inner{stroke-dasharray:5 8;animation:lvRingDash 18s linear infinite}
        .lv-orbit-spoke{stroke:rgba(144,205,229,.15);stroke-width:1}
        .lv-orbit-dot{fill:#55c3ef;filter:drop-shadow(0 0 7px rgba(85,195,239,.6))}
        .lv-orbit-sweep{fill:none;stroke:#55c3ef;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:9 14;animation:lvRingDash 10s linear infinite}
        .lv-orbit-halo{fill:rgba(6,148,209,.045);stroke:rgba(117,201,235,.18);stroke-width:1}
        @keyframes lvRingDash{to{stroke-dashoffset:-120}}
        .lv-orbit-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:150px;height:150px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:rgba(7,28,42,.86);border:1px solid rgba(117,201,235,.38);box-shadow:0 0 0 12px rgba(6,148,209,.045),0 24px 55px rgba(0,0,0,.24);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
        .lv-orbit-core span{font-size:12px;letter-spacing:.1em;color:#75c9eb;margin-bottom:7px}
        .lv-orbit-core strong{font-size:17px;line-height:1.15;color:#fff;letter-spacing:-.025em}
        .lv-orbit-core small{margin-top:8px;font-size:11px;color:#8eabb9}
        .lv-node{position:absolute;width:132px;min-height:56px;padding:9px 11px;border-radius:14px;background:rgba(8,35,52,.88);border:1px solid rgba(144,205,229,.2);box-shadow:0 16px 34px rgba(0,0,0,.16);display:grid;grid-template-columns:30px 1fr;align-items:center;gap:8px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);animation:lvNodeFloat 5.5s ease-in-out infinite}
        .lv-node-icon{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(6,148,209,.11);color:#6fd0f5}
        .lv-node svg{width:17px;height:17px}
        .lv-node b{display:block;font-size:13px;color:#f7fcfe;line-height:1.15}
        .lv-node small{display:block;font-size:10.5px;color:#829fab;margin-top:3px;line-height:1.2}
        .lv-n1{left:50%;top:0;transform:translateX(-50%);animation-delay:0s}
        .lv-n2{right:0;top:27%;animation-delay:.7s}
        .lv-n3{right:6%;bottom:5%;animation-delay:1.4s}
        .lv-n4{left:6%;bottom:5%;animation-delay:2.1s}
        .lv-n5{left:0;top:27%;animation-delay:2.8s}
        @keyframes lvNodeFloat{0%,100%{margin-top:0}50%{margin-top:-5px}}

        /* Shared section headings */
        .lv-section-head{text-align:center;margin:0 auto}
        .lv-section-head h2{margin:0;font-size:clamp(32px,3.5vw,50px);font-weight:700;line-height:1.08;letter-spacing:-.038em;color:var(--lv-navy)}
        .lv-section-head p{margin:15px auto 0;color:#667c88;font-size:16.5px;line-height:1.5;max-width:640px}
        .lv-kicker{display:inline-flex;align-items:center;gap:9px;color:var(--lv-blue);font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;margin-bottom:14px}
        .lv-kicker:before,.lv-kicker:after{content:"";width:22px;height:2px;border-radius:2px;background:var(--lv-blue);opacity:.55}

        .lv-inline-link{display:inline-flex;align-items:center;gap:6px;background:none;border:none;padding:0;color:var(--lv-blue);font-weight:700;font-size:13.5px;cursor:pointer;text-decoration:none}
        .lv-inline-link:hover{color:var(--lv-blue-dark);text-decoration:underline}

        .lv-clip-placeholder{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(135deg,#0d2a3c,#0a1f2d);color:#9eb4bf;text-align:center;padding:16px}
        .lv-clip-placeholder-title{font-size:13px;font-weight:700;color:#cfe3ea}
        .lv-clip-placeholder-sub{font-size:11.5px}
        .lv-clip-caption{margin:8px 2px 0;font-size:12px;color:#7a8c96}

        /* FAQ */
        .lv-faq{padding:40px 0;background:#f7fbfd;border-bottom:1px solid #e5eef3;position:relative;overflow:hidden}
        .lv-faq:before{content:"";position:absolute;left:-200px;bottom:-220px;width:620px;height:460px;background:radial-gradient(circle,rgba(6,148,209,.06),rgba(6,148,209,0) 70%);pointer-events:none}
        .lv-faq .container{position:relative;z-index:1}
        .lv-faq-list{max-width:1040px;margin:36px auto 0;display:grid;grid-template-columns:repeat(2,1fr);gap:14px;align-items:start}
        .lv-faq-item{background:#fff;border:1px solid var(--lv-line);border-radius:14px;overflow:hidden}
        .lv-faq-q{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;background:none;border:none;text-align:left;font-size:14.5px;font-weight:700;color:var(--lv-navy);cursor:pointer}
        .lv-faq-chev{transition:transform .2s ease;flex-shrink:0}
        .lv-faq-chev.is-open{transform:rotate(180deg)}
        .lv-faq-a{overflow:hidden;transition:max-height .3s ease;padding:0 18px}
        .lv-faq-a p{margin:0 0 16px;font-size:13.5px;line-height:1.6;color:#607784}

        /* Full demo tour */
        .lv-full-tour{padding:40px 0;background:#fff}
        .lv-full-tour-card{margin-top:36px;border:1px solid var(--lv-line);border-radius:22px;background:#f7fbfd;box-shadow:0 20px 50px rgba(17,51,71,.1);padding:20px 20px 28px}
        .lv-full-tour-player{border-radius:16px;overflow:hidden;box-shadow:0 14px 34px rgba(17,51,71,.14)}
        .lv-full-tour-video{width:100%;aspect-ratio:16/9;display:block;background:#0a2434}
        .lv-tour-chapters-hint{text-align:center;margin:20px 0 10px;font-size:12px;font-weight:600;color:#8aa0b3}
        .lv-tour-chapters{display:flex;flex-wrap:wrap;gap:2px;margin:0 auto;justify-content:center;max-width:100%;width:max-content;border:1px solid var(--lv-line);border-radius:999px;background:#fff;padding:4px;box-shadow:0 2px 8px rgba(17,51,71,.04)}
        .lv-tour-chapter{padding:7px 14px;border-radius:999px;border:1px solid transparent;background:transparent;color:#2c4958;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap}
        .lv-tour-chapter:hover:not(:disabled):not(.lv-tour-chapter-active){background:#f0f6fa;color:var(--lv-blue)}
        .lv-tour-chapter:disabled{opacity:.5;cursor:not-allowed}
        .lv-tour-chapter-active{background:var(--lv-blue);color:#fff}
        .lv-full-tour-cta{display:flex;justify-content:center;margin-top:22px}

        /* Why Enterprises Choose Koenig */
        .lv-proof{padding:40px 0;background:#f7fbfd;border-bottom:1px solid #e5eef3}
        .lv-proof-head{margin-bottom:40px}
        .lv-proof-grid{border:1px solid var(--lv-line);border-radius:18px;overflow:hidden;background:#fff;display:grid;grid-template-columns:repeat(4,1fr);margin:-1px 0 0 -1px;width:calc(100% + 1px)}
        .lv-proof-item{padding:28px 30px;min-height:126px;display:flex;flex-direction:column;justify-content:center;text-align:center;border-top:1px solid var(--lv-line);border-left:1px solid var(--lv-line)}
        .lv-proof-value{font-size:30px;font-weight:800;letter-spacing:-.035em;color:var(--lv-blue);margin-bottom:6px}
        .lv-proof-label{font-size:13.5px;color:#627784;line-height:1.4}

        /* Enquiry */
        .lv-contact{background:var(--lv-navy);padding:40px 0;position:relative;overflow:hidden}
        .lv-contact:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 0,rgba(6,148,209,.12),transparent 34%);pointer-events:none}
        .lv-contact-head{text-align:center;color:#fff;margin-bottom:26px}
        .lv-contact-kicker{font-size:11px;letter-spacing:.12em;color:#70c9ec;font-weight:800;margin-bottom:10px;text-transform:uppercase}
        .lv-contact-head h2{font-size:38px;font-weight:700;letter-spacing:-.035em;margin:0;color:#fff;line-height:1.2}
        .lv-contact-hl{color:#41b8e9}
        .lv-contact-head p{margin:10px 0 0;color:#9eb4bf;font-size:14px}
        .lv-form-card{background:#fff;border-radius:20px;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,.2);position:relative}
        .lv-demo-title{font-weight:800;font-size:15px;color:#16394b;margin-bottom:14px;text-align:center}
        .lv-contact-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}
        .lv-contact-action,.lv-contact-action:hover,.lv-contact-action:focus{height:42px;border:1px solid var(--lv-line);background:#fff;border-radius:10px;color:#2d4b5c;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;gap:9px;text-decoration:none;transition:border-color .18s ease,background .18s ease}
        .lv-contact-action:hover{border-color:#b9dbe8;background:#f7fbfd}

        /* Modals (demo form) */
        .lv-modal-overlay{position:fixed;inset:0;z-index:60;background:rgba(5,15,24,.6);display:flex;align-items:center;justify-content:center;padding:16px}
        .lv-modal-dialog{width:100%;max-width:560px;max-height:90vh;overflow-y:auto;background:#fff;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.3)}
        .lv-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px;border-bottom:1px solid var(--lv-line);position:sticky;top:0;background:#fff;z-index:1}
        .lv-modal-title{margin:0;font-size:16px;font-weight:800;color:var(--lv-navy)}
        .lv-modal-close{width:30px;height:30px;border-radius:50%;border:none;background:#f0f4f7;color:#2c4958;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
        .lv-modal-body{padding:20px}

        @media (max-width:991px){
          .lv-hero .container{grid-template-columns:1fr}
          .lv-hero-content{text-align:center;margin:0 auto}
          .lv-eyebrow{justify-content:center}
          .lv-hero-copy{margin-left:auto;margin-right:auto}
          .lv-hero-ctas{justify-content:center}
          .lv-hero-visual{height:auto;min-height:0;margin-top:32px}
          .lv-orbit{width:min(520px,100%)}
          .lv-proof-grid{grid-template-columns:repeat(2,1fr)}
        }
        @media (max-width:767px){
          .lv-section-head h2{font-size:25px}
          .lv-faq-list{grid-template-columns:1fr}
          .lv-proof-head{margin-bottom:20px}
          .lv-proof-grid{grid-template-columns:1fr}
          .lv-contact-head h2{font-size:25px}
          .lv-form-card{padding:18px}
          .lv-contact-actions{grid-template-columns:1fr}
          .lv-tour-chapters{width:100%;max-width:420px}
          .lv-tour-chapter{padding:7px 11px;font-size:11.5px}
          .lv-full-tour-card{padding:14px 14px 20px;border-radius:18px}
        }
        @media (max-width:620px){
          .lv-hero-h1{font-size:34px}
          .lv-hero-ctas{flex-direction:column;align-items:stretch}
          .lv-cta{width:100%}
          .lv-orbit{width:410px;max-width:100%}
          .lv-orbit-core{width:136px;height:136px}
          .lv-orbit-core strong{font-size:16px}
          .lv-orbit-core small{font-size:12px}
          .lv-node{width:126px;min-height:56px;padding:9px 10px;grid-template-columns:28px 1fr}
          .lv-node-icon{width:28px;height:28px}
          .lv-node b{font-size:12px}
          .lv-node small{display:none}
        }

        /* Content-services cross-link */
        .lv-xlink-cta{text-decoration:none;background-image:linear-gradient(currentColor,currentColor);background-position:0 100%;background-repeat:no-repeat;background-size:0 1.5px;transition:background-size .2s ease}
        .lv-xlink-cta:hover{background-size:100% 1.5px}
        @media (max-width:480px){
          .lv-xlink{flex-wrap:wrap;border-radius:18px;text-align:center;justify-content:center}
        }
        @media (prefers-reduced-motion:reduce){
          .lv-page *,.lv-page *:before,.lv-page *:after{animation-duration:.001ms !important;animation-iteration-count:1 !important;transition-duration:.001ms !important}
        }
      `}</style>

      <Hero />

      <WhatMakesItDifferent />

      <FullTourSection />

      {/* ── PLANS: "From Running Training to Proving It Worked" ─────── */}
      <section className="lv-plans-shell" id="plans">
        <div className="px-4 lg:px-[50px]" style={{ background: '#fff', paddingTop: 40 }}>
          <div className="container mx-auto max-w-7xl">
            <div className="lv-section-head">
              <span className="lv-kicker">Plans</span>
              <h2>From Running Training to Proving It Worked</h2>
              <p>Each plan builds on the one before it, from delivering training to identifying skill gaps and proving business impact.</p>
            </div>
          </div>
        </div>
        <LearnovaPricingCards onRequestDemo={(planName) => open({ location: `plan:${planName}`, message: `I'd like a demo of the ${planName} plan.` })} />
      </section>

      {/* ── CONTENT-SERVICES CROSS-LINK ──────────────────────────── */}
      <div className="px-4 lg:px-[50px]" style={{ background: '#fff' }}>
        <div className="container mx-auto max-w-7xl" style={{ padding: '8px 0 32px', display: 'flex', justifyContent: 'center' }}>
          <div
            className="lv-xlink"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '11px 20px', borderRadius: 999,
              background: '#F7FBFD', border: '1px solid var(--lv-line)',
            }}
          >
            <span
              style={{
                flex: 'none', width: 26, height: 26, borderRadius: '50%',
                display: 'grid', placeItems: 'center',
                background: 'rgba(6,148,209,.1)', color: 'var(--lv-blue)',
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M9 15h6M9 11h3" /></svg>
            </span>
            <p style={{ margin: 0, fontSize: 13.5, color: '#607784', whiteSpace: 'normal' }}>
              Already have an LMS and only need content?{' '}
              <Link
                href="/content-services?ref=learnova"
                className="lv-xlink-cta"
                style={{ color: 'var(--lv-blue)', fontWeight: 700 }}
              >
                Explore our content services →
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* ── WHY ENTERPRISES CHOOSE KOENIG ────────────────────────── */}
      <section className="lv-proof" id="why">
       <div className="px-4 lg:px-[50px]">
        <div className="container mx-auto max-w-7xl">
          <div className="lv-section-head lv-proof-head">
            <span className="lv-kicker">Why Koenig</span>
            <h2>Why Enterprises Choose Koenig</h2>
            <p>LearNova combines enterprise learning technology with Koenig&apos;s global training experience and dedicated support.</p>
          </div>
          <div className="lv-proof-grid">
            {PROOF_STATS.map(s => (
              <div key={s.label} className="lv-proof-item">
                <div className="lv-proof-value">{s.value}</div>
                <div className="lv-proof-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
       </div>
      </section>

      {/* ── REQUEST INFO FORM ────────────────────────────────────── */}
      <section className="lv-contact" id="request">
       <div className="px-4 lg:px-[50px]">
        <div className="container relative mx-auto max-w-[760px]">
          <div className="lv-contact-head">
            <div className="lv-contact-kicker">Let&apos;s Talk</div>
            <h2>Enterprise LMS From <span className="lv-contact-hl">Koenig</span></h2>
            <p>Request more information about LearNova</p>
          </div>
          <div className="lv-form-card">
            <div className="lv-demo-title">Book a Free Demo of LearNova</div>
            <div className="lv-contact-actions">
              <a className="lv-contact-action" href="https://wa.me/919840722417" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#25D366' }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                WhatsApp us
              </a>
              <a className="lv-contact-action" href="mailto:info@koenig-solutions.com">
                <svg className="lv-i" width="16" height="16" viewBox="0 0 24 24"><use href="#lv-i-mail" /></svg>
                Email us
              </a>
            </div>
            <InquiryForm location="closing_inline" />
          </div>
        </div>
       </div>
      </section>

      {/* ── FAQs ──────────────────────────────────────────────────── */}
      <section className="lv-faq" id="faqs">
        <div className="px-4 lg:px-[50px]">
          <div className="container mx-auto max-w-7xl">
            <div className="lv-section-head">
              <span className="lv-kicker">FAQ</span>
              <h2>Frequently Asked Questions</h2>
            </div>
            <FaqAccordion />
          </div>
        </div>
      </section>
    </div>
  )
}

export default function LearnovaPage() {
  return (
    <DemoModalProvider>
      <LearnovaPageInner />
    </DemoModalProvider>
  )
}
