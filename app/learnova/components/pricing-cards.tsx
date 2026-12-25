'use client'
import { Fragment, useEffect, useRef, useState } from 'react'

/* ── LearNova pricing cards ──────────────────────────────────────
   Rebuilt to match Learnova_Plans_Prototype.html: one shared "how many
   learners" selector drives every card's price, cards show only what
   they ADD over the previous plan, and a "Compare all features" table
   (grouped, collapsible, with a Custom-plan checkbox column) expands
   below. Price/setup-fee data below is unchanged from the live page —
   only the layout changed. Currency: this codebase has no geo-based
   INR/USD switch anywhere (checked sitewide), so prices stay in the
   existing single USD display used before this redesign. ── */

const BUY_URL = '#request'

const BANDS = [
  'Under 50 learners', '50–199 learners', '200–499 learners', '500–999 learners',
  '1,000–2,499 learners', '2,500–9,999 learners', '10,000–49,999 learners', '50,000+ learners',
]

interface Plan {
  id: string
  name: string
  title: string
  desc: string
  bestFor: string
  prices: number[]
  setup: number
  cover: [boolean, boolean, boolean]
  featured: boolean
  ribbon?: string
}

const PLANS: Plan[] = [
  {
    id: 'ess', name: 'ESSENTIALS', title: 'Run The Training',
    desc: 'Host content, enrol learners, track attendance and completion, and issue certificates.',
    bestFor: 'Teams that already know who needs training.',
    prices: [60, 40, 17, 10, 7, 6, 5, 4], setup: 1200,
    cover: [true, false, false], featured: false,
  },
  {
    id: 'adv', name: 'ADVANTAGE', title: 'Know Who Needs What',
    desc: 'Assess skills before training, map learners to role requirements, and automatically group them by level and department.',
    bestFor: 'Teams training people with different skill levels.',
    prices: [78, 52, 22, 13, 10, 8, 6, 5], setup: 2000,
    cover: [true, true, false], featured: false,
  },
  {
    id: 'imp', name: 'IMPACT', title: 'Prove It Worked',
    desc: 'Validate capability with post-training capstones, SME scoring, and a 60-day ROI report.',
    bestFor: 'Organizations that need evidence of learning impact.',
    prices: [96, 64, 27, 16, 12, 9, 8, 6], setup: 3500,
    cover: [true, true, true], featured: true, ribbon: 'Everything included',
  },
]

/* p = [Essentials, Advantage, Impact] inclusion. cap rows (admin seats,
   storage) carry a per-plan value instead and are shown as pills, not
   ticked rows, on the cards — still appear in the comparison table. */
interface Feature { t: string; p?: [boolean, boolean, boolean]; usage?: boolean; val?: [string, string, string]; cap?: boolean }
interface Cat { id: string; label: string; color: string; features: Feature[] }

const CATS: Cat[] = [
  {
    id: 'platform', label: 'Platform', color: '#0694D1',
    features: [
      { t: 'Content hosting and import — SCORM, xAPI, video, PDF', p: [true, true, true] },
      { t: 'Course builder, enrolment and attendance tracking', p: [true, true, true] },
      { t: 'Quizzes and completion certificates', p: [true, true, true] },
      { t: 'Learner mobile access', p: [true, true, true] },
      { t: 'Completion and progress reporting', p: [true, true, true] },
      { t: 'Admin seats', val: ['3', '10', 'Unlimited'], cap: true },
      { t: 'Storage included', val: ['50 GB', '100 GB', '250 GB'], cap: true },
      { t: 'Dedicated Success Manager', p: [true, true, true] },
      { t: 'SSO / SAML single sign-on', p: [false, false, true] },
    ],
  },
  {
    id: 'ai', label: 'AI', color: '#2f6fe0',
    features: [
      { t: 'AI content creation + translation', p: [true, true, true], usage: true },
      { t: 'AI quizzes', p: [true, true, true], usage: true },
      { t: 'Skills gap analysis', p: [false, true, true] },
      { t: 'AI learning paths', p: [false, true, true] },
      { t: 'AI tutor', p: [false, true, true], usage: true },
    ],
  },
  {
    id: 'pre', label: 'Pre-Training', color: '#14a38b',
    features: [
      { t: 'Pre-training assessment, 15–20 minutes', p: [false, true, true] },
      { t: 'Role-mapped skill map per learner', p: [false, true, true] },
      { t: 'Automatic cohort segmentation by level and department', p: [false, true, true] },
      { t: 'Automated learner and manager email sequences', p: [false, true, true] },
      { t: 'Department-level gap dashboard and sponsor report', p: [false, true, true] },
    ],
  },
  {
    id: 'post', label: 'Post-Training', color: '#7a4fe0',
    features: [
      { t: 'Capstone project upload and submission workflow', p: [false, false, true] },
      { t: 'SME-scored rubric and capability evidence pack', p: [false, false, true] },
      { t: '60-day ROI report and executive readout', p: [false, false, true] },
    ],
  },
]

