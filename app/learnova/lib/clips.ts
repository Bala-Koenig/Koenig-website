/* ── LearNova demo-video clip registry ──────────────────────────────
   Only the full platform tour remains on this page (every other
   per-feature clip was cut after the v4 redesign — see git history
   for the removed clip ranges if they're ever needed again). */

export interface SourceRange { start: string; end: string }

export interface Clip {
  id: string
  title: string
  section: string
  source: SourceRange[]
  src: string | null
  poster: string | null
  durationSec: number | null
  sizeBytes: number | null
  keepAudioIfNarrated?: boolean
}

export const CLIPS: Clip[] = [
  { id: 'T', title: 'Full platform tour', section: 'tour', keepAudioIfNarrated: true,
    source: [
      { start: '00:00', end: '00:10' }, // Intro
      { start: '01:29', end: '01:58' }, // Branding
      { start: '09:07', end: '09:35' }, // Assessment
      { start: '10:15', end: '10:50' }, // Cohorts
      { start: '11:00', end: '11:25' }, // Skill gaps
      { start: '06:12', end: '07:05' }, // Course builder
      { start: '12:30', end: '13:10' }, // AI path
      { start: '13:55', end: '14:36' }, // AI assistant
      { start: '15:00', end: '15:25' }, // Engagement
      { start: '19:00', end: '19:38' }, // ROI
    ], src: '/videos/learnova/T.mp4', poster: '/videos/learnova/T.jpg', durationSec: 543, sizeBytes: 48256124 },
]

export const TOUR_DURATION_SEC = 542.7

export const TOUR_CHAPTERS = [
  { label: 'Setup & branding', atSec: 12.7 },
  { label: 'Assess', atSec: 58.8 },
  { label: 'Map & cohort', atSec: 126.2 },
  { label: 'AI content', atSec: 173.4 },
  { label: 'AI learning path & assistant', atSec: 276.8 },
  { label: 'Engage', atSec: 362.7 },
  { label: 'Prove ROI', atSec: 415.8 },
] as const

export function getClip(id: string): Clip | undefined {
  return CLIPS.find(c => c.id === id)
}
