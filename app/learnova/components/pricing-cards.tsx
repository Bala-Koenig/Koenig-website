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
  aiAdvanced: boolean
  aiTutor: boolean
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
    sso: false, aiAdvanced: false, aiTutor: false, before: false, after: false, featured: false,
  },
  {
    name: 'ADVANTAGE', title: 'Know Who Needs What',
    desc: 'Assess skills before training, map learners to role requirements, and automatically group them by level and department.',
    bestFor: 'Teams training people with different skill levels.',
    prices: [78, 52, 22, 13, 10, 8, 6, 5], setup: 2000,
    admin: 'Admin seats: 10', storage: 'Storage included: 100 GB',
    sso: false, aiAdvanced: true, aiTutor: true, before: true, after: false, featured: false,
  },
  {
    name: 'IMPACT', title: 'Prove It Worked',
    desc: 'Validate capability with post-training capstones, SME scoring, and a 60-day ROI report.',
    bestFor: 'Organizations that need evidence of learning impact.',
    prices: [96, 64, 27, 16, 12, 9, 8, 6], setup: 3500,
    admin: 'Admin seats: Unlimited', storage: 'Storage included: 250 GB',
    sso: true, aiAdvanced: true, aiTutor: true, before: true, after: true, featured: true,
  },
]

const CUSTOM_FEATURE_GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'Platform features',
    items: [
      'Content hosting and import — SCORM, xAPI, video, PDF',
      'Course builder, enrolment and attendance tracking',
      'Quizzes and completion certificates',
      'Learner mobile access',
      'Completion and progress reporting',
      'Admin seats',
      'Storage',
      'Dedicated Success Manager',
      'SSO / SAML single sign-on',
    ],
  },
  {
    title: 'AI features',
    items: [
      'AI content creation + translation',
      'AI quizzes',
      'Skills gap analysis',
      'AI learning paths',
      'AI tutor',
    ],
  },
  {
    title: 'Pre-Training Features',
    items: [
      'Pre-training assessment, 15–20 minutes',
      'Role-mapped skill map per learner',
      'Automatic cohort segmentation by level and department',
      'Automated learner and manager email sequences',
      'Department-level gap dashboard and sponsor report',
    ],
  },
  {
    title: 'Post-Training Features',
    items: [
      'Capstone project upload and submission workflow',
      'SME-scored rubric and capability evidence pack',
      '60-day ROI report and executive readout',
    ],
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

function IconLayers() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" />
    </svg>
  )
}

function IconSparkle() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.2 4.2L17 9l-3.8 1.8L12 15l-1.2-4.2L7 9l3.8-1.8L12 3z" />
      <path d="M5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15z" />
    </svg>
  )
}

function IconClipboard() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4h6M9 11l2 2 4-4" />
    </svg>
  )
}

function IconChart() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7" />
    </svg>
  )
}

/* Shared order across all 4 cards: Platform, AI, Pre-Training, Post-Training */
const GROUP_ICONS = [<IconLayers key="platform" />, <IconSparkle key="ai" />, <IconClipboard key="pre" />, <IconChart key="post" />]
const GROUP_DEFAULT_OPEN = [true, true, false, false]