const CARD_MAX = 4

function fmt(n: number) { return n.toLocaleString('en-US') }

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

function useAnimatedNumber(target: number, reduced: boolean) {
  const [display, setDisplay] = useState(target)
  const fromRef = useRef(target)
  const firstRef = useRef(true)
  useEffect(() => {
    if (firstRef.current) { firstRef.current = false; fromRef.current = target; setDisplay(target); return }
    if (reduced) { fromRef.current = target; setDisplay(target); return }
    const from = fromRef.current
    if (from === target) return
    const start = performance.now()
    const duration = 380
    let raf: number
    function step(t: number) {
      const k = Math.min(1, (t - start) / duration)
      const e = 1 - Math.pow(1 - k, 3)
      setDisplay(Math.round(from + (target - from) * e))
      if (k < 1) raf = requestAnimationFrame(step)
      else fromRef.current = target
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, reduced])
  return display
}

function TickIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E9E4A" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1E9E4A" fillOpacity=".12" stroke="none" />
      <path d="M7.5 12.5l3 3 6-6.5" />
    </svg>
  )
}
function DashIcon() {
  return <span className="ln2-dash" aria-label="Not included" />
}
function CheckLi() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1E9E4A" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}
function ChevronIcon({ open }: { open?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transition: 'transform .25s ease', transform: open === false ? 'rotate(-90deg)' : 'none' }}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

/* ── capacity pills (admin seats / storage) shown on every paid card ── */
function CapacityPills({ pi }: { pi: number }) {
  const capFeatures = CATS[0].features.filter(f => f.cap)
  return (
    <div className="ln2-cap">
      {capFeatures.map((f) => (
        <span key={f.t}>{f.val![pi]} {f.t.toLowerCase().replace(' included', '')}</span>
      ))}
    </div>
  )
}

function deltaFor(pi: number) {
  return CATS.map((c) => ({
    cat: c,
    items: c.features
      .map((f, fi) => ({ f, fi }))
      .filter(({ f }) => !f.cap && f.p && f.p[pi] && (pi === 0 || !f.p[pi - 1])),
  })).filter((g) => g.items.length > 0)
}

function FeatureBadge({ f }: { f: Feature }) {
  if (!f.usage) return null
  return <span className="ln2-usage">usage billed separately</span>
}

function CoverBar({ cover }: { cover: [boolean, boolean, boolean] }) {
  const labels = ['Run', 'Know', 'Prove']
  return (
    <>
      <div className="ln2-cover" aria-hidden="true">
        {cover.map((on, i) => <i key={i} className={on ? 'on' : ''} data-i={i} />)}
      </div>
      <div className="ln2-cover-l">
        {labels.map((l, i) => <span key={l} className={cover[i] ? 'on' : ''}>{l}</span>)}
      </div>
    </>
  )
}

