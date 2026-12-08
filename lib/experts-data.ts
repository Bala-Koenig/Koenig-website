export const DUMMY_AVATARS = [
  '/images/experts/expert-01.png',
  '/images/experts/expert-02.png',
  '/images/experts/expert-03.png',
  '/images/experts/expert-04.png',
  '/images/headshots/headshot-1.webp',
  '/images/headshots/headshot-2.webp',
  '/images/headshots/headshot-3.webp',
  '/images/headshots/headshot-4.png',
  '/images/headshots/headshot-5.webp',
]

export interface Expert {
  slug: string
  name: string
  role: string
  experienceYears: number
  bio: string
  linkedin: string
}

export type CourseTier = 'fund' | 'assoc' | 'expert'

export interface RelevantCourse {
  title: string
  code: string
  href: string
  vendor: string
  tech: string
  days: number
  rating: number
  enrolled: string
  price: string
  seats: number
  hot: boolean
  tier: CourseTier
}

export interface ExpertCategory {
  slug: string
  label: string
  relevantCourses: RelevantCourse[]
  experts: Expert[]
}

const CATEGORIES_BASE: (Omit<ExpertCategory, 'experts'> & { experts: Omit<Expert, 'slug'>[] })[] = [
  {
    slug: 'microsoft-cloud',
    label: 'Microsoft & Cloud',
    relevantCourses: [
      {
        title: 'Microsoft Azure Administrator',
        code: 'AZ-104',
        href: '/courses/az-104',
        vendor: 'Microsoft',
        tech: 'Microsoft Azure',
        days: 5,
        rating: 4.9,
        enrolled: '2,100+',
        price: 'INR 40,000',
        seats: 2,
        hot: true,
        tier: 'assoc',
      },
      {
        title: 'Microsoft Azure Fundamentals',
        code: 'AZ-900',
        href: '/corporate-it-training-courses',
        vendor: 'Microsoft',
        tech: 'Microsoft Azure',
        days: 3,
        rating: 4.9,
        enrolled: '2,400+',
        price: 'INR 19,000',
        seats: 5,
        hot: true,
        tier: 'fund',
      },
      {
        title: 'Microsoft Azure Data Fundamentals',
        code: 'DP-900',
        href: '/corporate-it-training-courses',
        vendor: 'Microsoft',
        tech: 'Microsoft Azure',
        days: 2,
        rating: 4.8,
        enrolled: '1,800+',
        price: 'INR 13,000',
        seats: 7,
        hot: false,
        tier: 'fund',
      },
    ],
    experts: [
      {
        name: 'Aloysious Ambrose',
        role: 'Microsoft Certified Trainer · Cloud, Identity & Endpoint Management',
        experienceYears: 15,
        bio: 'Aloysious has over 15 years of experience delivering Microsoft infrastructure and security training, specialising in Azure, identity management, and endpoint protection for enterprise IT teams across APAC and the Middle East.',
        linkedin: '#',
      },
      {
        name: 'Girish Kumar',
        role: 'Sr. Corporate Trainer · Microsoft Technologies',
        experienceYears: 12,
        bio: 'Girish has trained thousands of IT professionals on Microsoft server, cloud, and productivity platforms, with a focus on hands-on labs that translate directly into real-world administration skills.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Microsoft Certified Trainer · Azure & Security',
        experienceYears: 9,
        bio: 'A Microsoft Certified Trainer focused on Azure administration and cloud security, helping enterprise teams design and operate secure, compliant Azure environments.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'cybersecurity-compliance',
    label: 'Cybersecurity & Compliance',
    relevantCourses: [
      {
        title: 'CISA – Certified Information Systems Auditor',
        code: 'CISA',
        href: '/cisa-training-certification-course',
        vendor: 'ISACA',
        tech: 'IS Audit & Governance',
        days: 4,
        rating: 4.8,
        enrolled: '980+',
        price: 'INR 35,000',
        seats: 3,
        hot: false,
        tier: 'expert',
      },
      {
        title: 'ISO/IEC 27001 Lead Implementer',
        code: 'ISO-27001',
        href: '/iso-27001-lead-implementer-training',
        vendor: 'PECB',
        tech: 'Information Security Management',
        days: 5,
        rating: 4.7,
        enrolled: '720+',
        price: 'INR 38,000',
        seats: 6,
        hot: false,
        tier: 'expert',
      },
      {
        title: 'CompTIA Security+ SY0-701',
        code: 'SY0-701',
        href: '/corporate-it-training-courses',
        vendor: 'CompTIA',
        tech: 'Cybersecurity',
        days: 5,
        rating: 4.7,
        enrolled: '1,200+',
        price: 'INR 19,000',
        seats: 4,
        hot: true,
        tier: 'fund',
      },
    ],
    experts: [
      {
        name: 'Indu Bhushan Saxena',
        role: 'Senior Technical Trainer · IT Infrastructure & Security',
        experienceYears: 20,
        bio: 'Indu Bhushan brings decades of hands-on infrastructure and security experience to the classroom, training IT administrators and auditors on building resilient, well-governed systems.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'CISA-Certified Trainer · IS Audit & Governance',
        experienceYears: 14,
        bio: 'A CISA-certified trainer specialising in information systems audit, risk, and governance, with experience preparing professionals for ISACA certification exams.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'ISO/IEC 27001 Lead Implementer Trainer',
        experienceYears: 11,
        bio: 'An ISO/IEC 27001 Lead Implementer trainer who has guided organisations through building and certifying information security management systems.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'ai-data-science',
    label: 'AI & Data Science',
    relevantCourses: [
      {
        title: 'Agentic AI Foundations',
        code: 'AGENTIC-AI',
        href: '/agentic-ai-certification',
        vendor: 'AWS',
        tech: 'Agentic AI',
        days: 4,
        rating: 4.9,
        enrolled: '1,600+',
        price: 'INR 36,000',
        seats: 8,
        hot: true,
        tier: 'expert',
      },
      {
        title: 'Azure AI Engineer Associate',
        code: 'AI-102',
        href: '/corporate-it-training-courses',
        vendor: 'Microsoft',
        tech: 'Microsoft Azure',
        days: 4,
        rating: 4.8,
        enrolled: '960+',
        price: 'INR 32,000',
        seats: 2,
        hot: false,
        tier: 'assoc',
      },
      {
        title: 'AWS Certified AI Practitioner – Foundations',
        code: 'AIF-C01',
        href: '/corporate-it-training-courses',
        vendor: 'AWS',
        tech: 'Artificial Intelligence',
        days: 3,
        rating: 4.8,
        enrolled: '1,100+',
        price: 'INR 29,000',
        seats: 5,
        hot: true,
        tier: 'fund',
      },
    ],
    experts: [
      {
        name: 'Expert Name',
        role: 'Agentic AI & Applied Machine Learning Trainer',
        experienceYears: 8,
        bio: 'Focused on agentic AI systems and applied machine learning, this trainer helps teams move from proof-of-concept models to production-ready AI workflows.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Data Science & Business Analytics Trainer',
        experienceYears: 10,
        bio: 'A data science trainer with a background in business analytics, specialising in turning raw data into decision-ready insight for enterprise teams.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Generative AI Solutions Architect',
        experienceYears: 9,
        bio: 'A solutions architect specialising in generative AI, with experience designing and deploying LLM-based systems for enterprise clients.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'sap-enterprise-apps',
    label: 'SAP & Enterprise Apps',
    relevantCourses: [
      {
        title: 'Financial Accounting in SAP S/4HANA',
        code: 'TS4F01',
        href: '/sap-finance-course',
        vendor: 'SAP',
        tech: 'SAP S/4HANA Finance',
        days: 5,
        rating: 4.7,
        enrolled: '650+',
        price: 'INR 42,000',
        seats: 7,
        hot: true,
        tier: 'expert',
      },
      {
        title: 'SAP S/4HANA Overview',
        code: 'S4H00',
        href: '/corporate-it-training-courses',
        vendor: 'SAP',
        tech: 'SAP S/4HANA',
        days: 3,
        rating: 4.6,
        enrolled: '540+',
        price: 'INR 18,000',
        seats: 3,
        hot: false,
        tier: 'fund',
      },
      {
        title: 'Oracle Database 19c: Administration Workshop',
        code: 'OCA',
        href: '/corporate-it-training-courses',
        vendor: 'Oracle',
        tech: 'Database Administration',
        days: 5,
        rating: 4.6,
        enrolled: '430+',
        price: 'INR 28,000',
        seats: 6,
        hot: false,
        tier: 'assoc',
      },
    ],
    experts: [
      {
        name: 'Expert Name',
        role: 'SAP S/4HANA Finance Trainer',
        experienceYears: 13,
        bio: 'A SAP S/4HANA Finance specialist who trains finance and IT professionals on configuring and operating modern SAP finance modules.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'SAP Functional Consultant & Trainer',
        experienceYears: 16,
        bio: 'A functional SAP consultant with cross-module implementation experience, now training the next generation of SAP consultants.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'project-management-agile',
    label: 'Project Management & Agile',
    relevantCourses: [
      {
        title: 'Project Management Professional (PMP)',
        code: 'PMP',
        href: '/corporate-it-training-courses',
        vendor: 'PMI',
        tech: 'Project Management',
        days: 3,
        rating: 4.9,
        enrolled: '1,500+',
        price: 'INR 40,000',
        seats: 4,
        hot: true,
        tier: 'expert',
      },
      {
        title: 'ITIL® 4 Foundation',
        code: 'ITIL-4',
        href: '/corporate-it-training-courses',
        vendor: 'PeopleCert',
        tech: 'IT Service Management',
        days: 2,
        rating: 4.7,
        enrolled: '980+',
        price: 'INR 12,000',
        seats: 8,
        hot: true,
        tier: 'fund',
      },
      {
        title: 'PRINCE2® Foundation & Practitioner',
        code: 'PRINCE2',
        href: '/corporate-it-training-courses',
        vendor: 'PeopleCert',
        tech: 'Project Management',
        days: 5,
        rating: 4.6,
        enrolled: '610+',
        price: 'INR 32,000',
        seats: 2,
        hot: false,
        tier: 'assoc',
      },
    ],
    experts: [
      {
        name: 'Expert Name',
        role: 'PMP®-Certified Trainer & Mentor',
        experienceYears: 18,
        bio: 'A PMP®-certified trainer and mentor who has guided hundreds of project managers through certification and real-world delivery practices.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Certified ScrumMaster (CSM) Trainer',
        experienceYears: 10,
        bio: 'A Certified ScrumMaster trainer helping teams adopt agile practices that actually stick, beyond the certification exam.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'PRINCE2 & Agile Practitioner Trainer',
        experienceYears: 12,
        bio: 'A PRINCE2 and Agile Practitioner trainer with experience bridging structured project governance with agile delivery.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'devops-cloud-infra',
    label: 'DevOps & Cloud Infrastructure',
    relevantCourses: [
      {
        title: 'AWS Certified Solutions Architect – Associate',
        code: 'SAA-C03',
        href: '/corporate-it-training-courses',
        vendor: 'AWS',
        tech: 'Cloud Architecture',
        days: 4,
        rating: 4.8,
        enrolled: '1,900+',
        price: 'INR 38,000',
        seats: 5,
        hot: true,
        tier: 'assoc',
      },
      {
        title: 'Certified Kubernetes Administrator (CKA)',
        code: 'CKA',
        href: '/corporate-it-training-courses',
        vendor: 'Kubernetes',
        tech: 'Container Orchestration',
        days: 4,
        rating: 4.9,
        enrolled: '1,600+',
        price: 'INR 32,000',
        seats: 7,
        hot: true,
        tier: 'expert',
      },
      {
        title: 'Red Hat System Administration I (RHCSA)',
        code: 'RHCSA',
        href: '/corporate-it-training-courses',
        vendor: 'Red Hat',
        tech: 'Linux Administration',
        days: 5,
        rating: 4.5,
        enrolled: '390+',
        price: 'INR 22,000',
        seats: 3,
        hot: false,
        tier: 'assoc',
      },
    ],
    experts: [
      {
        name: 'Expert Name',
        role: 'AWS Certified Solutions Architect Trainer',
        experienceYears: 11,
        bio: 'An AWS Certified Solutions Architect trainer who has designed and taught cloud architecture courses for enterprise and public-sector clients.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'DevOps & Kubernetes Trainer',
        experienceYears: 9,
        bio: 'A DevOps and Kubernetes trainer focused on CI/CD pipelines and container orchestration for production-grade infrastructure.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'networking-telecom',
    label: 'Networking & Telecom',
    relevantCourses: [
      {
        title: 'CCNP Enterprise Core (ENCOR)',
        code: '350-401',
        href: '/corporate-it-training-courses',
        vendor: 'Cisco',
        tech: 'Enterprise Networking',
        days: 5,
        rating: 4.8,
        enrolled: '1,100+',
        price: 'INR 38,000',
        seats: 3,
        hot: false,
        tier: 'expert',
      },
      {
        title: 'Implementing and Administering Cisco Solutions (CCNA)',
        code: 'CCNA',
        href: '/corporate-it-training-courses',
        vendor: 'Cisco',
        tech: 'Enterprise Networking',
        days: 5,
        rating: 4.8,
        enrolled: '1,600+',
        price: 'INR 28,000',
        seats: 6,
        hot: true,
        tier: 'assoc',
      },
      {
        title: 'CompTIA Network+ (N10-009)',
        code: 'N10-009',
        href: '/corporate-it-training-courses',
        vendor: 'CompTIA',
        tech: 'Networking Fundamentals',
        days: 5,
        rating: 4.6,
        enrolled: '860+',
        price: 'INR 16,000',
        seats: 8,
        hot: false,
        tier: 'fund',
      },
    ],
    experts: [
      {
        name: 'Expert Name',
        role: 'Cisco Certified Trainer · Enterprise Networking (CCNA/CCNP)',
        experienceYears: 14,
        bio: 'A Cisco Certified Trainer specialising in enterprise routing, switching, and network core technologies, training engineers toward CCNA and CCNP certification.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Senior Network Trainer · Routing & Switching',
        experienceYears: 11,
        bio: 'A senior network trainer with deep experience in enterprise routing and switching deployments, bringing real carrier and data-centre scenarios into the classroom.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Wireless & Network Security Specialist Trainer',
        experienceYears: 9,
        bio: 'A wireless and network security specialist who trains IT teams on securing enterprise networks against modern threats.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'quality-testing',
    label: 'Quality Assurance & Testing',
    relevantCourses: [
      {
        title: 'ISTQB Certified Tester Foundation Level (CTFL)',
        code: 'CTFL',
        href: '/corporate-it-training-courses',
        vendor: 'ISTQB',
        tech: 'Software Testing',
        days: 3,
        rating: 4.7,
        enrolled: '720+',
        price: 'INR 15,000',
        seats: 7,
        hot: true,
        tier: 'fund',
      },
      {
        title: 'ISTQB Advanced Level Test Analyst',
        code: 'CTAL-TA',
        href: '/corporate-it-training-courses',
        vendor: 'ISTQB',
        tech: 'Software Testing',
        days: 4,
        rating: 4.6,
        enrolled: '410+',
        price: 'INR 24,000',
        seats: 4,
        hot: false,
        tier: 'assoc',
      },
      {
        title: 'Certified Agile Tester (CAT)',
        code: 'CAT',
        href: '/corporate-it-training-courses',
        vendor: 'ISTQB',
        tech: 'Agile Testing',
        days: 3,
        rating: 4.6,
        enrolled: '280+',
        price: 'INR 22,000',
        seats: 2,
        hot: false,
        tier: 'expert',
      },
    ],
    experts: [
      {
        name: 'Expert Name',
        role: 'ISTQB-Certified Trainer · Software Testing & QA',
        experienceYears: 12,
        bio: 'An ISTQB-certified trainer helping QA teams build rigorous, repeatable software testing practices across the full test lifecycle.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Test Automation & Agile Testing Trainer',
        experienceYears: 10,
        bio: 'A test automation specialist who trains teams on integrating automated and agile testing practices into fast-moving delivery pipelines.',
        linkedin: '#',
      },
    ],
  },
  {
    slug: 'business-analysis-leadership',
    label: 'Business Analysis & Leadership',
    relevantCourses: [
      {
        title: 'IIBA Certified Business Analysis Professional (CBAP)',
        code: 'CBAP',
        href: '/corporate-it-training-courses',
        vendor: 'IIBA',
        tech: 'Business Analysis',
        days: 4,
        rating: 4.7,
        enrolled: '480+',
        price: 'INR 34,000',
        seats: 5,
        hot: false,
        tier: 'expert',
      },
      {
        title: 'Entry Certificate in Business Analysis (ECBA)',
        code: 'ECBA',
        href: '/corporate-it-training-courses',
        vendor: 'IIBA',
        tech: 'Business Analysis',
        days: 2,
        rating: 4.7,
        enrolled: '650+',
        price: 'INR 14,000',
        seats: 8,
        hot: true,
        tier: 'fund',
      },
      {
        title: 'Agile Analysis Certification (IIBA-AAC)',
        code: 'IIBA-AAC',
        href: '/corporate-it-training-courses',
        vendor: 'IIBA',
        tech: 'Agile Business Analysis',
        days: 3,
        rating: 4.6,
        enrolled: '320+',
        price: 'INR 20,000',
        seats: 3,
        hot: false,
        tier: 'assoc',
      },
    ],
    experts: [
      {
        name: 'Expert Name',
        role: 'IIBA-Certified Business Analysis Trainer',
        experienceYears: 15,
        bio: 'An IIBA-certified business analysis trainer who helps professionals translate business needs into clear, actionable requirements.',
        linkedin: '#',
      },
      {
        name: 'Expert Name',
        role: 'Agile Business Analysis & Leadership Coach',
        experienceYears: 13,
        bio: 'An agile coach and business analysis trainer who blends stakeholder management and leadership skills with hands-on agile delivery practice.',
        linkedin: '#',
      },
    ],
  },
]

function slugify(name: string, disambiguator: string): string {
  if (name !== 'Expert Name') {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }
  return `expert-${disambiguator}`
}

export const CATEGORIES: ExpertCategory[] = CATEGORIES_BASE.map((cat) => ({
  ...cat,
  experts: cat.experts.map((expert, i) => ({
    ...expert,
    slug: slugify(expert.name, `${cat.slug}-${i + 1}`),
  })),
}))

export interface FlatExpert extends Expert {
  avatar: string
  category: ExpertCategory
}

export function getAllExpertsFlat(): FlatExpert[] {
  let globalIndex = 0
  const flat: FlatExpert[] = []
  for (const cat of CATEGORIES) {
    for (const expert of cat.experts) {
      globalIndex += 1
      flat.push({ ...expert, avatar: DUMMY_AVATARS[globalIndex % DUMMY_AVATARS.length], category: cat })
    }
  }
  return flat
}

export function findExpertBySlug(slug: string): FlatExpert | undefined {
  return getAllExpertsFlat().find((e) => e.slug === slug)
}
