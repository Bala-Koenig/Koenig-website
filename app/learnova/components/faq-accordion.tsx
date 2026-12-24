'use client'
import { useState } from 'react'

const FAQS: { q: string; a: string }[] = [
  { q: 'How long does set-up take?', a: '[Confirm with product team] — setup time depends on how much branding, content migration, and SSO configuration your organization needs.' },
  { q: 'Does it support SSO?', a: 'Yes. SSO/SAML single sign-on (Microsoft Entra ID, Okta, Google Workspace, or other SAML providers) is included on the Impact plan.' },
  { q: 'Where is our data hosted?', a: '[Confirm with product team] — ask your Koenig contact for current hosting region and data-residency details.' },
  { q: 'Can we bring our own SCORM/xAPI content?', a: 'Yes. Content hosting and import for SCORM, xAPI, video, and PDF is included on every plan.' },
  { q: 'What does "usage billed separately" mean for AI features?', a: 'AI content creation, translation, and the AI tutor are metered on top of your plan price based on how much you use them. [Confirm with product team] for exact rates and any included allowance.' },
  { q: 'Is there a free trial?', a: '[Confirm with product team] — ask about a trial or sandbox environment when you book your demo.' },
  { q: 'What happens in the demo?', a: "It's a 30-minute walkthrough tailored to your team — we'll look at your learners, your goals for the LMS, and show the parts of LearNova most relevant to you." },
  { q: 'Can we customise features beyond the plans?', a: 'Yes — use "Build Your Own Plan" below to select exactly the features your organization needs and we’ll price it for you.' },
]

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <div className="lv-faq-list">
      {FAQS.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={item.q} className="lv-faq-item">
            <button
              type="button"
              className="lv-faq-q"
              aria-expanded={isOpen}
              aria-controls={`lv-faq-panel-${i}`}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              <span>{item.q}</span>
              <svg className={`lv-faq-chev${isOpen ? ' is-open' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <div id={`lv-faq-panel-${i}`} className="lv-faq-a" role="region" style={{ maxHeight: isOpen ? 240 : 0 }}>
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
