'use client'
import { useRef } from 'react'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import LearnovaPricingCards from './components/pricing-cards'
import { ActiveClipProvider, ClipLightboxProvider, ClipPlayer, useClipLightbox } from './components/clip-player'
import { DemoModalProvider, useDemoModal } from './components/demo-modal'
import { FullTourModalProvider, useFullTourModal } from './components/full-tour-modal'
import { StickyMobileCta } from './components/sticky-mobile-cta'
import { FaqAccordion } from './components/faq-accordion'
import { InquiryForm } from './components/inquiry-form'
import { getClip, TOUR_CHAPTERS } from './lib/clips'
import { pushEvent } from './lib/tracking'

/* ── Flags: empty, hidden slots — flip to true once real content exists. ── */
const SHOW_LOGOS = false
const SHOW_TESTIMONIAL = false
const SHOW_CASE_STUDY = false

/* ── Data (verbatim from koenig-solutions.com/learnova) ── */
const FEATURES = [
  {
    icon: 'lv-i-spark', title: 'AI-Powered Learning & Content',
    desc: 'AI-powered content creation, video generation from prompts and documents, an AI learner assistant, translation in 40+ languages, and AI-generated quizzes.',
  },
  {
    icon: 'lv-i-target', title: 'Skills Gap to Job-Ready Outcomes',
    desc: 'Pre-training skill assessment, role-based skill mapping and smart cohorting, with assessments and Capstones to validate skills.',
  },
  {
    icon: 'lv-i-award', title: 'Engaging & Connected Learning Experience',
    desc: 'Learning people actually want to finish, with game-style rewards, live progress dashboards, and all your content in one place.',
  },
  {
    icon: 'lv-i-shield', title: 'Enterprise-Ready Platform & Security',
    desc: 'Role and permission management, enterprise-grade data security, custom branding and white labeling, and audit logs and activity tracking.',
  },
  {
    icon: 'lv-i-stack', title: 'Extensive Learning Content Library',
    desc: 'Ready-to-launch courses across compliance, soft skills, IT, and cloud, so learning can begin from day one.',
  },
  {
    icon: 'lv-i-users', title: 'End-to-End Customer Success',
    desc: 'A dedicated success manager with you from setup to scale, training your admins and supporting you long after go-live.',
  },
]

/** How each "What Makes It Different" card shows product video.
    No card keeps a persistent video thumbnail — each shows short text
    highlights plus one or more "Watch a clip" links that open the shared
    lightbox on click, so video never repeats as a visual motif down the page. */
type FeatureMedia =
  | { type: 'link' }
  | { type: 'none'; highlights: string[]; previewClipId?: string; clips?: { label: string; clipId: string }[] }

const FEATURE_MEDIA: Record<string, FeatureMedia> = {
  'AI-Powered Learning & Content': {
    type: 'none',
    highlights: ['AI content creation from prompts or documents', 'AI-generated quizzes', 'Translation in 40+ languages', 'An AI learner assistant'],
    clips: [
      { label: 'Course builder', clipId: 'B1' },
      { label: 'Quiz', clipId: 'B2' },
      { label: 'Video', clipId: 'B3' },
      { label: 'Translation', clipId: 'B4' },
      { label: 'Learning path', clipId: 'B5' },
      { label: 'Assistant', clipId: 'B6' },
    ],
  },
  'Skills Gap to Job-Ready Outcomes': { type: 'link' },
  'Engaging & Connected Learning Experience': {
    type: 'none', previewClipId: 'E1',
    highlights: ['Points, streaks and leaderboards', 'Live progress dashboards', 'Works on mobile'],
  },
  'Enterprise-Ready Platform & Security': {
    type: 'none', previewClipId: 'P1',
    highlights: ['Custom branding and white-labeling', 'Single sign-on (SSO)', 'Role-based permissions and audit logs'],
  },
  'Extensive Learning Content Library': {
    type: 'none', previewClipId: 'L1',
    highlights: ['Compliance, soft skills, IT and cloud courses', 'Bring your own SCORM/xAPI content', 'Ready to launch from day one'],
  },
  'End-to-End Customer Success': {
    type: 'none', previewClipId: 'C1',
    highlights: ['Dedicated Customer Success Manager', 'Admin onboarding and training', 'Ongoing support after go-live'],
  },
}

