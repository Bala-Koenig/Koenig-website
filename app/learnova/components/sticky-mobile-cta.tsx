'use client'
import { useDemoModal } from './demo-modal'

export function StickyMobileCta() {
  const { open } = useDemoModal()
  return (
    <div className="lv-sticky-cta">
      <button type="button" className="lv-cta lv-cta-primary" style={{ width: '100%' }} onClick={() => open({ location: 'sticky_mobile' })}>
        Book a Free Demo
      </button>
    </div>
  )
}