function PlanCard({
  plan, pi, band, reduced, onRequestDemo, onOpenGroup,
}: {
  plan: Plan; pi: number; band: number; reduced: boolean
  onRequestDemo?: (planName: string) => void
  onOpenGroup: (catId: string) => void
}) {
  const price = useAnimatedNumber(plan.prices[band], reduced)
  const showSave = band > 0
  const savePct = showSave ? Math.round((1 - plan.prices[band] / plan.prices[0]) * 100) : 0
  const planTitleCase = plan.name.charAt(0) + plan.name.slice(1).toLowerCase()
  const incHeading = pi === 0 ? 'What you get' : `Everything in ${PLANS[pi - 1].name.charAt(0)}${PLANS[pi - 1].name.slice(1).toLowerCase()}, plus:`
  const groups = deltaFor(pi)

  return (
    <article className={`ln2-card${plan.featured ? ' ln2-card--featured' : ''}`}>
      {plan.ribbon && <div className="ln2-ribbon">{plan.ribbon}</div>}
      <div className="ln2-ctop">
        <span className="ln2-pname">{plan.name}</span>
        <span className="ln2-billed">Billed yearly</span>
      </div>
      <h3 className="ln2-title">{plan.title}</h3>
      <p className="ln2-sub">{plan.desc}</p>

      <CoverBar cover={plan.cover} />

      <div className="ln2-price">
        <span className="ln2-cur">$</span>
        <span className="ln2-amt">{fmt(price)}</span>
        <span className="ln2-per">/learner/year</span>
      </div>
      <span className={`ln2-save${showSave ? ' show' : ''}`}>{showSave ? `${savePct}% lower per learner than the smallest band` : ''}</span>
      <div className="ln2-setup">One-time setup fee <b>${fmt(plan.setup)}</b></div>
      <div className="ln2-gst">Prices exclude GST</div>

      <a
        className="ln2-cta"
        href={BUY_URL}
        onClick={(e) => { if (onRequestDemo) { e.preventDefault(); onRequestDemo(planTitleCase) } }}
      >
        Book a Free Demo
      </a>
      <div className="ln2-best"><b>Best for:</b> {plan.bestFor}</div>

      <div className="ln2-inc-h">{incHeading}</div>
      <CapacityPills pi={pi} />
      {groups.map((g) => {
        const shown = g.items.slice(0, CARD_MAX)
        const rest = g.items.length - shown.length
        return (
          <div className="ln2-grp" key={g.cat.id}>
            <div className="ln2-grp-t"><i style={{ background: g.cat.color }} />{g.cat.label}</div>
            {shown.map(({ f }) => (
              <div className="ln2-li" key={f.t}><CheckLi /><span>{f.t}<FeatureBadge f={f} /></span></div>
            ))}
            {rest > 0 && (
              <button type="button" className="ln2-more" onClick={() => onOpenGroup(g.cat.id)}>+ {rest} more</button>
            )}
          </div>
        )
      })}
    </article>
  )
}

function CustomCard({ selectedCount, onOpenGroup }: { selectedCount: number; onOpenGroup: (catId: string) => void }) {
  return (
    <article className="ln2-card">
      <div className="ln2-ctop">
        <span className="ln2-pname">CUSTOM</span>
        <span className="ln2-billed ln2-billed--custom">Build your own</span>
      </div>
      <h3 className="ln2-title">Build Your Own Plan</h3>
      <p className="ln2-sub">Select exactly the features your organization needs — we&apos;ll price it for you.</p>

      <CoverBar cover={[true, true, true]} />

      <div className="ln2-price ln2-price--custom"><span className="ln2-amt-custom">Custom pricing</span></div>
      <div className="ln2-counter"><b>{selectedCount}</b><span>feature{selectedCount === 1 ? '' : 's'} selected<br /><small>Tick them in the comparison table</small></span></div>

      <a className="ln2-cta ln2-cta--ghost" href={BUY_URL}>Contact Sales for Price</a>
      <div className="ln2-best"><b>Best for:</b> Organizations with unique requirements that don&apos;t fit a fixed plan.</div>
      <p className="ln2-custom-pick">Pick from every Platform, AI, Pre-Training and Post-Training feature, or ask us for something that isn&apos;t listed.</p>
      <button type="button" className="ln2-more" style={{ paddingLeft: 0, marginTop: 10 }} onClick={() => onOpenGroup('platform')}>
        Open the comparison table →
      </button>
    </article>
  )
}

