/* ── LearNova demo-video clip registry ──────────────────────────────
   Single source of truth for every product clip used on the page.
   Cut from Learnova_Product_Demo.mp4 (1920x1080/30fps/h264+aac, 20:00.5)
   into /public/videos/learnova/<id>.{mp4,jpg}. If the source video is
   ever re-cut, update src/poster/durationSec/sizeBytes here to match —
   this is the only place the rest of the page reads clip info from.

   Ranges that were AVOIDED when cutting (confirmed sensitive):
     03:15–03:45 (visible default password), 16:00–16:20 (real learner name),
     and plain chapter-card / admin-setup screens ~02:45–06:00 (except the
     P1/P2 branding + SSO ranges below, which were hand-picked to avoid them). */

export interface SourceRange { start: string; end: string }

export interface Clip {
  id: string
  title: string
  section: string
  /** One range, or several for a stitched clip (played back-to-back). */
  source: SourceRange[]
  /** Set once the real file has been cut and placed in /public/videos/learnova/. */
  src: string | null
  poster: string | null
  durationSec: number | null
  sizeBytes: number | null
  /** Keep audio for this clip only if Step 1 (volumedetect) finds narration. */
  keepAudioIfNarrated?: boolean
}

/* Timestamps below are the VERIFIED cuts (confirmed by extracting the first/last
   frame of every range against the real source video) — not the spec's original
   nominal numbers. Several needed a bigger nudge than the spec's "+/-2s" estimate;
   each deviation is noted inline. See LEARNOVA-CLIPS-REPORT.md for the full list. */
