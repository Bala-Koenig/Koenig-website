'use client'
import { useState } from 'react'
import { pushEvent } from '../lib/tracking'

type CallPref = 'now' | 'schedule' | 'email'

interface InquiryFormProps {
  /** Prefills the message box, e.g. "I'd like a demo of the Advantage plan." */
  defaultMessage?: string
  /** Where this form instance is rendered — for the demo_cta_click/form_submit_attempt payload. */
  location: string
}

export function InquiryForm({ defaultMessage = "I'd like a free demo of LearNova.", location }: InquiryFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [trainees, setTrainees] = useState('')
  const [message, setMessage] = useState(defaultMessage)
  const [callPref, setCallPref] = useState<CallPref>('now')
  const [scheduleAt, setScheduleAt] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const inputCls = 'w-full rounded-[9px] px-3 text-sm outline-none placeholder:text-[#8aa0ab] transition-colors'
  const inputSty = { background: '#fbfdfe', border: '1px solid #d9e5eb', color: '#213e4d', height: 44 }
  const errSty = { border: '1px solid #dc2626' }
  const labelCls = 'block text-[11.5px] font-extrabold mb-1.5'
  const labelSty = { color: '#2c4958' }

  const validate = () => {
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Full name is required.'
    if (!email.trim()) next.email = 'Business email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.'
    if (callPref === 'schedule' && !scheduleAt) next.scheduleAt = 'Pick a date and time.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    pushEvent('form_submit_attempt', { location })
    if (!validate()) return
    // Preview only: no backend wired up yet. Replace this block with the real
    // submit handler (API call / CRM webhook) when the team connects one.
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-[10px] px-5 py-6 text-center" style={{ background: '#f0faf4', border: '1px solid #c8ecd4' }}>
        <p className="font-extrabold text-[15px]" style={{ color: '#1a5c34' }}>Preview only: your request has not been sent.</p>
        <p className="mt-1.5 text-[13px]" style={{ color: '#3a6b4a' }}>This form isn&apos;t wired to a backend yet — connect the submit handler to send real requests.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div>
          <label className={labelCls} style={labelSty}>Full Name <span style={{ color: '#dc2626' }}>*</span></label>
          <input className={inputCls} style={errors.name ? { ...inputSty, ...errSty } : inputSty} placeholder="John Smith" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1 text-[11px]" style={{ color: '#dc2626' }}>{errors.name}</p>}
        </div>
        <div>
          <label className={labelCls} style={labelSty}>Business Email <span style={{ color: '#dc2626' }}>*</span></label>
          <input className={inputCls} style={errors.email ? { ...inputSty, ...errSty } : inputSty} type="email" placeholder="john@company.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1 text-[11px]" style={{ color: '#dc2626' }}>{errors.email}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div><label className={labelCls} style={labelSty}>Company Name</label><input className={inputCls} style={inputSty} placeholder="e.g. Acme Corp" value={company} onChange={(e) => setCompany(e.target.value)} /></div>
        <div><label className={labelCls} style={labelSty}>Phone</label><input className={inputCls} style={inputSty} type="tel" placeholder="+00 000 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      </div>

      <div className="mb-3">
        <label className={labelCls} style={labelSty}>When should we call you?</label>
        <div className="flex flex-wrap gap-2">
          {([['now', 'Call me now'], ['schedule', 'Pick a time'], ['email', 'Email me instead']] as [CallPref, string][]).map(([val, lbl]) => (
            <button
              key={val} type="button" onClick={() => setCallPref(val)}
              className="rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-colors"
              style={callPref === val ? { background: '#0694D1', color: '#fff', border: '1px solid #0694D1' } : { background: '#fff', color: '#2c4958', border: '1px solid #d9e5eb' }}
              aria-pressed={callPref === val}
            >
              {lbl}
            </button>
          ))}
        </div>
        {callPref === 'schedule' && (
          <div className="mt-2">
            <input
              type="datetime-local" className={inputCls}
              style={errors.scheduleAt ? { ...inputSty, ...errSty } : inputSty}
              value={scheduleAt} onChange={(e) => setScheduleAt(e.target.value)}
              aria-label="Pick a date and time for the call"
            />
            {errors.scheduleAt && <p className="mt-1 text-[11px]" style={{ color: '#dc2626' }}>{errors.scheduleAt}</p>}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div><label className={labelCls} style={labelSty}>Number of Trainees</label><input className={inputCls} style={inputSty} placeholder="e.g. 500" value={trainees} onChange={(e) => setTrainees(e.target.value)} /></div>
      </div>
      <div className="mb-4">
        <label className={labelCls} style={labelSty}>Tell us about your learners and what you want the LMS to do</label>
        <textarea className={`${inputCls} resize-none`} style={{ ...inputSty, height: 78, padding: '11px 12px' }} rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      <p className="text-center text-[12px] mb-3" style={{ color: '#5c7786' }}>30-minute walkthrough. We reply within 1 business day.</p>

      <div className="flex justify-center mb-4">
        <div className="inline-flex items-center gap-3 rounded-xl px-5 py-3" style={{ background: '#f7fbfd', border: '1px solid #e2eaee' }}>
          <input type="checkbox" className="w-4 h-4" style={{ accentColor: '#0694D1' }} />
          <span className="text-sm" style={{ color: '#2c4958' }}>I&apos;m not a robot</span>
          <div className="ml-4 text-right"><p className="text-[9px] font-bold" style={{ color: '#0694D1' }}>reCAPTCHA</p><p className="text-[8px]" style={{ color: '#8aa0ab' }}>Privacy · Terms</p></div>
        </div>
      </div>
      <button type="submit" className="block w-full rounded-[10px] text-[14.5px] font-extrabold text-white transition-transform hover:-translate-y-0.5" style={{ height: 50, background: '#0694D1', boxShadow: '0 10px 24px rgba(6,148,209,.2)' }}>
        Submit
      </button>
    </form>
  )
}