function CompareTable({
  band, open, collapsed, onToggleGroup, customSel, onToggleFeature, mobileShow, setMobileShow, groupRefs,
}: {
  band: number
  open: boolean
  collapsed: Record<string, boolean>
  onToggleGroup: (id: string, force?: boolean) => void
  customSel: Set<string>
  onToggleFeature: (key: string) => void
  mobileShow: number
  setMobileShow: (n: number) => void
  groupRefs: React.MutableRefObject<Map<string, HTMLTableRowElement>>
}) {
  if (!open) return null
  const tabLabels = [...PLANS.map(p => p.name.charAt(0) + p.name.slice(1).toLowerCase()), 'Custom']

  return (
    <div className="ln2-cmp">
      <div className="ln2-cmp-tabs">
        {tabLabels.map((lbl, i) => (
          <button key={lbl} type="button" className={mobileShow === i ? 'on' : ''} onClick={() => setMobileShow(i)}>{lbl}</button>
        ))}
      </div>
      <table className="ln2-table" data-show={mobileShow}>
        <thead>
          <tr>
            <th scope="col">Features</th>
            {PLANS.map((p) => (
              <th scope="col" key={p.id} className={p.featured ? 'feat' : ''}>
                <span className="ln2-pn">{p.name.charAt(0) + p.name.slice(1).toLowerCase()}</span>
                <span className="ln2-pp">${fmt(p.prices[band])}/learner/yr</span>
              </th>
            ))}
            <th scope="col"><span className="ln2-pn">Custom</span><span className="ln2-pp">Your selection</span></th>
          </tr>
        </thead>
        <tbody>
          {CATS.map((c) => {
            const covs = PLANS.map((p, pi) => {
              const nonCap = c.features.filter(f => !f.cap && f.p)
              const n = nonCap.filter(f => f.p![pi]).length
              const tot = nonCap.length
              if (n === 0) return { text: '—', full: false }
              return n === tot ? { text: `All ${tot}`, full: true } : { text: `${n} of ${tot}`, full: false }
            })
            const isCollapsed = !!collapsed[c.id]
            return (
              <Fragment key={c.id}>
                <tr
                  className="ln2-gh"
                  ref={(el) => { if (el) groupRefs.current.set(c.id, el) }}
                  onClick={() => onToggleGroup(c.id)}
                >
                  <td>
                    <div className="ln2-gcell">
                      <i style={{ background: c.color }} />
                      {c.label}
                      <span className="ln2-ct">{c.features.length} features</span>
                      <ChevronIcon open={!isCollapsed} />
                    </div>
                  </td>
                  {covs.map((cov, i) => <td key={i} className={`ln2-cov${cov.full ? ' full' : ''}`}>{cov.text}</td>)}
                  <td className="ln2-cov" />
                </tr>
                {!isCollapsed && c.features.map((f, fi) => {
                  const key = `${c.id}-${fi}`
                  return (
                    <tr key={key}>
                      <th scope="row">{f.t}<FeatureBadge f={f} /></th>
                      {PLANS.map((p, pi) => (
                        <td key={p.id} className={p.featured ? 'feat' : ''}>
                          {f.val ? <b>{f.val[pi]}</b> : (f.p![pi] ? <TickIcon /> : <DashIcon />)}
                          {f.p && f.p[pi] && f.usage && <small>usage billed separately</small>}
                        </td>
                      ))}
                      {f.val ? (
                        <td><small className="ln2-you-choose">You choose</small></td>
                      ) : (
                        <td>
                          <label className="ln2-chk-wrap">
                            <input
                              type="checkbox" className="ln2-chk"
                              checked={customSel.has(key)}
                              onChange={() => onToggleFeature(key)}
                              aria-label={`Add ${f.t} to Custom plan`}
                            />
                          </label>
                        </td>
                      )}
                    </tr>
                  )
                })}
              </Fragment>
            )
          })}
        </tbody>
      </table>
      <div className="ln2-cmp-foot">
        <span><b>Tip:</b> In the Custom column, tick the features you want and we will price it for you.</span>
        <span>Prices exclude GST.</span>
      </div>
    </div>
  )
}

