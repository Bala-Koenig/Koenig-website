'use client'
import { useEffect, useRef } from 'react'
import { SCENES } from '../lib/wmid-scenes'

/* ── Scroll-stacking "scenes" for What Makes It Different ───────────
   Port of Learnova_What_Makes_It_Different_Prototype.html: each scene
   is a tall wrapper with a position:sticky stage inside it. A single
   passive scroll listener drives every card's transform/opacity per
   scene via plain DOM writes (no React state) so there's no re-render
   cost on scroll. Modelled on the homepage's #hmVsSection card stack,
   not copied from it. */

const ICONS: Record<string, string> = {
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3 3 0 010 5.6M18 14c2 .6 3.5 2.3 3.5 5"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  book: '<path d="M4 5.5C6 4.5 9 4.5 12 6c3-1.5 6-1.5 8-.5V19c-2-1-5-1-8 .5-3-1.5-6-1.5-8-.5V5.5z"/><path d="M12 6v13.5"/>',
  handshake: '<path d="M3 12l4-4 4 2 3-2 4 3 3-1"/><path d="M7 8v7l4 3 3-2 3 1 3-3v-5"/><path d="M10 14l2 2"/>',
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export function WhatMakesItDifferent() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const sceneEls = Array.from(root.querySelectorAll<HTMLElement>('.wmid-scene'))
    const scenes = sceneEls.map((el, si) => ({
      el,
      stage: el.querySelector<HTMLElement>('.wmid-stage')!,
      n: SCENES[si].imgs.length,
      sign: SCENES[si].side === 'left' ? 1 : -1,
      cards: Array.from(el.querySelectorAll<HTMLElement>('.wmid-card')),
      caps: Array.from(el.querySelectorAll<HTMLElement>('.wmid-now-cap span')),
      fills: Array.from(el.querySelectorAll<HTMLElement>('.wmid-dot i')),
      stageH: 0,
      last: -1,
    }))

    function hdrVar() {
      return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--lv-wmid-hdr')) || 0
    }

    function layout() {
      const vh = window.innerHeight
      const mob = window.innerWidth <= 900
      scenes.forEach((s) => {
        const per = (mob ? 0.45 : 0.6) * vh
        s.stageH = s.stage.getBoundingClientRect().height
        s.el.style.height = `${(s.n - 1) * per + s.stageH}px`
      })
      update()
    }

    function update() {
      const hdr = hdrVar()
      for (const s of scenes) {
        const r = s.el.getBoundingClientRect()
        const total = r.height - s.stageH
        const p = clamp((hdr - r.top) / total, 0, 1)
        const t = clamp(p / 0.88, 0, 1) * (s.n - 1)
        s.cards.forEach((c, i) => {
          let y = 0, op = 1
          const z = 100 + i
          if (i > 0 && t < i) {
            const e = ease(clamp(t - (i - 1), 0, 1))
            const x = (1 - e) * s.sign * 78
            const sc = 0.96 + 0.04 * e
            op = clamp((e - 0.12) * 1.9, 0, 1)
            c.style.transform = `translate3d(${x}%,0,0) scale(${sc})`
            c.style.opacity = String(op)
            c.style.zIndex = String(z)
            c.style.visibility = e <= 0.001 ? 'hidden' : 'visible'
            return
          }
          const d = Math.max(0, t - i)
          y = -d * 22
          const sc = Math.max(0.8, 1 - d * 0.03)
          op = Math.max(0, 1 - d * 0.14)
          if (d > 3.4) op = 0
          c.style.visibility = op <= 0.01 ? 'hidden' : 'visible'
          c.style.transform = `translate3d(0,${y}px,0) scale(${sc})`
          c.style.opacity = String(op)
          c.style.zIndex = String(z)
        })
        const cur = Math.round(t)
        if (cur !== s.last) {
          s.last = cur
          s.caps.forEach((c, i) => c.classList.toggle('on', i === cur))
        }
        s.fills.forEach((f, i) => { f.style.transform = `scaleX(${clamp(t - i + 1, 0, 1)})` })
      }
    }

    let tick = false
    const onScroll = () => {
      if (!tick) {
        tick = true
        requestAnimationFrame(() => { tick = false; update() })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', layout)
    layout()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', layout)
    }
  }, [])

  return (
    <section className="lv-wmid" id="different" ref={rootRef}>
      <style>{`
        .lv-wmid{--lv-wmid-hdr:12px;position:relative;background:radial-gradient(900px 500px at 85% -5%,rgba(6,148,209,.09),transparent 60%),radial-gradient(800px 500px at 0% 40%,rgba(6,148,209,.06),transparent 60%),#f7fbfd;padding:40px 0;border-bottom:1px solid #e5eef3}
        .lv-wmid *{box-sizing:border-box}
        .wmid-head{text-align:center;max-width:760px;margin:0 auto 34px;padding:0 24px}
        .wmid-scene{position:relative}
        .wmid-stage{position:sticky;top:var(--lv-wmid-hdr);display:flex;align-items:center;padding:26px 0}
        .wmid-stage-in{width:100%;max-width:1240px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:center}
        .wmid-scene[data-side="left"] .wmid-tile{order:1}
        .wmid-scene[data-side="left"] .wmid-deck-col{order:2}
        .wmid-scene[data-side="right"] .wmid-tile{order:2}
        .wmid-scene[data-side="right"] .wmid-deck-col{order:1}
        .wmid-scene[data-side="right"] .wmid-stage-in{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}

        .wmid-tile{position:relative;background:rgba(255,255,255,.95);border:1px solid var(--lv-line);border-radius:22px;padding:30px 30px 26px;box-shadow:0 24px 60px -24px rgba(17,51,71,.28),0 2px 6px rgba(17,51,71,.05);backdrop-filter:blur(8px)}
        .wmid-tile:before{content:"";position:absolute;left:30px;top:0;width:60px;height:4px;border-radius:0 0 6px 6px;background:linear-gradient(90deg,var(--lv-blue),#46c0f0)}
        .wmid-tile-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
        .wmid-ico{width:52px;height:52px;border-radius:15px;background:linear-gradient(145deg,#e5f4fc,#cfeafa);display:grid;place-items:center;color:var(--lv-blue-dark)}
        .wmid-ico svg{width:26px;height:26px;stroke:currentColor;fill:none;stroke-width:1.7}
        .wmid-count{font-size:13px;font-weight:700;color:var(--lv-muted,#607784);letter-spacing:.08em}
        .wmid-count b{color:var(--lv-navy);font-size:15px}
        .wmid-tile h3{font-size:clamp(21px,2.2vw,28px);line-height:1.15;font-weight:700;color:var(--lv-navy);letter-spacing:-.015em;margin:0 0 10px}
        .wmid-tile p.wmid-desc{font-size:15px;line-height:1.6;color:#607784;margin:0}
        .wmid-highlights{margin:12px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}
        .wmid-highlights li{font-size:13.5px;color:#44596b;padding-left:16px;position:relative}
        .wmid-highlights li:before{content:"";position:absolute;left:0;top:7px;width:6px;height:6px;border-radius:2px;background:var(--lv-blue);opacity:.8}
        .wmid-now{margin-top:20px;padding-top:16px;border-top:1px dashed #d4e1ec}
        .wmid-now small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#8aa0b3;font-weight:700;margin-bottom:8px}
        .wmid-now-cap{position:relative;height:24px;overflow:hidden}
        .wmid-now-cap span{position:absolute;left:0;top:0;font-weight:700;color:var(--lv-navy);font-size:15.5px;opacity:0;transform:translateY(10px);transition:opacity .35s ease,transform .35s ease;white-space:nowrap}
        .wmid-now-cap span.on{opacity:1;transform:none}
        .wmid-dots{display:flex;gap:8px;margin-top:14px}
        .wmid-dot{height:6px;flex:1;max-width:46px;border-radius:6px;background:#dbe7f1;overflow:hidden;position:relative}
        .wmid-dot i{position:absolute;inset:0;background:linear-gradient(90deg,var(--lv-blue),#46c0f0);transform-origin:left;transform:scaleX(0)}

        .wmid-deck-col{position:relative;container-type:inline-size}
        .wmid-deck{position:relative;width:100%;height:calc(100cqw*9/16 + 30px);margin-top:0}
        .wmid-card{position:absolute;inset:0;border-radius:18px;background:#fff;border:1px solid rgba(17,51,71,.1);overflow:hidden;box-shadow:0 28px 60px -20px rgba(17,51,71,.35),0 4px 14px rgba(17,51,71,.08);will-change:transform,opacity;transform-origin:50% 0%}
        .wmid-card .wmid-bar{height:30px;position:relative;background:linear-gradient(#f4f7fa,#eaf0f5);border-bottom:1px solid #dde6ee;display:flex;align-items:center;gap:6px;padding:0 12px}
        .wmid-card .wmid-bar i{width:9px;height:9px;border-radius:50%;background:#cbd6e0}
        .wmid-card .wmid-bar i:nth-child(1){background:#ff6b5f}
        .wmid-card .wmid-bar i:nth-child(2){background:#ffbd2e}
        .wmid-card .wmid-bar i:nth-child(3){background:#28c93f}
        .wmid-card .wmid-shot{position:absolute;inset:30px 0 0 0;background:#fff}
        .wmid-card .wmid-shot img{width:100%;height:100%;object-fit:contain;object-position:50% 0;display:block}
        .wmid-bar-cap{position:absolute;left:0;right:0;top:0;height:30px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:12.5px;font-weight:700;color:var(--lv-navy);pointer-events:none}
        .wmid-bar-cap:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--lv-blue);box-shadow:0 0 0 3px rgba(6,148,209,.2)}

        @media (max-width:900px){
          .lv-wmid{--lv-wmid-hdr:10px}
          .wmid-stage{align-items:flex-start;padding:10px 0}
          .wmid-stage-in,.wmid-scene[data-side="right"] .wmid-stage-in{grid-template-columns:1fr;gap:14px;padding:0 16px}
          .wmid-scene .wmid-tile{order:1!important;padding:18px 18px 14px;border-radius:18px}
          .wmid-scene .wmid-deck-col{order:2!important}
          .wmid-tile:before{left:18px}
          .wmid-tile-top{margin-bottom:10px}
          .wmid-ico{width:40px;height:40px;border-radius:12px}
          .wmid-ico svg{width:22px;height:22px}
          .wmid-tile h3{font-size:20px;margin-bottom:6px}
          .wmid-tile p.wmid-desc{font-size:13.5px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
          .wmid-highlights{display:none}
          .wmid-now{margin-top:10px;padding-top:10px}
          .wmid-now small{display:none}
          .wmid-dots{margin-top:8px}
          .wmid-deck{margin-top:20px}
          .wmid-bar-cap{font-size:11px}
        }
        @media (prefers-reduced-motion:reduce){
          .wmid-scene{height:auto!important}
          .wmid-stage{position:static;height:auto;padding:30px 0}
          .wmid-deck{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:20px}
          .wmid-card{position:relative;inset:auto;transform:none!important;opacity:1!important;visibility:visible!important;height:calc(100cqw*9/32 + 30px)}
          .wmid-card .wmid-shot{position:relative;inset:auto;height:calc(100% - 30px)}
          .wmid-now,.wmid-dots{display:none}
        }
      `}</style>

      <div className="wmid-head">
        <span className="lv-kicker">Platform</span>
        <h2 style={{ fontSize: 'clamp(30px,4.2vw,46px)', lineHeight: 1.1, fontWeight: 700, color: 'var(--lv-navy)', margin: '14px 0 12px', letterSpacing: '-.02em' }}>What Makes It Different</h2>
        <p style={{ fontSize: 17, color: '#607784', lineHeight: 1.55, margin: 0 }}>Everything you need to build skills, prove impact, and scale learning.</p>
      </div>

      {SCENES.map((s, si) => (
        <div className="wmid-scene" data-side={s.side} key={s.title}>
          <div className="wmid-stage">
            <div className="wmid-stage-in">
              <div className="wmid-tile">
                <div className="wmid-tile-top">
                  <div className="wmid-ico">
                    <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ICONS[s.icon] }} />
                  </div>
                  <div className="wmid-count"><b>{String(si + 1).padStart(2, '0')}</b> / {String(SCENES.length).padStart(2, '0')}</div>
                </div>
                <h3>{s.title}</h3>
                <p className="wmid-desc">{s.desc}</p>
                <ul className="wmid-highlights">
                  {s.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="wmid-now">
                  <small>On screen now</small>
                  <div className="wmid-now-cap">
                    {s.imgs.map((m, i) => <span key={m.cap} className={i === 0 ? 'on' : ''}>{m.cap}</span>)}
                  </div>
                  <div className="wmid-dots">
                    {s.imgs.map((m) => <div className="wmid-dot" key={m.cap}><i /></div>)}
                  </div>
                </div>
              </div>
              <div className="wmid-deck-col">
                <div className="wmid-deck">
                  {s.imgs.map((m, i) => (
                    <div className="wmid-card" key={m.cap}>
                      <div className="wmid-bar"><i /><i /><i /><span className="wmid-bar-cap">{m.cap}</span></div>
                      <div className="wmid-shot">
                        <img
                          src={m.src}
                          alt={`${s.title}: ${m.cap}`}
                          width={m.width}
                          height={m.height}
                          loading={si === 0 && i === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
