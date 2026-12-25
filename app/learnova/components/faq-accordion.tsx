'use client'
import { useState } from 'react'

const FAQS: { q: string; a: string }[] = [
  { q: 'Does it support SSO?', a: 'Yes. SSO/SAML single sign-on (Microsoft Entra ID, Okta, Google Workspace or other SAML providers) is available in the Impact plan and in the Custom plan.' },
  { q: 'Can we bring our own SCORM/xAPI content?', a: 'Yes. Content hosting and import for SCORM, xAPI, video and PDF is included on every plan.' },
  { q: 'What does "usage billed separately" mean for AI features?', a: 'AI content creation, translation, AI quizzes and the AI tutor are billed separately, based on how much you use them, on top of your plan price.' },
  { q: 'Is there a free trial?', a: 'Yes. A 15-day free trial is available.' },
  { q: 'What happens in the demo?', a: "It's a 30-minute walkthrough tailored to your team — we'll look at your learners, your goals for the LMS, and show the parts of LearNova most relevant to you." },
  { q: 'Can we customise features beyond the plans?', a: 'Yes. Choose the Custom plan ("Build Your Own Plan") in the plans section above to select exactly the features your organization needs, including features not listed, and we will price it for you.' },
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
