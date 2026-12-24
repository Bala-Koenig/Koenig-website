'use client'
import { createContext, useContext, useRef, useState } from 'react'
import { InquiryForm } from './inquiry-form'
import { useModalBehavior, useFocusTrap } from './use-modal-behavior'
import { pushEvent } from '../lib/tracking'

interface OpenOpts { location: string; message?: string }
const DemoModalContext = createContext<{ open: (opts: OpenOpts) => void } | null>(null)

export function useDemoModal() {
  const ctx = useContext(DemoModalContext)
  if (!ctx) throw new Error('useDemoModal must be used inside <DemoModalProvider>')
  return ctx
}

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OpenOpts | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const open = (opts: OpenOpts) => {
    pushEvent('demo_cta_click', { location: opts.location })
    pushEvent('form_open', { location: opts.location })
    setState(opts)
  }
  const close = () => setState(null)

  useModalBehavior(!!state, close)
  useFocusTrap(dialogRef, !!state)

  return (
    <DemoModalContext.Provider value={{ open }}>
      {children}
      {state && (
        <div className="lv-modal-overlay" role="presentation" onClick={close}>
          <div
            ref={dialogRef}
            className="lv-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lv-demo-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lv-modal-head">
              <h2 id="lv-demo-modal-title" className="lv-modal-title">Book a Free Demo of LearNova</h2>
              <button type="button" className="lv-modal-close" aria-label="Close" onClick={close}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="lv-modal-body">
              <InquiryForm location={state.location} defaultMessage={state.message} />
            </div>
          </div>
        </div>
      )}
    </DemoModalContext.Provider>
  )
}