const PROOF_STATS = [
  { value: '33+', label: 'Years of workforce training experience' },
  { value: 'Global', label: 'Training delivery across distributed teams' },
  { value: 'AI + Human', label: 'Custom content creation when you need it' },
  { value: 'Dedicated', label: 'Customer Success support from onboarding onward' },
]

const TRUST_STRIP_ITEMS = [
  '33+ years of workforce training', 'Global delivery', 'AI + Human content creation', 'Dedicated customer success',
]

const CYCLE_NODES = [
  { key: 'n1', icon: 'lv-i-target', label: 'Assess', sub: 'A short pre-training assessment measures where each learner stands today, before any course is assigned', clipId: 'S1' },
  { key: 'n2', icon: 'lv-i-map', label: 'Map', sub: 'Results map onto a skill-gap chart by department and role, so you know exactly where to focus first', clipId: 'S2' },
  { key: 'n3', icon: 'lv-i-book', label: 'Learn', sub: 'Learners are grouped into cohorts and pointed at the course paths that close their specific gaps', clipId: 'S3' },
  { key: 'n4', icon: 'lv-i-award', label: 'Validate', sub: 'A capstone project, reviewed by an expert, proves the skill was actually applied — not just watched', clipId: 'S4' },
  { key: 'n5', icon: 'lv-i-chart', label: 'Measure', sub: 'A live skill-gap heatmap and sponsor report show what’s left to close, department by department', clipId: 'S5' },
]

/* ── Icon sprite, matching the live page's inline symbol defs ── */
function IconSprite() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
      <symbol id="lv-i-spark" viewBox="0 0 24 24"><path d="M12 3l1.2 4.2L17 9l-3.8 1.8L12 15l-1.2-4.2L7 9l3.8-1.8L12 3z" /><path d="M5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15z" /></symbol>
      <symbol id="lv-i-map" viewBox="0 0 24 24"><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M8 6h8M7 8l4 8M17 8l-4 8" /></symbol>
      <symbol id="lv-i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3 19c.7-3.2 2.7-5 6-5s5.3 1.8 6 5" /><circle cx="17" cy="9" r="2" /><path d="M16 14c2.5.2 4 1.5 5 4" /></symbol>
      <symbol id="lv-i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" /><path d="m9 14-2 7 5-3 5 3-2-7" /></symbol>
      <symbol id="lv-i-chart" viewBox="0 0 24 24"><path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7" /></symbol>
      <symbol id="lv-i-stack" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" /></symbol>
      <symbol id="lv-i-shield" viewBox="0 0 24 24"><path d="M12 3 20 6v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3z" /><path d="m9 12 2 2 4-4" /></symbol>
      <symbol id="lv-i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></symbol>
      <symbol id="lv-i-book" viewBox="0 0 24 24"><path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4z" /><path d="M20 4h-6a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h6V4z" /></symbol>
      <symbol id="lv-i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></symbol>
      <symbol id="lv-i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></symbol>
    </svg>
  )
}