function AccordionGroup({
  title, icon, defaultOpen, children,
}: { title: string; icon: React.ReactNode; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <div className="ln-group">
      <button type="button" className="ln-group__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="ln-group__label">
          <span className="ln-group__icon">{icon}</span>
          <span className="ln-group__title">{title}</span>
        </span>
        <svg className={`ln-group__chev${open ? ' is-open' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className={`ln-group__wrap${open ? ' is-open' : ''}`}>
        <div className="ln-group__inner">{children}</div>
      </div>
    </div>
  )
}

function FeatureItem({ text, on, note }: { text: string; on: boolean; note?: string }) {
  return (
    <li className={`ln-item${on ? '' : ' ln-item--off'}`}>
      {on ? <TickIcon /> : <DashIcon />}
      <span>
        {!on && <span className="ln-sr">Not included: </span>}
        {text}
        {on && note && <span className="ln-item-note"> ({note})</span>}
      </span>
    </li>
  )
}

function FeatureGroup({
  title, icon, defaultOpen, items,
}: { title: string; icon: React.ReactNode; defaultOpen?: boolean; items: { text: string; on: boolean; note?: string }[] }) {
  return (
    <AccordionGroup title={title} icon={icon} defaultOpen={defaultOpen}>
      <ul className="ln-list">
        {items.map((it, i) => <FeatureItem key={i} text={it.text} on={it.on} note={it.note} />)}
      </ul>
    </AccordionGroup>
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

function PricingCard({ plan, index, onRequestDemo }: { plan: Plan; index: number; onRequestDemo?: (planName: string) => void }) {
  const [bandIndex, setBandIndex] = useState(0)
  const id = `ln-dd-${index}`
  const label = `Number of learners for ${plan.name.charAt(0)}${plan.name.slice(1).toLowerCase()}`
  const planTitleCase = plan.name.charAt(0) + plan.name.slice(1).toLowerCase()

  return (
    <article className={`ln-card${plan.featured ? ' ln-card--featured' : ''}`}>
      <div className="ln-card-top">
        <div className="ln-head">
          <span className="ln-head__left" />
          <span className="ln-head__name">{plan.name}</span>
          <span className="ln-head__billing">Billed yearly</span>
        </div>

        <div className="ln-body">
          <div>
            <div className="ln-top-badge-slot">
              {plan.featured && <span className="ln-badge">Everything included</span>}
            </div>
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

          <a
            className="ln-cta"
            href={BUY_URL}
            onClick={(e) => { if (onRequestDemo) { e.preventDefault(); onRequestDemo(planTitleCase) } }}
          >
            See this plan in a demo
          </a>
          <p className="ln-bestfor"><strong>Best For:</strong> {plan.bestFor}</p>
        </div>
      </div>

      <div className="ln-features">
        <FeatureGroup title="Platform features" icon={GROUP_ICONS[0]} defaultOpen={GROUP_DEFAULT_OPEN[0]} items={[
          { text: 'Content hosting and import — SCORM, xAPI, video, PDF', on: true },
          { text: 'Course builder, enrolment and attendance tracking', on: true },
          { text: 'Quizzes and completion certificates', on: true },
          { text: 'Learner mobile access', on: true },
          { text: 'Completion and progress reporting', on: true },
          { text: plan.admin, on: true },
          { text: plan.storage, on: true },
          { text: 'Dedicated Success Manager', on: true },
          { text: 'SSO / SAML single sign-on', on: plan.sso },
        ]} />
        <FeatureGroup title="AI features" icon={GROUP_ICONS[1]} defaultOpen={GROUP_DEFAULT_OPEN[1]} items={[
          { text: 'AI content creation + translation', on: true, note: 'usage billed separately' },
          { text: 'AI quizzes', on: true },
          { text: 'Skills gap analysis', on: plan.aiAdvanced },
          { text: 'AI learning paths', on: plan.aiAdvanced },
          { text: 'AI tutor', on: plan.aiTutor, note: plan.aiTutor ? 'usage billed separately' : undefined },
        ]} />
        <FeatureGroup title="Pre-Training Features" icon={GROUP_ICONS[2]} defaultOpen={GROUP_DEFAULT_OPEN[2]} items={[
          { text: 'Pre-training assessment, 15–20 minutes', on: plan.before },
          { text: 'Role-mapped skill map per learner', on: plan.before },
          { text: 'Automatic cohort segmentation by level and department', on: plan.before },
          { text: 'Automated learner and manager email sequences', on: plan.before },
          { text: 'Department-level gap dashboard and sponsor report', on: plan.before },
        ]} />
        <FeatureGroup title="Post-Training Features" icon={GROUP_ICONS[3]} defaultOpen={GROUP_DEFAULT_OPEN[3]} items={[
          { text: 'Capstone project upload and submission workflow', on: plan.after },
          { text: 'SME-scored rubric and capability evidence pack', on: plan.after },
          { text: '60-day ROI report and executive readout', on: plan.after },
        ]} />
      </div>
    </article>
  )
}

function CustomCheckItem({ id, text, checked, onToggle }: { id: string; text: string; checked: boolean; onToggle: () => void }) {
  return (
    <li className="ln-item">
      <label className="ln-check" htmlFor={id}>
        <input id={id} type="checkbox" checked={checked} onChange={onToggle} />
        <span className="ln-check__box" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span>{text}</span>
      </label>
    </li>
  )
}

function CustomPricingCard() {
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const toggle = (key: string) => setSelected((s) => ({ ...s, [key]: !s[key] }))
  const selectedCount = Object.values(selected).filter(Boolean).length

  return (
    <article className="ln-card ln-card--custom">
      <div className="ln-card-top">
        <div className="ln-head">
          <span className="ln-head__left" />
          <span className="ln-head__name">CUSTOM</span>
          <span className="ln-head__billing" style={{ fontSize: '9.5px', padding: '4px 6px' }}>Custom pricing</span>
        </div>

        <div className="ln-body">
          <div>
            <div className="ln-top-badge-slot">
              <span className="ln-badge">Build your own</span>
            </div>
            <h2 className="ln-title">Build Your Own Plan</h2>
            <p className="ln-desc">Select exactly the features your organization needs — we&apos;ll price it for you.</p>
          </div>

          <div className="ln-custom-count" aria-live="polite">
            {selectedCount} feature{selectedCount === 1 ? '' : 's'} selected
          </div>

          <a className="ln-cta" href={BUY_URL}>Contact Sales for Price</a>
          <p className="ln-bestfor"><strong>Best For:</strong> Organizations with unique requirements that don&apos;t fit a fixed plan.</p>
        </div>
      </div>

      <div className="ln-features">
        {CUSTOM_FEATURE_GROUPS.map((g, gi) => (
          <AccordionGroup key={g.title} title={g.title} icon={GROUP_ICONS[gi]} defaultOpen={GROUP_DEFAULT_OPEN[gi]}>
            <ul className="ln-list">
              {g.items.map((text, ii) => {
                const key = `${gi}-${ii}`
                return (
                  <CustomCheckItem
                    key={key} id={`ln-chk-${key}`} text={text}
                    checked={!!selected[key]} onToggle={() => toggle(key)}
                  />
                )
              })}
            </ul>
          </AccordionGroup>
        ))}
      </div>
    </article>
  )
}

export default function LearnovaPricingCards({ onRequestDemo }: { onRequestDemo?: (planName: string) => void } = {}) {
  return (
    <section className="lv-section ln-pricing" aria-label="LearNova pricing plans">
      <style>{`
        .ln-pricing{color:#13293D;background:#0A2440;padding:64px 16px 88px}
        .ln-pricing *{box-sizing:border-box}
        @media (min-width:1024px){.ln-pricing{padding-left:50px;padding-right:50px}}
        .ln-heading{max-width:1280px;margin:0 auto 32px;text-align:center}
        .ln-grid-shell{max-width:1280px;margin:0 auto;border:1px solid #DCE6EE;border-radius:28px;box-shadow:0 10px 30px rgba(15,53,80,.08);background:#DCE6EE}
        .ln-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;align-items:stretch}

        .ln-card{background:#FFFFFF;display:flex;flex-direction:column}
        .ln-card-top{background:#FFFFFF}
        .ln-card--featured .ln-card-top{box-shadow:inset 0 3px 0 #0A5A84}
        .ln-card--featured .ln-features{background:rgba(10,90,132,.04)}

        /* Only the shell's 4 true outer corners are rounded; middle cards stay square */
        .ln-card:first-child .ln-card-top{border-top-left-radius:28px}
        .ln-card:first-child .ln-features{border-bottom-left-radius:28px}
        .ln-card:last-child .ln-card-top{border-top-right-radius:28px}
        .ln-card:last-child .ln-features{border-bottom-right-radius:28px}

        .ln-head{color:#0B72A9;border-bottom:1px solid #E3EBF1;padding:12px 14px;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px}
        .ln-head__left{justify-self:start;display:flex;min-width:0;overflow:hidden}
        .ln-top-badge-slot{min-height:26px;margin-top:-22px;margin-bottom:6px;text-align:center}

        @media (max-width:1099px){
          .ln-grid-shell{max-width:900px}
          .ln-grid{grid-template-columns:repeat(2,1fr)}
          /* 2x2: corners at 1(top-left),2(top-right),3(bottom-left),4(bottom-right) */
          .ln-card:first-child .ln-features{border-bottom-left-radius:0}
          .ln-card:last-child .ln-card-top{border-top-right-radius:0}
          .ln-card:nth-child(2) .ln-card-top{border-top-right-radius:28px}
          .ln-card:nth-child(3) .ln-features{border-bottom-left-radius:28px}
        }
        @media (max-width:1023px){
          .ln-grid-shell{max-width:480px}
          .ln-grid{grid-template-columns:1fr}
          /* 1 column stacked: 1st card owns both top corners, last card owns both bottom corners */
          .ln-card:first-child .ln-card-top{border-top-right-radius:28px}
          .ln-card:first-child .ln-features{border-bottom-left-radius:0}
          .ln-card:nth-child(2) .ln-card-top{border-top-right-radius:0}
          .ln-card:nth-child(3) .ln-features{border-bottom-left-radius:0}
          .ln-card:last-child .ln-card-top{border-top-right-radius:0}
          .ln-card:last-child .ln-features{border-bottom-left-radius:28px}
        }
        @media (max-width:767px){
          .ln-pricing{padding:32px 16px 48px}
          .ln-heading{margin-bottom:20px}
        }
        .ln-badge{display:inline-block;max-width:100%;font-size:11px;font-weight:700;background:#D3EAFB;color:#075A8A;padding:4px 8px;border-radius:999px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}
        .ln-head__name{font-size:13px;font-weight:800;letter-spacing:.08em;text-align:center}
        .ln-head__billing{justify-self:end;min-width:0;max-width:100%;font-size:11px;font-weight:700;color:#0A5A84;background:#E3F3FC;padding:4px 8px;border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

        .ln-body{padding:28px 28px 0;display:flex;flex-direction:column;gap:16px}
        .ln-title{margin:0;font-size:18px;font-weight:800;letter-spacing:-.01em;line-height:1.2;color:#0F3550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ln-desc{margin:8px 0 0;font-size:13px;line-height:1.5;color:#44596B;min-height:58px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}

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
        .ln-bestfor{margin:0;text-align:center;font-size:14px;line-height:1.5;color:#44596B;min-height:63px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
        .ln-bestfor strong{font-weight:700;color:#13293D}

        .ln-features{border-top:1px solid #E3EBF1;padding:24px 28px 30px;display:flex;flex-direction:column;gap:24px;background:#FFFFFF;flex:1}
        .ln-group{display:flex;flex-direction:column}
        .ln-group__toggle{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;background:none;border:0;border-bottom:1px solid #E3EBF1;padding:0 0 10px;margin:0;cursor:pointer;text-align:left;font:inherit;color:inherit}
        .ln-group__label{display:flex;align-items:center;gap:8px;min-width:0}
        .ln-group__icon{flex:none;display:flex;color:#0B72A9}
        .ln-group__title{margin:0;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#0B72A9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .ln-group__chev{flex:none;color:#7C93A0;transition:transform .2s ease}
        .ln-group__chev.is-open{transform:rotate(180deg)}
        .ln-group__wrap{display:grid;grid-template-rows:0fr;transition:grid-template-rows .25s ease}
        .ln-group__wrap.is-open{grid-template-rows:1fr}
        .ln-group__inner{overflow:hidden}
        .ln-group__wrap.is-open .ln-group__inner{padding-top:10px}
        .ln-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px}
        .ln-item{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;color:#13293D}
        .ln-item svg{flex:none;margin-top:1px}
        .ln-item--off{color:#6A7D8D}
        .ln-item-note{color:#8094A0;font-weight:500}
        .ln-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

        .ln-custom-count{min-height:140px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;font-weight:700;color:#0B72A9;background:#EAF6FC;border-radius:8px;padding:8px 10px}
        .ln-check{display:flex;align-items:flex-start;gap:10px;width:100%;cursor:pointer;font-size:14px;line-height:1.45;color:#13293D}
        .ln-check input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
        .ln-check__box{flex:none;width:18px;height:18px;margin-top:1px;border-radius:5px;border:1.5px solid #C9D8E4;background:#FFFFFF;display:flex;align-items:center;justify-content:center;transition:background .15s ease,border-color .15s ease}
        .ln-check__box svg{opacity:0;transition:opacity .1s ease}
        .ln-check input:checked + .ln-check__box{background:#0B96D4;border-color:#0B96D4}
        .ln-check input:checked + .ln-check__box svg{opacity:1}
        .ln-check input:focus-visible + .ln-check__box{outline:3px solid #9FD3F0;outline-offset:1px}
      `}</style>

      <div className="ln-heading">
        <h2 className="font-bold text-[20px] sm:text-[32px]" style={{ color: '#fff' }}>
          Plans Built to <span style={{ background: 'linear-gradient(135deg,#38bdf8,#75c9eb)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Scale With You</span>
        </h2>
        <p className="mt-2 text-[13px] sm:text-[14px]" style={{ color: '#aac2d1' }}>
          Not sure which plan fits? Book a 30-minute walkthrough.
        </p>
      </div>

      <div className="ln-grid-shell">
        <div className="ln-grid">
          {PLANS.map((p, k) => <PricingCard key={p.name} plan={p} index={k} onRequestDemo={onRequestDemo} />)}
          <CustomPricingCard />
        </div>
      </div>
    </section>
  )
}
