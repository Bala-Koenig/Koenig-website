/* ── "What Makes It Different" scroll-stack scene config ────────────
   Single source of truth for the six scenes: tile copy, tile side,
   and the image deck for each. Swap or reorder images/scenes here only
   — the component reads straight off this array. */

export interface SceneImage {
  /** Path under /public */
  src: string
  width: number
  height: number
  /** Shown in the card's title bar and the tile's "on screen now" caption. */
  cap: string
}

export interface Scene {
  title: string
  desc: string
  highlights: string[]
  /** Keys into the ICONS map in what-makes-it-different.tsx */
  icon: 'spark' | 'target' | 'users' | 'shield' | 'book' | 'handshake'
  side: 'left' | 'right'
  imgs: SceneImage[]
}

const BASE = '/images/learnova/wmid'

export const SCENES: Scene[] = [
  {
    title: 'AI-Powered Learning & Content',
    desc: 'AI-powered content creation, video generation from prompts and documents, an AI learner assistant, translation in 40+ languages, and AI-generated quizzes.',
    highlights: ['AI content creation from prompts or documents', 'AI-generated quizzes', 'Translation in 40+ languages', 'An AI learner assistant'],
    icon: 'spark',
    side: 'left',
    imgs: [
      { src: `${BASE}/ai-course-builder.webp`, width: 1600, height: 900, cap: 'AI Course Builder' },
      { src: `${BASE}/ai-quiz-generation.webp`, width: 1600, height: 900, cap: 'AI Quiz Generation' },
      { src: `${BASE}/ai-learner-assistant.webp`, width: 1600, height: 900, cap: 'AI Learner Assistant' },
    ],
  },
  {
    title: 'Skills Gap to Job-Ready Outcomes',
    desc: 'Pre-training skill assessment, role-based skill mapping and smart cohorting, with assessments and Capstones to validate skills.',
    highlights: ['Pre-training skill assessment', 'Role-based skill mapping and smart cohorting', 'Capstones that validate skills'],
    icon: 'target',
    side: 'right',
    imgs: [
      { src: `${BASE}/pre-training-assessment.webp`, width: 1600, height: 900, cap: 'Pre-training assessment' },
      { src: `${BASE}/role-mapped-skill-map.webp`, width: 1600, height: 900, cap: 'Role-mapped skill map' },
      { src: `${BASE}/gap-dashboard-sponsor-report.webp`, width: 1600, height: 900, cap: 'Skill-gap dashboard and sponsor report' },
    ],
  },
  {
    title: 'Engaging & Connected Learning Experience',
    desc: 'Learning people actually want to finish, with game-style rewards, live progress dashboards, and all your content in one place.',
    highlights: ['Points, streaks and leaderboards', 'Live progress dashboards', 'Works on mobile, even offline'],
    icon: 'users',
    side: 'left',
    imgs: [
      { src: `${BASE}/gamification.webp`, width: 1600, height: 900, cap: 'Points, streaks and leaderboards' },
      { src: `${BASE}/mobile-access.webp`, width: 1600, height: 900, cap: 'Learn on mobile, even offline' },
    ],
  },
  {
    title: 'Enterprise-Ready Platform & Security',
    desc: 'Role and permission management, enterprise-grade data security, custom branding and white labeling, and audit logs and activity tracking.',
    highlights: ['Custom branding and white-labeling', 'Single sign-on (SSO)', 'Role-based permissions and audit logs'],
    icon: 'shield',
    side: 'right',
    imgs: [
      { src: `${BASE}/sso-saml.webp`, width: 1600, height: 900, cap: 'Single sign-on (SSO / SAML)' },
      { src: `${BASE}/branding-white-label.webp`, width: 1600, height: 744, cap: 'White-label branding' },
      { src: `${BASE}/access-control.webp`, width: 1600, height: 717, cap: 'Access control and user limits' },
    ],
  },
  {
    title: 'Extensive Learning Content Library',
    desc: 'Ready-to-launch courses across compliance, soft skills, IT, and cloud, so learning can begin from day one.',
    highlights: ['Compliance, soft skills, IT and cloud courses', 'Bring your own SCORM/xAPI content', 'Ready to launch from day one'],
    icon: 'book',
    side: 'left',
    imgs: [
      { src: `${BASE}/content-import-scorm-xapi.webp`, width: 1600, height: 900, cap: 'SCORM, xAPI, video and PDF import' },
      { src: `${BASE}/course-library.webp`, width: 1600, height: 736, cap: 'Course library' },
    ],
  },
  {
    title: 'End-to-End Customer Success',
    desc: 'A dedicated success manager with you from setup to scale, training your admins and supporting you long after go-live.',
    highlights: ['Dedicated Customer Success Manager', 'Admin onboarding and training', 'Ongoing support after go-live'],
    icon: 'handshake',
    side: 'right',
    imgs: [
      { src: `${BASE}/email-sequences.webp`, width: 1600, height: 900, cap: 'Automated learner and manager emails' },
      { src: `${BASE}/roi-report-executive-readout.webp`, width: 1600, height: 900, cap: 'ROI report and executive readout' },
    ],
  },
]
