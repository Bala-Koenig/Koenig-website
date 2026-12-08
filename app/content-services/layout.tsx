import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'E-learning Content Development Services | Koenig Solutions',
  description:
    'Custom e-learning content development — interactive e-learning modules, SCORM courses and training videos — built for your LMS or delivered as ready-to-use video, interactive web (HTML5) and document files.',
}

export default function ContentServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