export const CLIPS: Clip[] = [
  // Hero reel — stitched, muted loop. Short (10s) teaser cuts, deliberately NOT full-length
  // duplicates of B5/S5/R1 below — avoids showing visitors the same footage twice.
  { id: 'A', title: 'Hero reel (AI learning path → skill-gap heatmap → ROI report)', section: 'hero',
    source: [
      { start: '12:36', end: '12:46' }, // AI learning path (corrected from 12:30 — 12:30–12:35 is still the Course Catalog screen)
      { start: '11:00', end: '11:10' }, // Skill-gap heatmap
      { start: '19:02', end: '19:12' }, // ROI report
    ], src: '/videos/learnova/A.mp4', poster: '/videos/learnova/A.jpg', durationSec: 30, sizeBytes: 2811997 },

  // Skills-first cycle tabs
  { id: 'S1', title: 'Pre-training assessment', section: 'cycle-assess', source: [{ start: '09:07', end: '09:35' }], src: '/videos/learnova/S1.mp4', poster: '/videos/learnova/S1.jpg', durationSec: 28, sizeBytes: 2425783 },
  { id: 'S2', title: 'Skill map (biggest gap, strongest skill)', section: 'cycle-map', source: [{ start: '09:45', end: '10:10' }], src: '/videos/learnova/S2.mp4', poster: '/videos/learnova/S2.jpg', durationSec: 25, sizeBytes: 1970899 },
  { id: 'S3', title: 'Cohorts and suggested paths', section: 'cycle-learn', source: [{ start: '10:15', end: '10:50' }], src: '/videos/learnova/S3.mp4', poster: '/videos/learnova/S3.jpg', durationSec: 35, sizeBytes: 3314403 },
  { id: 'S4', title: 'Capstone project and expert review', section: 'cycle-validate', source: [{ start: '15:30', end: '15:55' }], src: '/videos/learnova/S4.mp4', poster: '/videos/learnova/S4.jpg', durationSec: 25, sizeBytes: 2175283 },
  { id: 'S5', title: 'Skill-gap heatmap and sponsor report', section: 'cycle-measure', source: [{ start: '11:00', end: '11:25' }], src: '/videos/learnova/S5.mp4', poster: '/videos/learnova/S5.jpg', durationSec: 25, sizeBytes: 1979691 },

  // What makes it different — AI tabbed block
  { id: 'B1', title: 'AI Course Builder', section: 'different-ai', source: [{ start: '06:12', end: '07:05' }], src: '/videos/learnova/B1.mp4', poster: '/videos/learnova/B1.jpg', durationSec: 53, sizeBytes: 4388939 },
  { id: 'B2', title: 'AI Quiz', section: 'different-ai', source: [{ start: '07:10', end: '07:40' }], src: '/videos/learnova/B2.mp4', poster: '/videos/learnova/B2.jpg', durationSec: 30, sizeBytes: 2729062 },
  { id: 'B3', title: 'AI Video', section: 'different-ai', source: [{ start: '07:46', end: '08:12' }], src: '/videos/learnova/B3.mp4', poster: '/videos/learnova/B3.jpg', durationSec: 26, sizeBytes: 2351995 },
  { id: 'B4', title: 'Translation (40+ languages)', section: 'different-ai', source: [{ start: '08:15', end: '08:44' }], src: '/videos/learnova/B4.mp4', poster: '/videos/learnova/B4.jpg', durationSec: 29, sizeBytes: 2759336 },
  // start corrected 12:30→12:36 (12:30-12:35 was still the Course Catalog screen, same as L1 — caused
  // visible duplicate footage between the AI card and the Library card); nominal end 13:20 ran into the
  // next ("My Learning") screen by ~13:15 — trimmed to 13:10
  { id: 'B5', title: 'AI Learning Path', section: 'different-ai', source: [{ start: '12:36', end: '13:10' }], src: '/videos/learnova/B5.mp4', poster: '/videos/learnova/B5.jpg', durationSec: 34, sizeBytes: 3004203 },
  // nominal end 14:45 had already cut to "Discussion Forums" by 14:40 — trimmed to 14:36
  { id: 'B6', title: 'AI Assistant', section: 'different-ai', source: [{ start: '13:55', end: '14:36' }], src: '/videos/learnova/B6.mp4', poster: '/videos/learnova/B6.jpg', durationSec: 41, sizeBytes: 3542434 },

  // What makes it different — engaging experience
  { id: 'E1', title: 'Points, streaks, leaderboard', section: 'different-engage', source: [{ start: '15:00', end: '15:25' }], src: '/videos/learnova/E1.mp4', poster: '/videos/learnova/E1.jpg', durationSec: 25, sizeBytes: 1679331 },
  // nominal 16:25-16:42 was still on the "Profile" screen — the phone mockups only appear ~16:30, shifted to 16:30-16:47
  { id: 'E2', title: 'Mobile view', section: 'different-engage', source: [{ start: '16:30', end: '16:47' }], src: '/videos/learnova/E2.mp4', poster: '/videos/learnova/E2.jpg', durationSec: 17, sizeBytes: 1221995 },

  // What makes it different — enterprise platform
  // nominal 01:25-01:55 started 1 early (still "Admin Dashboard") — shifted to 01:29-01:58
  { id: 'P1', title: 'White-label branding with live preview', section: 'different-enterprise', source: [{ start: '01:29', end: '01:58' }], src: '/videos/learnova/P1.mp4', poster: '/videos/learnova/P1.jpg', durationSec: 29, sizeBytes: 2029019 },
  // nominal start 02:00 was still branding content (language/certificate fields) — shifted to 02:04
  { id: 'P2', title: 'Single sign-on (SSO)', section: 'different-enterprise', source: [{ start: '02:04', end: '02:45' }], src: '/videos/learnova/P2.mp4', poster: '/videos/learnova/P2.jpg', durationSec: 41, sizeBytes: 3062975 },

  // What makes it different — content library
  { id: 'L1', title: 'Course catalog', section: 'different-library', source: [{ start: '12:00', end: '12:25' }], src: '/videos/learnova/L1.mp4', poster: '/videos/learnova/L1.jpg', durationSec: 25, sizeBytes: 2005844 },

  // What makes it different — customer success
  // trimmed 2s off the nominal end for a safer margin before "Capstone Reviews"
  { id: 'C1', title: 'Automated email sequences', section: 'different-success', source: [{ start: '17:05', end: '17:38' }], src: '/videos/learnova/C1.mp4', poster: '/videos/learnova/C1.jpg', durationSec: 33, sizeBytes: 2264930 },

  // Proof
  // trimmed 2s off the nominal end — the "One platform. Every learner." outro card starts right at 19:40
  { id: 'R1', title: 'Reports and ROI report', section: 'proof', source: [{ start: '18:30', end: '19:38' }], src: '/videos/learnova/R1.mp4', poster: '/videos/learnova/R1.jpg', durationSec: 68, sizeBytes: 5048550 },

  // Full tour — stitched, chapters below (same verified ranges as the clips above)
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
    ], src: '/videos/learnova/T.mp4', poster: '/videos/learnova/T.jpg', durationSec: 324, sizeBytes: 32458731 },
]

/* Computed from the cumulative duration of each stitched segment above
   (10 + 29 + 28 + 35 + 25 + 53 + 40 + 41 + 25 + 38 = 324s total). */
export const TOUR_CHAPTERS = [
  { label: 'Setup & branding', atSec: 0 },
  { label: 'Assess', atSec: 39 },
  { label: 'Map & cohort', atSec: 67 },
  { label: 'AI content', atSec: 127 },
  { label: 'AI learning path & assistant', atSec: 180 },
  { label: 'Engage', atSec: 261 },
  { label: 'Prove ROI', atSec: 286 },
] as const

export function getClip(id: string): Clip | undefined {
  return CLIPS.find(c => c.id === id)
}
