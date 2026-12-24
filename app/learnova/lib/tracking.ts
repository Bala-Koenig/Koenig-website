/* ── dataLayer tracking hooks (no analytics IDs here) ───────────────
   The team plugs in GA4/GTM/etc. by reading window.dataLayer events,
   or by replacing pushEvent's body with their own SDK call. */

declare global {
  interface Window { dataLayer?: unknown[] }
}

export function pushEvent(event: string, payload: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...payload })
}

/** Tracks 25/50/75/100% watch-through once each, per <video> element. */
export function attachVideoProgressTracking(video: HTMLVideoElement, clipId: string) {
  const fired = new Set<number>()
  const thresholds = [25, 50, 75, 100]
  const onTimeUpdate = () => {
    if (!video.duration) return
    const pct = (video.currentTime / video.duration) * 100
    for (const t of thresholds) {
      if (pct >= t && !fired.has(t)) {
        fired.add(t)
        pushEvent(t === 100 ? 'video_complete' : `video_${t}`, { clip_id: clipId })
      }
    }
  }
  video.addEventListener('timeupdate', onTimeUpdate)
  return () => video.removeEventListener('timeupdate', onTimeUpdate)
}
