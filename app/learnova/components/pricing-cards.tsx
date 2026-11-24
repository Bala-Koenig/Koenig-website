'use client'
import { useEffect, useRef, useState } from 'react'

/* ── LearNova pricing cards ──────────────────────────────────────
   Source of truth: learnova-pricing-cards.html (approved design).
   Content (bands, plan copy, prices, feature flags) is kept as data
   below so prices stay easy to edit without touching markup/CSS. ── */

const BUY_URL = '#request'

const BANDS = [
  'Under 50 learners', '50–199 learners', '200–499 learners', '500–999 learners',
  '1,000–2,499 learners', '2,500–9,999 learners', '10,000–49,999 learners', '50,000+ learners',
]

interface Plan {
  name: string
  title: string
  desc: string
  bestFor: string
  prices: number[]
  setup: number
  admin: string
  storage: string
  sso: boolean
  before: boolean
  after: boolean
  featured: boolean
}

const PLANS: Plan[] = [
  {
    name: 'ESSENTIALS', title: 'Run The Training',
    desc: 'Host content, enrol learners, track attendance and completion, and issue certificates.',
    bestFor: 'Teams that already know who needs training.',
    prices: [60, 40, 17, 10, 7, 6, 5, 4], setup: 1200,
    admin: 'Admin seats: 3', storage: 'Storage included: 50 GB',
    sso: false, before: false, after: false, featured: false,
  },
  {
    name: 'ADVANTAGE', title: 'Know Who Needs What',
    desc: 'Assess skills before training, map learners to role requirements, and automatically group them by level and department.',
    bestFor: 'Teams training people with different skill levels.',
    prices: [78, 52, 22, 13, 10, 8, 6, 5], setup: 2000,
    admin: 'Admin seats: 10', storage: 'Storage included: 50 GB',
    sso: false, before: true, after: false, featured: false,
  },
  {
    name: 'IMPACT', title: 'Prove It Worked',
    desc: 'Validate capability with post-training capstones, SME scoring, and a 60-day ROI report.',
    bestFor: 'Organizations that need evidence of learning impact.',
    prices: [96, 64, 27, 16, 12, 9, 8, 6], setup: 3500,
    admin: 'Admin seats: Unlimited', storage: 'Storage included: 250 GB',
    sso: true, before: true, after: true, featured: true,
  },
]

function fmt(n: number) {
  return n.toLocaleString('en-US')
}

function TickIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E9E4A" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function DashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8FA2B2" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
      <path d="M7 12h10" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg className="ln-dd__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2B4257" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

function FeatureItem({ text, on }: { text: string; on: boolean }) {
  return (
    <li className={`ln-item${on ? '' : ' ln-item--off'}`}>
      {on ? <TickIcon /> : <DashIcon />}
      <span>{!on && <span className="ln-sr">Not included: </span>}{text}</span>
    </li>
  )
}

function FeatureGroup({ title, items }: { title: string; items: { text: string; on: boolean }[] }) {
  return (
    <div className="ln-group">
      <h3 className="ln-group__title">{title}</h3>
      <ul className="ln-list">
        {items.map((it, i) => <FeatureItem key={i} text={it.text} on={it.on} />)}
      </ul>
    </div>
  )
}

function LearnerBandDropdown({
  id, label, bandIndex, setBandIndex,
}: { id: string; label: string; bandIndex: number; setBandIndex: (i: number) => void }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const optRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  function openList() {
    setOpen(true)
    requestAnimationFrame(() => optRefs.current[bandIndex]?.focus())
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) return
    const i = optRefs.current.findIndex((el) => el === document.activeElement)
    if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); optRefs.current[Math.min(i + 1, BANDS.length - 1)]?.focus() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); optRefs.current[Math.max(i - 1, 0)]?.focus() }
  }

  function onBlur(e: React.FocusEvent) {
    if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false)
  }

  return (
    <div className={`ln-dd${open ? ' is-open' : ''}`} ref={rootRef} onKeyDown={onKeyDown} onBlur={onBlur}>
      <button
        type="button" ref={btnRef} className="ln-dd__btn"
        aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={label}
        onClick={() => (open ? setOpen(false) : openList())}
      >
        {BANDS[bandIndex]}
      </button>
      <ul className="ln-dd__list" role="listbox" id={id} aria-label={label}>
        {BANDS.map((b, j) => (
          <li role="none" key={b}>
            <button
              type="button" role="option" ref={(el) => { optRefs.current[j] = el }}
              className="ln-dd__opt" aria-selected={j === bandIndex}
              onClick={() => { setBandIndex(j); setOpen(false); btnRef.current?.focus() }}
            >
              {b}
            </button>
          </li>
        ))}
      </ul>
      <ChevronIcon />
    </div>
  )
}

