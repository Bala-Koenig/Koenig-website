'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import LearnovaPricingCards from './components/pricing-cards'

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

const PROOF_STATS = [
  { value: '33+', label: 'Years of workforce training experience' },
  { value: 'Global', label: 'Training delivery across distributed teams' },
  { value: 'AI + Human', label: 'Custom content creation when you need it' },
  { value: 'Dedicated', label: 'Customer Success support from onboarding onward' },
]

const CYCLE_NODES = [
  { key: 'n1', icon: 'lv-i-target', label: 'Assess', sub: 'Establish Readiness' },
  { key: 'n2', icon: 'lv-i-map', label: 'Map', sub: 'Connect Skills to Roles' },
  { key: 'n3', icon: 'lv-i-book', label: 'Learn', sub: 'Personalize the Journey' },
  { key: 'n4', icon: 'lv-i-award', label: 'Validate', sub: 'Prove Application' },
  { key: 'n5', icon: 'lv-i-chart', label: 'Measure', sub: 'See Remaining Gaps' },
]

const LEARNOVA_TOPICS = [
  'Microsoft Certifications', 'Cloud & DevOps', 'Cybersecurity', 'Project Management',
  'Data & AI', 'Soft Skills & Leadership', 'Custom Enterprise Programme',
]

const HEAR_OPTIONS = [
  'Organic Search (Google/Bing/Yahoo)', 'Paid Search Ads (Google Ads, Bing Ads)',
  'Webinars', 'Email Outreach', 'LinkedIn', 'Social Media (Facebook, Instagram, X)',
  'YouTube', 'Trustpilot', 'Word of Mouth', 'Existing customer referral',
  'Press release', 'Other',
]

