export type CourseLevel = 'fund' | 'assoc' | 'expert'

export interface NewCourse {
  code: string
  title: string
  href: string
  vendor: string
  technology: string
  level: CourseLevel
  days: number
  format: string
  price: string
  seats: number
  rating: number
  enrolled: string
  addedDaysAgo: number
  hot: boolean
}

type CourseSeed = Omit<NewCourse, 'seats' | 'rating' | 'enrolled' | 'addedDaysAgo' | 'hot' | 'href'> & {
  hot?: boolean
  href?: string
}

/* Placeholder "recently added" catalog — real course additions to be supplied by the dev team */
const SEEDS: CourseSeed[] = [
  // Cloud
  { code: 'AZ-104', title: 'Microsoft Azure Administrator', vendor: 'Microsoft', technology: 'Cloud', level: 'assoc', days: 5, format: 'Classroom', price: 'INR 45,000', hot: true, href: '/courses/az-104' },
  { code: 'AZ-900', title: 'Microsoft Azure Fundamentals', vendor: 'Microsoft', technology: 'Cloud', level: 'fund', days: 1, format: 'Live Online', price: 'INR 12,000' },
  { code: 'AZ-305', title: 'Designing Microsoft Azure Infrastructure Solutions', vendor: 'Microsoft', technology: 'Cloud', level: 'expert', days: 4, format: 'Live Online', price: 'INR 55,000' },
  { code: 'AZ-204', title: 'Developing Solutions for Microsoft Azure', vendor: 'Microsoft', technology: 'Cloud', level: 'assoc', days: 4, format: 'Classroom', price: 'INR 48,000' },
  { code: 'AZ-400', title: 'Designing and Implementing Microsoft DevOps Solutions', vendor: 'Microsoft', technology: 'Cloud', level: 'expert', days: 4, format: 'Live Online', price: 'INR 52,000' },
  // Security
  { code: 'AZ-500', title: 'Microsoft Azure Security Technologies', vendor: 'Microsoft', technology: 'Security', level: 'expert', days: 4, format: 'Classroom', price: 'INR 50,000' },
  { code: 'SC-200', title: 'Microsoft Security Operations Analyst', vendor: 'Microsoft', technology: 'Security', level: 'assoc', days: 4, format: 'Live Online', price: 'INR 46,000' },
  { code: 'SC-300', title: 'Microsoft Identity and Access Administrator', vendor: 'Microsoft', technology: 'Security', level: 'assoc', days: 4, format: 'Live Online', price: 'INR 44,000' },
  { code: 'SC-400', title: 'Microsoft Information Protection Administrator', vendor: 'Microsoft', technology: 'Security', level: 'assoc', days: 3, format: 'Self-Paced', price: 'INR 38,000' },
  // Data & AI
  { code: 'AI-102', title: 'Designing and Implementing a Microsoft Azure AI Solution', vendor: 'Microsoft', technology: 'Data & AI', level: 'assoc', days: 4, format: 'Live Online', price: 'INR 50,000', hot: true },
  { code: 'AI-900', title: 'Microsoft Azure AI Fundamentals', vendor: 'Microsoft', technology: 'Data & AI', level: 'fund', days: 1, format: 'Self-Paced', price: 'INR 12,000' },
  { code: 'DP-600', title: 'Microsoft Fabric Analytics Engineer', vendor: 'Microsoft', technology: 'Data & AI', level: 'assoc', days: 4, format: 'Live Online', price: 'INR 48,000' },
  { code: 'DP-900', title: 'Microsoft Azure Data Fundamentals', vendor: 'Microsoft', technology: 'Data & AI', level: 'fund', days: 1, format: 'Self-Paced', price: 'INR 12,000' },
  { code: 'DP-203', title: 'Data Engineering on Microsoft Azure', vendor: 'Microsoft', technology: 'Data & AI', level: 'assoc', days: 4, format: 'Classroom', price: 'INR 50,000' },
  { code: 'PL-300', title: 'Microsoft Power BI Data Analyst', vendor: 'Microsoft', technology: 'Data & AI', level: 'assoc', days: 3, format: 'Classroom', price: 'INR 35,000', hot: true },
  { code: 'PL-900', title: 'Microsoft Power Platform Fundamentals', vendor: 'Microsoft', technology: 'Data & AI', level: 'fund', days: 1, format: 'Self-Paced', price: 'INR 10,000' },
  { code: 'PL-400', title: 'Microsoft Power Platform Developer', vendor: 'Microsoft', technology: 'Data & AI', level: 'expert', days: 4, format: 'Live Online', price: 'INR 46,000' },
  { code: 'PBI-DIAD', title: 'Power BI Dashboard in a Day', vendor: 'Microsoft', technology: 'Data & AI', level: 'fund', days: 1, format: 'Classroom', price: 'Free' },
  // Productivity
  { code: 'MS-900', title: 'Microsoft 365 Fundamentals', vendor: 'Microsoft', technology: 'Productivity', level: 'fund', days: 1, format: 'Self-Paced', price: 'INR 10,000' },
  { code: 'MS-102', title: 'Microsoft 365 Administrator', vendor: 'Microsoft', technology: 'Productivity', level: 'assoc', days: 4, format: 'Live Online', price: 'INR 42,000' },
  { code: 'MD-102', title: 'Endpoint Administrator', vendor: 'Microsoft', technology: 'Productivity', level: 'assoc', days: 4, format: 'Classroom', price: 'INR 40,000' },
  { code: 'DW-101', title: 'Copilot for Microsoft 365 Deployment Workshop', vendor: 'Microsoft', technology: 'Productivity', level: 'assoc', days: 1, format: 'Live Online', price: 'INR 18,000', hot: true },
  { code: 'AIAD', title: 'App in a Day', vendor: 'Microsoft', technology: 'Productivity', level: 'fund', days: 1, format: 'Classroom', price: 'Free' },
  { code: 'AUIAD', title: 'Automation in a Day', vendor: 'Microsoft', technology: 'Productivity', level: 'fund', days: 1, format: 'Classroom', price: 'Free' },
  { code: 'MS-700', title: 'Managing Microsoft Teams', vendor: 'Microsoft', technology: 'Productivity', level: 'assoc', days: 3, format: 'Self-Paced', price: 'INR 30,000' },
  // Koenig Original
  { code: 'GEN-AI', title: 'Generative AI Specialty', vendor: 'Koenig Original', technology: 'Data & AI', level: 'expert', days: 3, format: 'Live Online', price: 'INR 55,000', hot: true },
  { code: 'M365-EXO', title: 'Microsoft 365 for Exchange Online Administrators', vendor: 'Koenig Original', technology: 'Productivity', level: 'assoc', days: 3, format: 'Classroom', price: 'INR 32,000' },
  { code: 'DP600-PREP', title: 'DP-600 Exam Prep', vendor: 'Koenig Original', technology: 'Data & AI', level: 'assoc', days: 1, format: 'Self-Paced', price: 'INR 15,000' },
]

