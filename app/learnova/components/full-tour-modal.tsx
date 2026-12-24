'use client'
import { createContext, useContext, useRef, useState } from 'react'
import { getClip, TOUR_CHAPTERS } from '../lib/clips'
import { useModalBehavior, useFocusTrap } from './use-modal-behavior'
import { pushEvent } from '../lib/tracking'

const FullTourContext = createContext<{ open: () => void } | null>(null)

export function useFullTourModal() {
  const ctx = useContext(FullTourContext)
  if (!ctx) throw new Error('useFullTourModal must be used inside <FullTourModalProvider>')
  return ctx
}

export function FullTourModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const clip = getClip('T')

  const open = () => { pushEvent('tour_open', {}); setOpen(true) }
  const close = () => setOpen(false)

  useModalBehavior(isOpen, close)
  useFocusTrap(dialogRef, isOpen)

  const seekTo = (atSec: number) => {
    if (videoRef.current) { videoRef.current.currentTime = atSec; videoRef.current.play().catch(() => {}) }
  }

  return (
    <FullTourContext.Provider value={{ open }}>
      {children}
      {isOpen && clip && (
        <div className="lv-modal-overlay" role="presentation" onClick={close}>
          <div ref={dialogRef} className="lv-tour-dialog" role="dialog" aria-modal="true" aria-labelledby="lv-tour-title" onClick={(e) => e.stopPropagation()}>
            <div className="lv-modal-head">
              <h2 id="lv-tour-title" className="lv-modal-title">See the whole platform in about 5 minutes</h2>
              <button type="button" className="lv-modal-close" aria-label="Close" onClick={close}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="lv-tour-body">
              {clip.src ? (
                <video ref={videoRef} className="lv-tour-video" src={clip.src} poster={clip.poster ?? undefined} controls playsInline aria-label={clip.title} />
              ) : (
                <div className="lv-clip-placeholder" style={{ aspectRatio: '16/9' }} role="img" aria-label="Full tour video coming soon">
                  <span className="lv-clip-placeholder-title">{clip.title}</span>
                  <span className="lv-clip-placeholder-sub">Video coming soon</span>
                </div>
              )}
              <p className="lv-clip-caption">Burned-in captions throughout — watch muted or with sound.</p>
              <div className="lv-tour-chapters" role="list" aria-label="Tour chapters">
                {TOUR_CHAPTERS.map((c) => (
                  <button key={c.label} type="button" role="listitem" className="lv-tour-chapter" onClick={() => seekTo(c.atSec)} disabled={!clip.src}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </FullTourContext.Provider>
  )
}