function PricingCard({ plan, index }: { plan: Plan; index: number }) {
  const [bandIndex, setBandIndex] = useState(0)
  const id = `ln-dd-${index}`
  const label = `Number of learners for ${plan.name.charAt(0)}${plan.name.slice(1).toLowerCase()}`

  return (
    <article className={`ln-card${plan.featured ? ' ln-card--featured' : ''}`}>
      <div className="ln-head">
        <span className="ln-head__left">
          {plan.featured && <span className="ln-badge">Everything included</span>}
        </span>
        <span className="ln-head__name">{plan.name}</span>
        <span className="ln-head__billing">Billed yearly</span>
      </div>

      <div className="ln-body">
        <div>
          <h2 className="ln-title">{plan.title}</h2>
          <p className="ln-desc">{plan.desc}</p>
        </div>

        <LearnerBandDropdown id={id} label={label} bandIndex={bandIndex} setBandIndex={setBandIndex} />

        <div className="ln-price">
          <div className="ln-price__row">
            <span className="ln-price__cur">$</span>
            <span className="ln-price__amt">{fmt(plan.prices[bandIndex])}</span>
            <span className="ln-price__unit">/learner/year</span>
          </div>
          <span className="ln-price__setup">One-time setup fee <strong>${fmt(plan.setup)}</strong></span>
        </div>

        <a className="ln-cta" href={BUY_URL}>Buy Now</a>
        <p className="ln-bestfor"><strong>Best For:</strong> {plan.bestFor}</p>
      </div>

      <div className="ln-features">
        <FeatureGroup title="The platform" items={[
          { text: 'Content hosting and import — SCORM, xAPI, video, PDF', on: true },
          { text: 'Course builder, enrolment and attendance tracking', on: true },
          { text: 'Quizzes and completion certificates', on: true },
          { text: 'Learner mobile access', on: true },
          { text: 'Completion and progress reporting', on: true },
          { text: plan.admin, on: true },
          { text: plan.storage, on: true },
          { text: 'SSO / SAML single sign-on', on: plan.sso },
        ]} />
        <FeatureGroup title="Before the training" items={[
          { text: 'Pre-training assessment, 15–20 minutes', on: plan.before },
          { text: 'Role-mapped skill map per learner', on: plan.before },
          { text: 'Automatic cohort segmentation by level and department', on: plan.before },
          { text: 'Automated learner and manager email sequences', on: plan.before },
          { text: 'Department-level gap dashboard and sponsor report', on: plan.before },
        ]} />
        <FeatureGroup title="After the training" items={[
          { text: 'Capstone project upload and submission workflow', on: plan.after },
          { text: 'SME-scored rubric and capability evidence pack', on: plan.after },
          { text: '60-day ROI report and executive readout', on: plan.after },
        ]} />
      </div>
    </article>
  )
}