/* ── Request-info form, restyled to the live site's white form card ── */
function InquiryForm({ formType, setFormType }: { formType: 'individual' | 'enterprise'; setFormType: (t: 'individual' | 'enterprise') => void }) {
  const inputCls = 'w-full rounded-[9px] px-3 text-sm outline-none placeholder:text-[#8aa0ab] transition-colors'
  const inputSty = { background: '#fbfdfe', border: '1px solid #d9e5eb', color: '#213e4d', height: 44 }
  const labelCls = 'block text-[11.5px] font-extrabold mb-1.5'
  const labelSty = { color: '#2c4958' }
  const optSty = { color: '#213e4d' }
  return (
    <>
      <div className="grid grid-cols-2 gap-1 rounded-[10px] p-[3px] mb-4" style={{ background: '#f2f6f8', border: '1px solid #e2eaee' }}>
        {(['individual', 'enterprise'] as const).map(t => (
          <button key={t} type="button" onClick={() => setFormType(t)}
            className="flex items-center justify-center gap-2 rounded-[7px] h-9 text-sm font-bold transition-all"
            style={formType === t ? { background: '#fff', color: '#113347', boxShadow: '0 2px 7px rgba(17,51,71,.08)' } : { color: '#738793', background: 'transparent' }}>
            {t === 'individual'
              ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>}
            {t === 'individual' ? 'Individual' : 'Enterprise'}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div><label className={labelCls} style={labelSty}>Full Name <span style={{ color: '#dc2626' }}>*</span></label><input className={inputCls} style={inputSty} placeholder="John Smith" /></div>
        <div><label className={labelCls} style={labelSty}>{formType === 'enterprise' ? 'Business Email' : 'Email'} <span style={{ color: '#dc2626' }}>*</span></label><input className={inputCls} style={inputSty} type="email" placeholder={formType === 'enterprise' ? 'john@company.com' : 'john@example.com'} /></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div><label className={labelCls} style={labelSty}>Phone</label><input className={inputCls} style={inputSty} type="tel" placeholder="+1 (555) 000-0000" /></div>
        <div>{formType === 'enterprise' ? (<><label className={labelCls} style={labelSty}>Number of Trainees</label><input className={inputCls} style={inputSty} placeholder="e.g. 500" /></>) : (<><label className={labelCls} style={labelSty}>Select Course Name</label><select className={inputCls} style={inputSty}><option value="" style={optSty}>Select Course Name</option>{LEARNOVA_TOPICS.map(o => <option key={o} style={optSty}>{o}</option>)}</select></>)}</div>
      </div>
      <div className="mb-3"><label className={labelCls} style={labelSty}>How did you hear about us?</label><select className={inputCls} style={inputSty}><option value="" style={optSty}>Select Option</option>{HEAR_OPTIONS.map(o => <option key={o} style={optSty}>{o}</option>)}</select></div>
      <div className="mb-4"><label className={labelCls} style={labelSty}>Tell us more about your Training Request</label><textarea className={`${inputCls} resize-none`} style={{ ...inputSty, height: 78, padding: '11px 12px' }} rows={4} placeholder="e.g. We need an LMS to onboard and certify 500 engineers across 4 regions..." /></div>
      <div className="flex justify-center mb-4">
        <div className="inline-flex items-center gap-3 rounded-xl px-5 py-3" style={{ background: '#f7fbfd', border: '1px solid #e2eaee' }}>
          <input type="checkbox" className="w-4 h-4" style={{ accentColor: '#0694D1' }} />
          <span className="text-sm" style={{ color: '#2c4958' }}>I&apos;m not a robot</span>
          <div className="ml-4 text-right"><p className="text-[9px] font-bold" style={{ color: '#0694D1' }}>reCAPTCHA</p><p className="text-[8px]" style={{ color: '#8aa0ab' }}>Privacy · Terms</p></div>
        </div>
      </div>
      <button type="button" className="block mx-auto rounded-[10px] text-[14.5px] font-extrabold text-white transition-transform hover:-translate-y-0.5" style={{ width: 'min(320px,100%)', height: 46, background: '#0694D1', boxShadow: '0 10px 24px rgba(6,148,209,.2)' }}>Submit</button>
    </>
  )
}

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
    </svg>
  )
}

/* ── Page ────────────────────────────────────────────────────── */
export default function LearnovaPage() {
  const [formType, setFormType] = useState<'individual' | 'enterprise'>('individual')

  return (
    <div className="lv-page">
      <Navbar />
      <IconSprite />

      <style>{`
        .lv-page{--lv-blue:#0694d1;--lv-blue-dark:#057fb4;--lv-ink:#113347;--lv-navy:#071c2a;--lv-muted:#607785;--lv-line:#dce8ee;font-family:'GTWalsheimPro','GT Walsheim Pro',Arial,sans-serif;color:var(--lv-ink);-webkit-font-smoothing:antialiased}
        .lv-page *,.lv-page *:before,.lv-page *:after{box-sizing:border-box}
        .lv-page section{scroll-margin-top:70px}
        .lv-page svg.lv-i{stroke:currentColor;fill:none;stroke-width:1.8}
        .lv-page .container{max-width:1200px;margin:0 auto;padding:0 24px}

        /* Hero */
        .lv-hero{position:relative;overflow:hidden;background:var(--lv-navy);color:#fff;padding:70px 0}
        .lv-hero:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 74% 48%,rgba(6,148,209,.15),transparent 28%),radial-gradient(circle at 15% 75%,rgba(6,148,209,.08),transparent 33%),linear-gradient(115deg,#071c2a 0%,#082435 55%,#071b29 100%);pointer-events:none}
        .lv-hero:after{content:"";position:absolute;inset:0;opacity:.2;background-image:linear-gradient(rgba(118,190,220,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(118,190,220,.12) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 52%,#000 100%);mask-image:linear-gradient(to right,transparent 0,#000 52%,#000 100%);pointer-events:none}
        .lv-hero > .container{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:40px}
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

        /* Skill-cycle illustration (conceptual, not a product UI) */
        .lv-hero-visual{display:grid;place-items:center;position:relative}
        .lv-orbit{position:relative;width:min(470px,100%);aspect-ratio:1}
        .lv-orbit-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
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

        /* Features */
        .lv-features{padding:92px 0 104px;background:#f7fbfd;border-bottom:1px solid #e5eef3;position:relative;overflow:hidden}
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
        .lv-feature-body{padding:22px 24px 25px;display:flex;align-items:flex-start;flex:1;background:#fff;position:relative}
        .lv-feature-body:before{content:"";position:absolute;left:24px;top:0;width:44px;height:3px;border-radius:0 0 3px 3px;background:var(--lv-blue);opacity:.9}
        .lv-feature-card p{margin:0;font-size:14.25px;line-height:1.68;color:#607784}
        .lv-feature-card:hover .lv-card-icon{transform:translateY(-2px) scale(1.03);background:var(--lv-blue);color:#fff;box-shadow:0 14px 28px rgba(6,148,209,.21)}

        /* Why Enterprises Choose Koenig */
        .lv-proof{padding:78px 0 80px;background:#fff}
        .lv-proof-head{margin-bottom:40px}
        .lv-proof-grid{border:1px solid var(--lv-line);border-radius:18px;overflow:hidden;background:#fff;display:grid;grid-template-columns:repeat(4,1fr);margin:-1px 0 0 -1px;width:calc(100% + 1px)}
        .lv-proof-item{padding:28px 30px;min-height:126px;display:flex;flex-direction:column;justify-content:center;text-align:center;border-top:1px solid var(--lv-line);border-left:1px solid var(--lv-line)}
        .lv-proof-value{font-size:30px;font-weight:800;letter-spacing:-.035em;color:var(--lv-blue);margin-bottom:6px}
        .lv-proof-label{font-size:13.5px;color:#627784;line-height:1.4}

        /* Enquiry */
        .lv-contact{background:var(--lv-navy);padding:66px 0 70px;position:relative;overflow:hidden}
        .lv-contact:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 0,rgba(6,148,209,.12),transparent 34%);pointer-events:none}
        .lv-contact .container{position:relative;max-width:760px}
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

        @media (max-width:991px){
          .lv-hero > .container{grid-template-columns:1fr}
          .lv-hero-content{text-align:center;margin:0 auto}
          .lv-eyebrow{justify-content:center}
          .lv-hero-copy{margin-left:auto;margin-right:auto}
          .lv-hero-ctas{justify-content:center}
          .lv-hero-visual{margin-top:32px}
          .lv-orbit{width:min(420px,100%)}
          .lv-features-grid{grid-template-columns:repeat(2,1fr)}
          .lv-proof-grid{grid-template-columns:repeat(2,1fr)}
        }
        @media (max-width:767px){
          .lv-page .container{padding-left:16px;padding-right:16px}
          .lv-section-head h2{font-size:25px}
          .lv-hero{padding:30px 0 20px}
          .lv-features{padding:30px 0 20px}
          .lv-features-top{margin-bottom:24px}
          .lv-features-grid{grid-template-columns:1fr}
          .lv-proof{padding:30px 0 20px}
          .lv-proof-head{margin-bottom:20px}
          .lv-proof-grid{grid-template-columns:1fr}
          .lv-contact{padding:30px 0 20px}
          .lv-contact-head h2{font-size:25px}
          .lv-form-card{padding:18px}
          .lv-contact-actions{grid-template-columns:1fr}
        }
        @media (max-width:620px){
          .lv-hero-h1{font-size:34px}
          .lv-hero-ctas{flex-direction:column;align-items:stretch}
          .lv-cta{width:100%}
          .lv-orbit{width:340px;max-width:100%}
          .lv-orbit-core{width:130px;height:130px}
          .lv-orbit-core strong{font-size:15px}
          .lv-node{width:118px;min-height:52px;padding:8px 9px;grid-template-columns:26px 1fr}
          .lv-node-icon{width:26px;height:26px}
          .lv-node small{display:none}
        }
        @media (prefers-reduced-motion:reduce){
          .lv-page *,.lv-page *:before,.lv-page *:after{animation-duration:.001ms !important;animation-iteration-count:1 !important;transition-duration:.001ms !important}
        }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="lv-hero">
        <div className="container">
          <div className="lv-hero-content">
            <div className="lv-eyebrow">LearNova by Koenig</div>
            <h1 className="lv-hero-h1">Enterprise Learning, Built Around Every Learner</h1>
            <p className="lv-hero-copy">Assess skills before training, personalize the journey, and measure what changes after &mdash; all within one enterprise LMS.</p>
            <div className="lv-hero-ctas">
              <a className="lv-cta lv-cta-primary" href="#request">Book a Free Demo <span className="lv-cta-arrow" aria-hidden="true">&rarr;</span></a>
              <a className="lv-cta lv-cta-secondary" href="#different">Explore Capabilities <span className="lv-cta-arrow" aria-hidden="true">&darr;</span></a>
            </div>
          </div>
          <div className="lv-hero-visual" aria-label="Conceptual LearNova enterprise learning cycle">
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
                <circle className="lv-orbit-dot" cx="300" cy="78" r="4" /><circle className="lv-orbit-dot" cx="510" cy="225" r="4" /><circle className="lv-orbit-dot" cx="435" cy="480" r="4" /><circle className="lv-orbit-dot" cx="165" cy="480" r="4" /><circle className="lv-orbit-dot" cx="90" cy="225" r="4" />
              </svg>
              <div className="lv-orbit-core"><span>LEARNOVA</span><strong>Skills-First<br />Learning</strong><small>One Connected Cycle</small></div>
              {CYCLE_NODES.map(n => (
                <div key={n.key} className={`lv-node lv-${n.key}`}>
                  <div className="lv-node-icon"><svg className="lv-i"><use href={`#${n.icon}`} /></svg></div>
                  <div><b>{n.label}</b><small>{n.sub}</small></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT MAKES IT DIFFERENT ──────────────────────────────── */}
      <section className="lv-features" id="different">
        <div className="container">
          <div className="lv-features-top">
            <div className="lv-section-head">
              <h2>What Makes It Different</h2>
              <p>Everything you need to build skills, prove impact, and scale learning.</p>
            </div>
          </div>
          <div className="lv-features-grid">
            {FEATURES.map(f => (
              <article key={f.title} className="lv-feature-card">
                <div className="lv-feature-head">
                  <div className="lv-card-icon"><svg className="lv-i"><use href={`#${f.icon}`} /></svg></div>
                  <h3>{f.title}</h3>
                </div>
                <div className="lv-feature-body"><p>{f.desc}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLANS (approved pricing-card design, not the live price-less table) ── */}
      <LearnovaPricingCards />

      {/* ── WHY ENTERPRISES CHOOSE KOENIG ────────────────────────── */}
      <section className="lv-proof" id="why">
        <div className="container">
          <div className="lv-section-head lv-proof-head">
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
      </section>

      {/* ── REQUEST INFO FORM ────────────────────────────────────── */}
      <section className="lv-contact" id="request">
        <div className="container">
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
            <InquiryForm formType={formType} setFormType={setFormType} />
          </div>
        </div>
      </section>
    </div>
  )
}