export default function LearnovaPricingCards({ onRequestDemo }: { onRequestDemo?: (planName: string) => void } = {}) {
  const reduced = useReducedMotion()
  const [band, setBand] = useState(0)
  const [cmpOpen, setCmpOpen] = useState(false)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const [customSel, setCustomSel] = useState<Set<string>>(new Set())
  const [mobileShow, setMobileShow] = useState(0)
  const groupRefs = useRef<Map<string, HTMLTableRowElement>>(new Map())

  const toggleGroup = (id: string, force?: boolean) => {
    setCollapsed((prev) => ({ ...prev, [id]: force !== undefined ? force : !prev[id] }))
  }
  const toggleFeature = (key: string) => {
    setCustomSel((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key); else next.add(key)
      return next
    })
  }
  const openGroup = (catId: string) => {
    setCmpOpen(true)
    toggleGroup(catId, false)
    setTimeout(() => groupRefs.current.get(catId)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }), 60)
  }

  return (
    <section className="lv-section ln2-pricing" aria-label="LearNova pricing plans">
      <style>{`
        .ln2-pricing{color:#13293D;background:#fff;padding:40px 16px 56px}
        .ln2-pricing *{box-sizing:border-box}
        @media (min-width:1024px){.ln2-pricing{padding-left:50px;padding-right:50px}}
        .ln2-wrap{max-width:1280px;margin:0 auto}
        .ln2-picker{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;margin:0 auto 30px;padding:14px 18px;max-width:760px;background:#f7fbfd;border:1px solid var(--lv-line);border-radius:16px}
        .ln2-picker label{font-weight:700;color:var(--lv-navy);font-size:15px}
        .ln2-picker select{appearance:none;font:inherit;font-weight:700;color:var(--lv-navy);padding:11px 42px 11px 16px;border:1.5px solid #c9d8e4;border-radius:12px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23113347' stroke-width='3'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 14px center;min-width:230px;cursor:pointer}
        .ln2-picker select:focus-visible{outline:3px solid #9FD3F0;border-color:var(--lv-blue)}
        .ln2-picker .ln2-note{font-size:13px;color:#607784}

        .ln2-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;align-items:stretch}
        .ln2-card{position:relative;background:#fff;border:1px solid var(--lv-line);border-radius:20px;padding:22px 20px 24px;display:flex;flex-direction:column;box-shadow:0 14px 36px -22px rgba(17,51,71,.3)}
        .ln2-card--featured{border:2px solid var(--lv-blue);box-shadow:0 24px 50px -22px rgba(6,148,209,.4)}
        .ln2-ribbon{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:var(--lv-blue);color:#fff;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:6px 14px;border-radius:999px;white-space:nowrap}
        .ln2-ctop{display:flex;justify-content:space-between;align-items:center}
        .ln2-pname{font-size:12.5px;font-weight:800;letter-spacing:.12em;color:#0B72A9}
        .ln2-billed{font-size:11px;font-weight:700;color:#0B72A9;background:#e6f4fb;padding:4px 10px;border-radius:999px}
        .ln2-billed--custom{background:#efe9fc;color:#5b36b8}
        .ln2-title{font-size:21px;font-weight:800;color:var(--lv-navy);margin:14px 0 6px;letter-spacing:-.01em}
        .ln2-sub{font-size:13.5px;line-height:1.5;color:#607784;min-height:62px;margin:0}

        .ln2-cover{display:flex;gap:5px;margin:14px 0 4px}
        .ln2-cover i{flex:1;height:7px;border-radius:8px;background:#e5edf4}
        .ln2-cover i.on[data-i="0"]{background:#0694D1}.ln2-cover i.on[data-i="1"]{background:#2f6fe0}.ln2-cover i.on[data-i="2"]{background:#7a4fe0}
        .ln2-cover-l{display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#8aa0b3;letter-spacing:.06em;text-transform:uppercase;margin-bottom:8px}
        .ln2-cover-l span.on{color:var(--lv-navy)}

        .ln2-price{margin:8px 0 2px;display:flex;align-items:baseline;gap:5px;flex-wrap:wrap}
        .ln2-cur{font-size:22px;font-weight:700;color:var(--lv-navy)}
        .ln2-amt{font-size:40px;font-weight:800;color:var(--lv-navy);letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}
        .ln2-per{font-size:12.5px;color:#607784;font-weight:600}
        .ln2-price--custom .ln2-amt-custom{font-size:27px;font-weight:800;color:var(--lv-navy)}
        .ln2-save{display:block;min-height:17px;font-size:11.5px;font-weight:700;color:#0c7a50}
        .ln2-setup{font-size:13px;color:#607784;margin-top:8px}
        .ln2-setup b{color:#0B72A9}
        .ln2-gst{font-size:11.5px;color:#8aa0b3;margin-top:2px}

        .ln2-cta,.ln2-cta:hover{margin:14px 0 12px;display:flex;align-items:center;justify-content:center;height:48px;border-radius:10px;background:var(--lv-blue);color:#fff;font-size:15px;font-weight:700;text-decoration:none;border:2px solid var(--lv-blue);transition:background .2s ease}
        .ln2-cta:hover{background:var(--lv-blue-dark);border-color:var(--lv-blue-dark)}
        .ln2-cta--ghost,.ln2-cta--ghost:hover{background:#fff;color:#0B72A9}
        .ln2-cta--ghost:hover{background:#eef8fd}
        .ln2-best{font-size:13px;line-height:1.5;color:#607784;padding-bottom:12px;border-bottom:1px dashed #d4e1ec;margin:0}
        .ln2-best b{color:var(--lv-navy)}

        .ln2-inc-h{font-size:12px;font-weight:800;color:var(--lv-navy);margin:14px 0 2px;letter-spacing:.01em}
        .ln2-cap{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0 2px}
        .ln2-cap span{font-size:12px;font-weight:700;color:var(--lv-navy);background:#eef5fb;border:1px solid #dbe8f3;padding:4px 9px;border-radius:999px}
        .ln2-grp{margin-top:10px}
        .ln2-grp-t{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#6a7f92;margin-bottom:6px}
        .ln2-grp-t i{width:8px;height:8px;border-radius:50%}
        .ln2-li{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;line-height:1.4;color:#13293D;padding:3px 0}
        .ln2-li svg{flex:none;margin-top:1px}
        .ln2-usage{display:inline-block;font-style:normal;font-size:10.5px;font-weight:700;color:#8a6a00;background:#fff4cc;border-radius:6px;padding:1px 6px;margin-left:4px;white-space:nowrap}
        .ln2-more{background:none;border:0;color:#0B72A9;font-weight:700;font-size:12.5px;padding:4px 0 0 23px;text-align:left;cursor:pointer}
        .ln2-more:hover{text-decoration:underline}
        .ln2-counter{display:flex;align-items:center;gap:10px;margin:10px 0;font-size:13.5px;font-weight:700;color:var(--lv-navy)}
        .ln2-counter b{font-size:28px;color:#7a4fe0;line-height:1;min-width:30px}
        .ln2-counter small{font-weight:500;color:#8aa0b3}
        .ln2-custom-pick{margin-top:8px;font-size:12.5px;color:#607784;line-height:1.5}

        .ln2-cmp-bar{display:flex;justify-content:center;margin:30px 0 0}
        .ln2-cmp-btn{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:15px;color:var(--lv-navy);background:#fff;border:1.5px solid #c9d8e4;border-radius:999px;padding:13px 24px;box-shadow:0 10px 24px -14px rgba(17,51,71,.4);cursor:pointer;transition:border-color .2s ease}
        .ln2-cmp-btn:hover{border-color:var(--lv-blue);color:#0B72A9}
        .ln2-cmp-btn svg{width:17px;height:17px;transition:transform .3s ease}
        .ln2-cmp-btn[aria-expanded="true"] svg{transform:rotate(180deg)}

        .ln2-cmp{margin-top:24px;background:#fff;border:1px solid var(--lv-line);border-radius:20px;box-shadow:0 20px 50px -26px rgba(17,51,71,.35);overflow:hidden}
        .ln2-cmp-tabs{display:none}
        .ln2-table{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed}
        .ln2-table thead th{position:sticky;top:0;z-index:5;background:#fff;padding:16px 10px 14px;text-align:center;border-bottom:1px solid var(--lv-line);font-size:14px}
        .ln2-table thead th:first-child{text-align:left;padding-left:22px;width:34%;font-size:12.5px;color:#607784;font-weight:600}
        .ln2-pn{font-weight:800;color:var(--lv-navy);display:block}
        .ln2-pp{font-size:11.5px;color:#607784;font-weight:600;font-variant-numeric:tabular-nums}
        .ln2-table thead th.feat{background:#f1f9fe}
        .ln2-table td,.ln2-table th[scope=row]{padding:10px 10px;border-bottom:1px solid #eef3f8;text-align:center;font-size:13.5px;vertical-align:middle}
        .ln2-table td:first-child,.ln2-table th[scope=row]{text-align:left;padding-left:22px;font-weight:500;color:#13293D}
        .ln2-table td.feat{background:#fafdff}
        .ln2-table small{display:block;color:#8aa0b3;font-size:11px;margin-top:2px}
        .ln2-you-choose{margin:0}
        tr.ln2-gh td{background:#f4f8fc;border-bottom:1px solid var(--lv-line);padding:0;cursor:pointer}
        .ln2-gcell{display:flex;align-items:center;gap:10px;padding:13px 22px;font-weight:800;color:var(--lv-navy);font-size:13.5px;letter-spacing:.01em}
        .ln2-gcell i{width:10px;height:10px;border-radius:50%}
        .ln2-gcell .ln2-ct{font-weight:600;color:#607784;font-size:12px}
        .ln2-gcell svg{margin-left:auto;color:#6a7f92}
        .ln2-cov{vertical-align:middle;font-size:12px;font-weight:800;color:#6a7f92;text-align:center}
        .ln2-cov.full{color:#12a36b}
        .ln2-dash{display:inline-block;width:14px;height:2px;background:#cdd9e4;border-radius:2px;vertical-align:middle}
        .ln2-chk-wrap{display:inline-flex}
        .ln2-chk{width:19px;height:19px;accent-color:#7a4fe0;cursor:pointer}
        .ln2-cmp-foot{padding:16px 22px;font-size:12.5px;color:#607784;display:flex;gap:18px;flex-wrap:wrap;align-items:center;justify-content:space-between}
        .ln2-cmp-foot span b{color:#12a36b}

        @media (max-width:1099px){.ln2-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.ln2-sub{min-height:0}}
        @media (max-width:700px){
          .ln2-pricing{padding:28px 14px 40px}
          .ln2-cards{grid-template-columns:1fr}
          .ln2-sub{min-height:0}
          .ln2-picker select{min-width:0;width:100%}
          .ln2-cmp-tabs{display:flex;gap:6px;padding:12px;background:#f4f8fc;border-bottom:1px solid var(--lv-line);overflow:auto}
          .ln2-cmp-tabs button{flex:1;white-space:nowrap;border:1.5px solid #c9d8e4;background:#fff;border-radius:10px;padding:9px 12px;font-weight:700;font-size:12.5px;color:var(--lv-navy)}
          .ln2-cmp-tabs button.on{background:var(--lv-navy);color:#fff;border-color:var(--lv-navy)}
          .ln2-table thead th:first-child{width:56%}
          .ln2-table[data-show] td:not(:first-child),.ln2-table[data-show] thead th:not(:first-child){display:none}
          .ln2-table[data-show="0"] td:nth-child(2),.ln2-table[data-show="0"] thead th:nth-child(2),
          .ln2-table[data-show="1"] td:nth-child(3),.ln2-table[data-show="1"] thead th:nth-child(3),
          .ln2-table[data-show="2"] td:nth-child(4),.ln2-table[data-show="2"] thead th:nth-child(4),
          .ln2-table[data-show="3"] td:nth-child(5),.ln2-table[data-show="3"] thead th:nth-child(5){display:table-cell}
          .ln2-table td:first-child,.ln2-table th[scope=row]{padding-left:14px}
          .ln2-gcell{padding:13px 14px}
        }
        @media (prefers-reduced-motion:reduce){.ln2-pricing *{transition:none!important}}
      `}</style>

      <div className="ln2-wrap">
        <div className="ln2-picker">
          <label htmlFor="ln2-band">How many learners?</label>
          <select id="ln2-band" value={band} onChange={(e) => setBand(Number(e.target.value))}>
            {BANDS.map((b, i) => <option key={b} value={i}>{b}</option>)}
          </select>
          <span className="ln2-note">Per-learner price drops as your team grows.</span>
        </div>

        <div className="ln2-cards">
          {PLANS.map((p, pi) => (
            <PlanCard key={p.id} plan={p} pi={pi} band={band} reduced={reduced} onRequestDemo={onRequestDemo} onOpenGroup={openGroup} />
          ))}
          <CustomCard selectedCount={customSel.size} onOpenGroup={openGroup} />
        </div>

        <div className="ln2-cmp-bar">
          <button type="button" className="ln2-cmp-btn" aria-expanded={cmpOpen} onClick={() => setCmpOpen((o) => !o)}>
            {cmpOpen ? 'Hide comparison' : 'Compare all features'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>

        <CompareTable
          band={band} open={cmpOpen} collapsed={collapsed} onToggleGroup={toggleGroup}
          customSel={customSel} onToggleFeature={toggleFeature}
          mobileShow={mobileShow} setMobileShow={setMobileShow} groupRefs={groupRefs}
        />
      </div>
    </section>
  )
}