export default function LearnovaPricingCards() {
  return (
    <section className="lv-section ln-pricing" aria-label="LearNova pricing plans">
      <style>{`
        .ln-pricing{color:#13293D;background:#F4F8FB;padding:64px 24px 88px}
        .ln-pricing *{box-sizing:border-box}
        .ln-heading{max-width:1200px;margin:0 auto 32px;text-align:center}
        .ln-grid{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:start}

        .ln-card{background:#FFFFFF;border-radius:18px;border:1px solid #DCE6EE;box-shadow:0 10px 30px rgba(15,53,80,.08);overflow:hidden;display:flex;flex-direction:column}
        .ln-card--featured{border:2px solid #0A5A84}

        .ln-head{color:#0B72A9;border-bottom:1px solid #E3EBF1;padding:14px 16px;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}
        .ln-head__left{justify-self:start;display:flex}

        @media (max-width:1023px){
          .ln-grid{grid-template-columns:1fr;max-width:480px}
        }
        @media (max-width:767px){
          .ln-pricing{padding:32px 16px 48px}
          .ln-heading{margin-bottom:20px}
        }
        @media (max-width:380px){
          .ln-head{grid-template-columns:1fr;justify-items:center;gap:6px;text-align:center;padding:16px}
          .ln-head__left{justify-self:center}
        }
        .ln-badge{font-size:11px;font-weight:700;background:#E2F1FA;color:#0A5A84;padding:4px 8px;border-radius:999px;white-space:nowrap}
        .ln-head__name{font-size:14px;font-weight:800;letter-spacing:.12em;text-align:center}
        .ln-head__billing{justify-self:end;font-size:12px;font-weight:700;color:#0A5A84;background:#E3F3FC;padding:6px 10px;border-radius:6px;white-space:nowrap}

        .ln-body{padding:28px;display:flex;flex-direction:column;gap:16px}
        .ln-title{margin:0;font-size:26px;font-weight:800;letter-spacing:-.01em;color:#0F3550}
        .ln-desc{margin:8px 0 0;font-size:15px;line-height:1.6;color:#44596B;min-height:72px}

        .ln-dd{position:relative}
        .ln-dd__btn{width:100%;min-height:50px;display:flex;align-items:center;border:1.5px solid #C9D8E4;border-radius:10px;padding:10px 44px 10px 16px;background:#FFFFFF;font-family:inherit;font-size:15px;font-weight:600;color:#13293D;cursor:pointer;text-align:left;line-height:1.3}
        .ln-dd__btn:hover{border-color:#0B72A9}
        .ln-dd__btn:focus-visible{outline:3px solid #9FD3F0;outline-offset:1px;border-color:#0B72A9}
        .ln-dd__chev{position:absolute;right:16px;top:50%;transform:translateY(-50%);pointer-events:none;transition:transform .15s}
        .ln-dd.is-open .ln-dd__chev{transform:translateY(-50%) rotate(180deg)}
        .ln-dd__list{position:absolute;top:calc(100% + 6px);left:0;right:0;z-index:10;margin:0;padding:6px;list-style:none;background:#FFFFFF;border:1px solid #C9D8E4;border-radius:10px;box-shadow:0 12px 28px rgba(15,53,80,.16);display:none;flex-direction:column;gap:2px}
        .ln-dd.is-open .ln-dd__list{display:flex}
        .ln-dd__opt{width:100%;min-height:40px;padding:0 12px;border:0;border-radius:7px;background:#FFFFFF;color:#13293D;font-family:inherit;font-size:15px;font-weight:500;text-align:left;cursor:pointer}
        .ln-dd__opt:hover,.ln-dd__opt:focus-visible{background:#F0F8FD;outline:none}
        .ln-dd__opt[aria-selected="true"]{background:#E3F3FC;color:#0A5A84;font-weight:700}

        .ln-price{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px}
        .ln-price__row{display:flex;align-items:baseline;justify-content:center;gap:6px}
        .ln-price__cur{font-size:26px;font-weight:600;color:#0B72A9}
        .ln-price__amt{font-size:48px;font-weight:800;letter-spacing:-.03em;color:#0F3550;line-height:1}
        .ln-price__unit{font-size:14px;font-weight:600;color:#44596B}
        .ln-price__setup{font-size:15px;font-weight:500;color:#44596B}
        .ln-price__setup strong{font-weight:800;color:#0B72A9}

        .ln-cta{margin-top:4px;display:flex;align-items:center;justify-content:center;height:54px;border-radius:10px;background:#0B96D4;color:#FFFFFF;font-size:19px;font-weight:700;text-decoration:none}
        .ln-cta:hover{background:#0880BE;color:#FFFFFF}
        .ln-cta:focus-visible{outline:3px solid #9FD3F0;outline-offset:2px}
        .ln-bestfor{margin:0;text-align:center;font-size:14px;line-height:1.5;color:#44596B}
        .ln-bestfor strong{font-weight:700;color:#13293D}

        .ln-features{border-top:1px solid #E3EBF1;padding:24px 28px 30px;display:flex;flex-direction:column;gap:22px}
        .ln-group{display:flex;flex-direction:column;gap:10px}
        .ln-group__title{margin:0;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#0B72A9}
        .ln-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px}
        .ln-item{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;color:#13293D}
        .ln-item svg{flex:none;margin-top:1px}
        .ln-item--off{color:#6A7D8D}
        .ln-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
      `}</style>

      <div className="ln-heading">
        <h2 className="font-bold text-[20px] sm:text-[32px]" style={{ color: '#0d1b2a' }}>
          Plans Built to <span style={{ background: 'linear-gradient(135deg,#0694D1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Scale With You</span>
        </h2>
      </div>

      <div className="ln-grid">
        {PLANS.map((p, k) => <PricingCard key={p.name} plan={p} index={k} />)}
      </div>
    </section>
  )
}