/* ── Skills-first cycle — all 5 steps shown at once in one row ── */
function CycleTabs() {
  const { open } = useDemoModal()
  const { open: openClip } = useClipLightbox()

  return (
    <section className="lv-cycle" id="cycle">
      <div className="px-4 lg:px-[50px]">
        <div className="container mx-auto max-w-7xl">
          <div className="lv-section-head">
            <span className="lv-kicker">How It Works</span>
            <h2>One connected, skills-first cycle</h2>
          </div>
          <div className="lv-cycle-grid">
            {CYCLE_NODES.map((n, i) => (
              <div key={n.key} className="lv-cycle-card">
                <div className="lv-cycle-card-icon"><svg className="lv-i"><use href={`#${n.icon}`} /></svg></div>
                <span className="lv-cycle-step">Step {i + 1} of {CYCLE_NODES.length}</span>
                <h3>{n.label}</h3>
                <p>{n.sub}.</p>
                <div className="lv-cycle-copy-links">
                  <button type="button" className="lv-feature-clip-chip" onClick={() => openClip(n.clipId, n.label)}>
                    Watch a clip ↗
                  </button>
                  <button type="button" className="lv-inline-link" onClick={() => open({ location: `cycle:${n.label}` })}>
                    See it in a demo →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── "What Makes It Different" feature card ──────────────────── */
function FeatureCard({ f }: { f: typeof FEATURES[number] }) {
  const { open } = useDemoModal()
  const { open: openClip } = useClipLightbox()
  const media = FEATURE_MEDIA[f.title]
  return (
    <article className="lv-feature-card">
      <div className="lv-feature-head">
        <div className="lv-card-icon"><svg className="lv-i"><use href={`#${f.icon}`} /></svg></div>
        <h3>{f.title}</h3>
      </div>
      <div className="lv-feature-body">
        <p>{f.desc}</p>
        {media?.type === 'none' && (
          <ul className="lv-feature-highlights">
            {media.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}
        {media?.type === 'none' && media.clips && (
          <div className="lv-feature-clip-chips">
            {media.clips.map((c) => (
              <button key={c.clipId} type="button" className="lv-feature-clip-chip" onClick={() => openClip(c.clipId, `${f.title}: ${c.label}`)}>
                {c.label} ↗
              </button>
            ))}
          </div>
        )}
        <div className="lv-feature-actions">
          {media?.type === 'none' && media.previewClipId && (
            <button type="button" className="lv-inline-link lv-inline-link-muted" onClick={() => openClip(media.previewClipId!, f.title)}>
              Watch a clip ↗
            </button>
          )}
          {media?.type === 'link' ? (
            <a href="#cycle" className="lv-inline-link">See the skills-first cycle ↓</a>
          ) : (
            <button type="button" className="lv-inline-link" onClick={() => open({ location: `feature_card:${f.title}` })}>
              See it in action →
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

/* ── Proof / outcomes section ─────────────────────────────────── */
function OutcomesSection() {
  const { open: openClip } = useClipLightbox()
  return (
    <section className="lv-outcomes" id="outcomes">
      <div className="px-4 lg:px-[50px]">
        <div className="container mx-auto max-w-7xl">
          <div className="lv-section-head">
            <span className="lv-kicker">Results</span>
            <h2>From running training to proving it worked</h2>
          </div>
          <div className="lv-outcomes-grid">
            <span className="lv-sample-badge">Sample data shown</span>
            <div className="lv-outcomes-stats">
              <div className="lv-outcomes-stat">
                <div className="lv-outcomes-stat-value">+38%</div>
                <div className="lv-outcomes-stat-label">Average skill growth</div>
              </div>
              <div className="lv-outcomes-stat">
                <div className="lv-outcomes-stat-value">5.2 weeks</div>
                <div className="lv-outcomes-stat-label">Time to competency (down from 8)</div>
              </div>
              <div className="lv-outcomes-stat">
                <div className="lv-outcomes-stat-value">&minus;22%</div>
                <div className="lv-outcomes-stat-label">Support tickets after training — reported by managers</div>
              </div>
            </div>
            <p className="lv-outcomes-caption">Illustrative sample data from the Learnova demo.</p>
            <button type="button" className="lv-outcomes-watch" onClick={() => openClip('R1', 'Reports and ROI report')}>
              Watch the report <svg className="lv-i" width="14" height="14"><use href="#lv-i-play" /></svg>
            </button>
            {SHOW_TESTIMONIAL && <div className="lv-outcomes-testimonial" />}
            {SHOW_CASE_STUDY && <a className="lv-inline-link" href="#">Read the case study →</a>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Full demo tour section ──────────────────────────────────── */
function FullTourSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const clip = getClip('T')
  const { open } = useDemoModal()
  const seekTo = (atSec: number) => {
    if (videoRef.current) { videoRef.current.currentTime = atSec; videoRef.current.play().catch(() => {}) }
  }
  if (!clip) return null
  return (
    <section className="lv-full-tour" id="full-tour">
      <div className="px-4 lg:px-[50px]">
        <div className="container mx-auto max-w-7xl">
          <div className="lv-section-head">
            <span className="lv-kicker">Product Tour</span>
            <h2>See the whole platform in about 5 minutes</h2>
          </div>
          <div className="lv-full-tour-player">
            {clip.src ? (
              <video ref={videoRef} className="lv-full-tour-video" src={clip.src} poster={clip.poster ?? undefined} controls playsInline aria-label={clip.title} onPlay={() => pushEvent('video_play', { clip_id: 'T' })} />
            ) : (
              <div className="lv-clip-placeholder" style={{ aspectRatio: '16/9' }}>
                <span className="lv-clip-placeholder-title">{clip.title}</span>
                <span className="lv-clip-placeholder-sub">Video coming soon</span>
              </div>
            )}
          </div>
          <div className="lv-tour-chapters lv-tour-chapters-inline" role="list" aria-label="Tour chapters">
            {TOUR_CHAPTERS.map((c) => (
              <button key={c.label} type="button" role="listitem" className="lv-tour-chapter" onClick={() => seekTo(c.atSec)} disabled={!clip.src}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="lv-full-tour-cta">
            <button type="button" className="lv-cta lv-cta-primary" onClick={() => open({ location: 'full_tour_section' })}>Book a Free Demo</button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Hero ─────────────────────────────────────────────────────── */
function Hero() {
  const { open } = useDemoModal()
  const { open: openTour } = useFullTourModal()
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
              <a className="lv-cta lv-cta-secondary" href="#different">Explore Capabilities <span className="lv-cta-arrow" aria-hidden="true">&darr;</span></a>
            </div>
            <p className="lv-hero-subcta">30-minute walkthrough, tailored to your team.</p>
            <div className="lv-trust-strip">
              {TRUST_STRIP_ITEMS.map((t) => <span key={t} className="lv-trust-item">{t}</span>)}
            </div>
            {SHOW_LOGOS && <div className="lv-trust-logos" />}
          </div>
          <div className="lv-hero-visual">
            <button type="button" className="lv-hero-reel" onClick={openTour} aria-label="Watch the 5-minute tour">
              <ClipPlayer clipId="A" eager aspect="4/3" />
              <span className="lv-hero-reel-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
            </button>
            <button type="button" className="lv-tour-link" onClick={openTour}>
              <svg className="lv-i" width="14" height="14"><use href="#lv-i-play" /></svg>
              Watch the 5-minute tour
            </button>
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
        .lv-hero-subcta{margin:10px 0 0;font-size:12.5px;color:#8eabb9}
        .lv-trust-strip{display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:18px}
        .lv-trust-item{font-size:12px;color:#9eb4bf;position:relative;padding-left:14px}
        .lv-trust-item:before{content:"";position:absolute;left:0;top:50%;width:5px;height:5px;border-radius:50%;background:#55c3ef;transform:translateY(-50%)}

        .lv-hero-visual{display:flex;flex-direction:column;align-items:center;gap:14px}
        .lv-hero-reel{position:relative;display:block;width:min(440px,100%);border-radius:20px;overflow:hidden;border:1px solid rgba(117,201,235,.3);box-shadow:0 24px 55px rgba(0,0,0,.28);background:#0a2434;padding:0;cursor:pointer}
        .lv-hero-reel-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:rgba(5,20,30,.55);backdrop-filter:blur(2px);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(0,0,0,.35);transition:transform .2s ease,background .2s ease}
        .lv-hero-reel-play svg{margin-left:3px}
        .lv-hero-reel:hover .lv-hero-reel-play{transform:translate(-50%,-50%) scale(1.08);background:rgba(6,148,209,.85)}
        .lv-tour-link{display:inline-flex;align-items:center;gap:7px;background:none;border:none;color:#75c9eb;font-size:13px;font-weight:700;cursor:pointer;padding:0}
        .lv-tour-link:hover{color:#fff}

        /* Shared section headings */
        .lv-section-head{text-align:center;margin:0 auto}
        .lv-section-head h2{margin:0;font-size:clamp(32px,3.5vw,50px);font-weight:700;line-height:1.08;letter-spacing:-.038em;color:var(--lv-navy)}
        .lv-section-head p{margin:15px auto 0;color:#667c88;font-size:16.5px;line-height:1.5;max-width:640px}
        .lv-kicker{display:inline-flex;align-items:center;gap:9px;color:var(--lv-blue);font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;margin-bottom:14px}
        .lv-kicker:before,.lv-kicker:after{content:"";width:22px;height:2px;border-radius:2px;background:var(--lv-blue);opacity:.55}

        /* Skills-first cycle tabs */
        .lv-cycle{padding:40px 0;background:#fff;border-bottom:1px solid #e5eef3}
        .lv-cycle-grid{margin-top:36px;display:grid;grid-template-columns:repeat(5,1fr);gap:18px}
        .lv-cycle-card{text-align:center;background:#fff;border:1px solid var(--lv-line);border-radius:20px;padding:26px 20px;box-shadow:0 10px 30px rgba(17,51,71,.045);display:flex;flex-direction:column;align-items:center;height:100%}
        .lv-cycle-card-icon{width:48px;height:48px;border-radius:14px;background:var(--lv-blue);color:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:12px;box-shadow:0 10px 24px rgba(6,148,209,.21)}
        .lv-cycle-card-icon svg{width:23px;height:23px}
        .lv-cycle-step{font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8aa0ab;margin-bottom:6px}
        .lv-cycle-card h3{margin:0 0 7px;font-size:19px;font-weight:700;color:var(--lv-navy)}
        .lv-cycle-card p{margin:0 0 16px;color:#607784;font-size:13.5px;line-height:1.5}
        .lv-cycle-copy-links{display:flex;flex-direction:column;gap:10px;align-items:center;margin-top:auto}
        .lv-inline-link{display:inline-flex;align-items:center;gap:6px;background:none;border:none;padding:0;color:var(--lv-blue);font-weight:700;font-size:13.5px;cursor:pointer;text-decoration:none}
        .lv-inline-link:hover{color:var(--lv-blue-dark);text-decoration:underline}

        /* Clip player (shared) */
        .lv-clip{position:relative;width:100%;border-radius:14px;overflow:hidden;background:#0a2434}
        .lv-clip-video,.lv-clip-poster-img{width:100%;height:100%;object-fit:cover;display:block}
        .lv-clip-poster-btn{position:relative;width:100%;height:100%;border:none;padding:0;cursor:pointer;background:#0a2434}
        .lv-clip-play-badge{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(5,20,30,.25);transition:background .2s ease}
        .lv-clip-poster-btn:hover .lv-clip-play-badge{background:rgba(5,20,30,.4)}
        .lv-clip-play-badge svg{filter:drop-shadow(0 4px 12px rgba(0,0,0,.4))}
        .lv-clip-placeholder{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(135deg,#0d2a3c,#0a1f2d);color:#9eb4bf;text-align:center;padding:16px}
        .lv-clip-placeholder-icon{opacity:.6}
        .lv-clip-placeholder-title{font-size:13px;font-weight:700;color:#cfe3ea}
        .lv-clip-placeholder-sub{font-size:11.5px}
        .lv-clip-caption{margin:8px 2px 0;font-size:12px;color:#7a8c96}

        /* Features */
        .lv-features{padding:40px 0;background:#f7fbfd;border-bottom:1px solid #e5eef3;position:relative;overflow:hidden}
        .lv-features:before{content:"";position:absolute;left:50%;top:-260px;width:820px;height:540px;transform:translateX(-50%);background:radial-gradient(circle,rgba(6,148,209,.08),rgba(6,148,209,0) 70%);pointer-events:none}
        .lv-features .container{position:relative;z-index:1}
        .lv-features-top{margin-bottom:48px}
        .lv-features-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
        .lv-feature-card{height:100%;min-height:252px;background:#fff;border:1px solid #d9e7ed;border-radius:20px;position:relative;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 10px 30px rgba(17,51,71,.045);transition:transform .28s cubic-bezier(.2,.7,.2,1),box-shadow .28s ease,border-color .28s ease}
        .lv-feature-card:hover{transform:translateY(-5px);box-shadow:0 22px 48px rgba(17,51,71,.10);border-color:#b9dbe8}
        .lv-feature-head{min-height:118px;display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:18px;padding:22px 24px;position:relative;overflow:hidden;background:linear-gradient(135deg,#edf8fd 0%,#f8fcfe 58%,#eef8fc 100%);border-bottom:1px solid #e1ebf0}
        .lv-card-icon{width:64px;height:64px;border-radius:17px;background:#fff;display:grid;place-items:center;color:var(--lv-blue);border:1px solid rgba(6,148,209,.18);box-shadow:0 10px 24px rgba(6,148,209,.11);position:relative;z-index:2;transition:transform .28s ease,background .28s ease,color .28s ease,box-shadow .28s ease}
        .lv-card-icon svg{width:31px;height:31px}
        .lv-feature-head h3{margin:0;position:relative;z-index:2;font-size:20px;font-weight:700;line-height:1.24;letter-spacing:-.026em;color:#103247;max-width:290px}
        .lv-feature-body{padding:22px 24px 25px;display:flex;flex-direction:column;align-items:flex-start;flex:1;background:#fff;position:relative;gap:10px}
        .lv-feature-body:before{content:"";position:absolute;left:24px;top:0;width:44px;height:3px;border-radius:0 0 3px 3px;background:var(--lv-blue);opacity:.9}
        .lv-feature-card p{margin:0;font-size:14.25px;line-height:1.68;color:#607784}
        .lv-feature-card:hover .lv-card-icon{transform:translateY(-2px) scale(1.03);background:var(--lv-blue);color:#fff;box-shadow:0 14px 28px rgba(6,148,209,.21)}
        .lv-feature-highlights{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px;width:100%}
        .lv-feature-highlights li{font-size:13.5px;color:#44596b;padding-left:18px;position:relative}
        .lv-feature-highlights li:before{content:"";position:absolute;left:0;top:7px;width:7px;height:7px;border-radius:2px;background:var(--lv-blue);opacity:.75}
        .lv-inline-link-muted{color:#607784;font-weight:600}
        .lv-inline-link-muted:hover{color:var(--lv-blue)}
        .lv-feature-clip-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
        .lv-feature-clip-chip{padding:5px 11px;border-radius:999px;border:1px solid var(--lv-line);background:#fff;color:#44596b;font-size:11.5px;font-weight:700;cursor:pointer}
        .lv-feature-clip-chip:hover{background:var(--lv-blue);border-color:var(--lv-blue);color:#fff}
        .lv-feature-actions{display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin-top:auto;padding-top:6px}

        /* Outcomes / proof */
        .lv-outcomes{padding:40px 0;background:#fff;border-bottom:1px solid #e5eef3;position:relative;overflow:hidden}
        .lv-outcomes:before{content:"";position:absolute;right:-180px;top:-200px;width:620px;height:460px;background:radial-gradient(circle,rgba(6,148,209,.07),rgba(6,148,209,0) 70%);pointer-events:none}
        .lv-outcomes .container{position:relative;z-index:1}
        .lv-outcomes-grid{margin-top:28px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px}
        .lv-sample-badge{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#0a5a84;background:#d3eafb;padding:4px 10px;border-radius:999px}
        .lv-outcomes-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--lv-line);border:1px solid var(--lv-line);border-radius:18px;overflow:hidden;width:100%;max-width:860px;box-shadow:0 10px 30px rgba(17,51,71,.045)}
        .lv-outcomes-stat{background:#fff;padding:30px 26px;display:flex;flex-direction:column;gap:7px}
        .lv-outcomes-stat-value{font-size:32px;font-weight:800;letter-spacing:-.035em;color:var(--lv-blue)}
        .lv-outcomes-stat-label{font-size:13.5px;color:#627784;line-height:1.4}
        .lv-outcomes-caption{margin:0;font-size:12px;color:#8aa0ab;font-style:italic}
        .lv-outcomes-watch{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;border-radius:999px;border:1.5px solid var(--lv-blue);background:#fff;color:var(--lv-blue);font-weight:700;font-size:14px;cursor:pointer;transition:all .2s ease}
        .lv-outcomes-watch svg{fill:currentColor}
        .lv-outcomes-watch:hover{background:var(--lv-blue);color:#fff;transform:translateY(-1px)}

        /* Full demo tour */
        .lv-full-tour{padding:40px 0;background:#fff}
        .lv-full-tour-player{margin-top:36px;border-radius:18px;overflow:hidden;box-shadow:0 20px 50px rgba(17,51,71,.12)}
        .lv-full-tour-video{width:100%;aspect-ratio:16/9;display:block;background:#0a2434}
        .lv-tour-chapters{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;justify-content:center}
        .lv-tour-chapter{padding:7px 14px;border-radius:999px;border:1px solid var(--lv-line);background:#fff;color:#2c4958;font-size:12.5px;font-weight:700;cursor:pointer}
        .lv-tour-chapter:hover:not(:disabled){border-color:var(--lv-blue);color:var(--lv-blue)}
        .lv-tour-chapter:disabled{opacity:.5;cursor:not-allowed}
        .lv-full-tour-cta{display:flex;justify-content:center;margin-top:26px}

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

        /* Sticky mobile CTA */
        .lv-sticky-cta{position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(7,28,42,.92);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-top:1px solid rgba(117,201,235,.25)}
        @media (min-width:768px){.lv-sticky-cta{display:none}}

        /* Modals (demo form + full tour) */
        .lv-modal-overlay{position:fixed;inset:0;z-index:60;background:rgba(5,15,24,.6);display:flex;align-items:center;justify-content:center;padding:16px}
        .lv-modal-dialog{width:100%;max-width:560px;max-height:90vh;overflow-y:auto;background:#fff;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.3)}
        .lv-tour-dialog{width:100%;max-width:880px;max-height:92vh;overflow-y:auto;background:#fff;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.3)}
        .lv-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px;border-bottom:1px solid var(--lv-line);position:sticky;top:0;background:#fff;z-index:1}
        .lv-modal-title{margin:0;font-size:16px;font-weight:800;color:var(--lv-navy)}
        .lv-modal-close{width:30px;height:30px;border-radius:50%;border:none;background:#f0f4f7;color:#2c4958;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
        .lv-modal-body{padding:20px}
        .lv-tour-body{padding:20px}
        .lv-tour-video{width:100%;aspect-ratio:16/9;border-radius:12px;background:#0a2434;display:block}
        .lv-tour-chapters-inline{margin-top:14px}
        .lv-lightbox-dialog{max-width:820px}
        .lv-lightbox-body{padding:20px}
        .lv-lightbox-video{width:100%;aspect-ratio:16/9;border-radius:12px;background:#0a2434;display:block}

        @media (max-width:991px){
          .lv-hero .container{grid-template-columns:1fr}
          .lv-hero-content{text-align:center;margin:0 auto}
          .lv-eyebrow{justify-content:center}
          .lv-hero-copy{margin-left:auto;margin-right:auto}
          .lv-hero-ctas{justify-content:center}
          .lv-trust-strip{justify-content:center}
          .lv-hero-visual{margin-top:32px}
          .lv-features-grid{grid-template-columns:repeat(2,1fr)}
          .lv-proof-grid{grid-template-columns:repeat(2,1fr)}
          .lv-outcomes-stats{grid-template-columns:1fr}
          .lv-cycle-grid{grid-template-columns:repeat(3,1fr)}
        }
        @media (max-width:767px){
          .lv-section-head h2{font-size:25px}
          .lv-features-top{margin-bottom:24px}
          .lv-features-grid{grid-template-columns:1fr}
          .lv-cycle-grid{grid-template-columns:1fr}
          .lv-faq-list{grid-template-columns:1fr}
          .lv-proof-head{margin-bottom:20px}
          .lv-proof-grid{grid-template-columns:1fr}
          .lv-contact-head h2{font-size:25px}
          .lv-form-card{padding:18px}
          .lv-contact-actions{grid-template-columns:1fr}
          .lv-page{padding-bottom:64px} /* room for sticky mobile CTA */
        }
        @media (max-width:620px){
          .lv-hero-h1{font-size:34px}
          .lv-hero-ctas{flex-direction:column;align-items:stretch}
          .lv-cta{width:100%}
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

      <CycleTabs />

      {/* ── WHAT MAKES IT DIFFERENT ──────────────────────────────── */}
      <section className="lv-features" id="different">
       <div className="px-4 lg:px-[50px]">
        <div className="container mx-auto max-w-7xl">
          <div className="lv-features-top">
            <div className="lv-section-head">
              <span className="lv-kicker">Platform</span>
              <h2>What Makes It Different</h2>
              <p>Everything you need to build skills, prove impact, and scale learning.</p>
            </div>
          </div>
          <div className="lv-features-grid">
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} f={f} />
            ))}
          </div>
        </div>
       </div>
      </section>

      <OutcomesSection />

      {/* ── PLANS (approved pricing-card design, not the live price-less table) ── */}
      <div id="plans">
        <LearnovaPricingCards onRequestDemo={(planName) => open({ location: `plan:${planName}`, message: `I'd like a demo of the ${planName} plan.` })} />
      </div>

      {/* ── CONTENT-SERVICES CROSS-LINK ──────────────────────────── */}
      <div className="px-4 lg:px-[50px]" style={{ background: '#fff' }}>
        <div className="container mx-auto max-w-7xl" style={{ padding: '8px 0 0', display: 'flex', justifyContent: 'center' }}>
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

      <FullTourSection />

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

      <StickyMobileCta />
    </div>
  )
}

export default function LearnovaPage() {
  return (
    <ActiveClipProvider>
      <ClipLightboxProvider>
        <DemoModalProvider>
          <FullTourModalProvider>
            <LearnovaPageInner />
          </FullTourModalProvider>
        </DemoModalProvider>
      </ClipLightboxProvider>
    </ActiveClipProvider>
  )
}