const ENROLLED = ['320+', '280+', '245+', '210+', '185+', '160+', '140+', '120+', '95+', '80+', '60+', '45+']
const RATINGS = [4.9, 4.8, 4.8, 4.7, 4.9, 4.7]
const SEATS = [2, 9, 6, 4, 11, 5, 3, 8, 7, 1]

export const NEW_COURSES: NewCourse[] = SEEDS.map((s, i) => ({
  ...s,
  href: s.href ?? '/corporate-it-training-courses',
  seats: SEATS[i % SEATS.length],
  rating: RATINGS[i % RATINGS.length],
  enrolled: ENROLLED[i % ENROLLED.length],
  addedDaysAgo: ((i * 3) % 28) + 1,
  hot: !!s.hot,
}))

export const TECH_ORDER = ['Data & AI', 'Productivity', 'Cloud', 'Security']

export const LEVEL_ORDER: CourseLevel[] = ['fund', 'assoc', 'expert']
export const LEVEL_LABEL: Record<CourseLevel, string> = { fund: 'Beginner', assoc: 'Intermediate', expert: 'Advanced' }

export const DURATION_OPTS = [
  { key: '4', label: '4 hrs', sub: '½ day' },
  { key: '8', label: '8 hrs', sub: '1 day' },
  { key: '16', label: '16 hrs', sub: '2 days' },
  { key: '24', label: '24 hrs', sub: '3 days' },
  { key: '32', label: '32 hrs', sub: '4 days' },
  { key: 'more', label: 'More', sub: '5+ days' },
]

export function durationBucket(days: number): string {
  const hrs = days * 8
  if (hrs <= 4) return '4'
  if (hrs <= 8) return '8'
  if (hrs <= 16) return '16'
  if (hrs <= 24) return '24'
  if (hrs <= 32) return '32'
  return 'more'
}

export function parsePrice(price: string): number {
  if (/free/i.test(price)) return 0
  const digits = price.replace(/[^0-9]/g, '')
  return digits ? parseInt(digits, 10) : 0
}
