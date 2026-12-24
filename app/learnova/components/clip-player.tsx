'use client'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { getClip } from '../lib/clips'
import { attachVideoProgressTracking, pushEvent } from '../lib/tracking'
import { useFocusTrap, useModalBehavior } from './use-modal-behavior'

/* ── Ensures only one clip plays at a time across the whole page ── */
const ActiveClipContext = createContext<{
  activeRef: React.MutableRefObject<HTMLVideoElement | null>
  setActive: (el: HTMLVideoElement | null) => void
} | null>(null)

export function ActiveClipProvider({ children }: { children: React.ReactNode }) {
  const activeRef = useRef<HTMLVideoElement | null>(null)
  const setActive = (el: HTMLVideoElement | null) => {
    if (activeRef.current && activeRef.current !== el) activeRef.current.pause()
    activeRef.current = el
  }
  return <ActiveClipContext.Provider value={{ activeRef, setActive }}>{children}</ActiveClipContext.Provider>
}

function useActiveClip() {
  const ctx = useContext(ActiveClipContext)
  if (!ctx) throw new Error('ClipPlayer must be used inside <ActiveClipProvider>')
  return ctx
}

function PlayIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
  )
}
function CloseIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
  )
}

/* ── Single shared lightbox: every non-hero clip opens here instead of
   mounting its own inline <video>, so only one real video element exists
   on the page at a time (besides the muted hero loop). ── */
const ClipLightboxContext = createContext<{ open: (clipId: string, label?: string) => void } | null>(null)

export function useClipLightbox() {
  const ctx = useContext(ClipLightboxContext)
  if (!ctx) throw new Error('useClipLightbox must be used inside <ClipLightboxProvider>')
  return ctx
}

export function ClipLightboxProvider({ children }: { children: React.ReactNode }) {
  const { setActive } = useActiveClip()
  const [state, setState] = useState<{ clipId: string; label?: string } | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const close = () => setState(null)

  useModalBehavior(!!state, close)
  useFocusTrap(dialogRef, !!state)

  useEffect(() => {
    if (!state || !videoRef.current) return
    const video = videoRef.current
    setActive(video)
    pushEvent('video_play', { clip_id: state.clipId })
    const detach = attachVideoProgressTracking(video, state.clipId)
    return detach
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const clip = state ? getClip(state.clipId) : null

  return (
    <ClipLightboxContext.Provider value={{ open: (clipId, label) => setState({ clipId, label }) }}>
      {children}
      {state && clip && (
        <div className="lv-modal-overlay" onClick={close}>
          <div
            ref={dialogRef}
            className="lv-modal-dialog lv-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={state.label ?? clip.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lv-modal-head">
              <h3 className="lv-modal-title">{state.label ?? clip.title}</h3>
              <button type="button" className="lv-modal-close" onClick={close} aria-label="Close"><CloseIcon /></button>
            </div>
            <div className="lv-lightbox-body">
              {clip.src ? (
                <video
                  ref={videoRef}
                  className="lv-lightbox-video"
                  src={clip.src}
                  poster={clip.poster ?? undefined}
                  controls
                  autoPlay
                  playsInline
                  aria-label={clip.title}
                  title={clip.title}
                />
              ) : (
                <div className="lv-clip-placeholder" role="img" aria-label={`${clip.title} — video coming soon`}>
                  <span className="lv-clip-placeholder-icon"><PlayIcon size={26} /></span>
                  <span className="lv-clip-placeholder-title">{clip.title}</span>
                  <span className="lv-clip-placeholder-sub">Video coming soon</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </ClipLightboxContext.Provider>
  )
}

interface ClipPlayerProps {
  clipId: string
  /** Hero reel only: mounts immediately, autoplays muted+looped in place (no click needed). */
  eager?: boolean
  className?: string
  /** Fixed aspect box; defaults to 16:9. */
  aspect?: string
  /** Shown under the thumbnail for accessibility — required when there's no on-screen caption nearby. */
  visibleCaption?: string
}

/**
 * Renders a clip. The hero (`eager`) plays inline, muted and looped.
 * Every other clip renders as a static poster thumbnail — clicking it opens
 * the single shared lightbox rather than mounting another inline video, so
 * the page never shows more than one real video frame at a time.
 */
export function ClipPlayer({ clipId, eager = false, className = '', aspect = '16/9', visibleCaption }: ClipPlayerProps) {
  const clip = getClip(clipId)
  const { setActive } = useActiveClip()
  const { open } = useClipLightbox()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (!clip) return null

  const hasSrc = !!clip.src
  const label = visibleCaption ?? clip.title

  return (
    <div className={`lv-clip ${className}`} style={{ aspectRatio: aspect }}>
      {!hasSrc ? (
        <div className="lv-clip-placeholder" role="img" aria-label={`${clip.title} — video coming soon`}>
          <span className="lv-clip-placeholder-icon"><PlayIcon size={26} /></span>
          <span className="lv-clip-placeholder-title">{clip.title}</span>
          <span className="lv-clip-placeholder-sub">Video coming soon</span>
        </div>
      ) : eager && reducedMotion ? (
        <img src={clip.poster ?? undefined} alt={clip.title} className="lv-clip-poster-img" />
      ) : eager ? (
        <video
          ref={videoRef}
          className="lv-clip-video"
          src={clip.src ?? undefined}
          poster={clip.poster ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={clip.title}
          title={clip.title}
          onPlay={() => { setActive(videoRef.current); pushEvent('video_play', { clip_id: clipId }) }}
        />
      ) : (
        <button
          type="button"
          className="lv-clip-poster-btn"
          onClick={() => open(clipId, label)}
          aria-label={`Play: ${label}`}
        >
          {clip.poster && <img src={clip.poster} alt="" className="lv-clip-poster-img" loading="lazy" />}
          <span className="lv-clip-play-badge"><PlayIcon /></span>
        </button>
      )}
      {visibleCaption && <p className="lv-clip-caption">{visibleCaption}</p>}
    </div>
  )
}
