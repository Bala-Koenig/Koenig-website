import { Nav } from "./components/nav";
import { Footer } from "./components/footer";
import { CourseScheduler } from "./components/course-scheduler";
import { TrainingFormatsCard, JumpToFormatButton } from "./components/training-formats-card";
import { TrainerCarousel } from "./components/trainer-carousel";
import { ExpandableList } from "./components/expandable-list";
import { StickyInfoTabs } from "./components/sticky-info-tabs";
import { StickyCourseNav } from "./components/sticky-course-nav";
import { CourseFaq } from "./components/course-faq";
import { CourseResources } from "./components/course-resources";
import { RequestInfoForm } from "@/components/RequestInfoForm";
import { RequestInfoModal } from "@/components/RequestInfoModal";
import { DownloadSyllabusModal } from "./components/download-syllabus-modal";
import { WhatsIncludedCarousel } from "./components/whats-included-carousel";
import { ReadMore } from "./components/read-more";
import { CourseTestimonials } from "./components/course-testimonials";
import { BannerReadMore } from "./components/banner-read-more";
import { ScrollToTop } from "./components/scroll-to-top";
import { BreadcrumbTechDropdown } from "./components/breadcrumb-tech-dropdown";
import { AudienceCards } from "./components/audience-cards";
import { SaveCourseButton } from "@/components/SaveCourseButton";
import Link from "next/link";
import { User, Users, Clock, Globe } from "lucide-react";

/* Formats "Mar 3 - Mar 7, 2026" -> "Mar 3, 2026" for a compact next-batch label */
function formatNextBatchDate(dateRange: string): string {
  const [start, end] = dateRange.split(" - ");
  const year = end?.split(", ")[1];
  return year ? `${start}, ${year}` : dateRange;
}

/* ------------------------------------------------------------------ */
/*  Course Data                                                        */
/* ------------------------------------------------------------------ */

// TODO (content): set the real Koenig Google Business Profile review URL.
const GOOGLE_REVIEWS_URL = "";

const course = {
  title: "AZ-104: Microsoft Azure Administrator",
  vendor: "Microsoft",
  relatedTechnologies: [] as string[],
  technology: "Cloud Computing",
  level: "Intermediate",
  duration: "32 Hours (4 Days)",
  format: "Live Online / Classroom",
  price: "INR 1,295",
  oneOnOnePrice: "INR 1,995",
  selfPacedPrice: "INR 495",
  enrolled: "44,776",
  rating: 4.8,
  reviews: 2340,
  guaranteed: true,
  code: "AZ-104",
  nextDates: [
    { date: "Mar 3 - Mar 7, 2026", format: "Online", mode: "Public Batch", seats: 8, price: "$1,295" },
    { date: "Mar 17 - Mar 21, 2026", format: "Classroom (Delhi)", mode: "Public Batch", seats: 12, price: "$1,295" },
    { date: "Mar 24 - Mar 28, 2026", format: "Online", mode: "Public Batch", seats: 15, price: "$1,295" },
    { date: "Apr 7 - Apr 11, 2026", format: "Classroom (Goa)", mode: "Classroom", seats: 10, price: "$1,495" },
    { date: "Any date", format: "Online / In-person", mode: "1-on-1", seats: 1, price: "$1,995" },
    { date: "Start anytime", format: "Recorded Sessions", mode: "Self-Paced", seats: 999, price: "$495" },
  ],
  prerequisites: [
    "Basic knowledge of on-premises virtualization technologies such as virtual machines, virtual networking, and virtual hard disks is essential for mastering the AZ-104T00-A: Microsoft Azure Administrator course.",
    "A solid understanding of network configurations, including TCP/IP, DNS, VPNs, firewalls, and encryption, will help you manage Azure network security effectively.",
    "Familiarity with Active Directory concepts like user management, groups, and role-based access control is crucial for Azure identity management.",
    "Knowledge of resilience strategies and disaster recovery, including backup and restore procedures, ensures business continuity in Azure environments.",
    "Hands-on experience managing Azure subscriptions and resources through the Azure portal is highly recommended before taking the AZ-104T00-A course.",
    "Basic skills in PowerShell or CLI scripting for automating Azure tasks will accelerate your learning and operational efficiency.",
  ],
  syllabus: [
    {
      day: "Day 1",
      title: "Identity & Governance",
      topics: [
        "Manage Azure Active Directory users and groups",
        "Configure Azure AD roles and custom roles",
        "Manage Azure subscriptions and RBAC",
        "Implement and manage Azure Policy",
        "Configure management groups and resource locks",
        "Lab: Configure Azure AD and RBAC assignments",
      ],
    },
    {
      day: "Day 2",
      title: "Storage & Compute",
      topics: [
        "Create and configure storage accounts",
        "Manage blob storage, tiers, and lifecycle",
        "Configure Azure Files and Azure File Sync",
        "Implement storage security and SAS tokens",
        "Deploy and manage virtual machines",
        "Lab: Configure storage accounts and VM deployment",
      ],
    },
    {
      day: "Day 3",
      title: "Networking",
      topics: [
        "Create and configure virtual networks and subnets",
        "Configure network security groups and ASGs",
        "Implement Azure DNS (public and private zones)",
        "Configure Azure Load Balancer and Application Gateway",
        "Set up VNet peering and VPN Gateway",
        "Lab: Implement virtual networking and load balancing",
      ],
    },
    {
      day: "Day 4",
      title: "Monitoring & Backup",
      topics: [
        "Configure Azure Monitor and metrics",
        "Create and manage Log Analytics workspaces",
        "Set up alerts, action groups, and alert rules",
        "Implement Azure Backup for VMs and files",
        "Configure Azure Site Recovery for disaster recovery",
        "Lab: Configure monitoring dashboards and backup policies",
      ],
    },
  ],
  faqs: [
    { q: "Is the exam included in the training price?", a: "The exam voucher is available as an add-on for $165. Ask your training advisor for bundle pricing that includes the exam voucher at a discounted rate." },
    { q: "What's the difference between 1-on-1 and Public Batch?", a: "1-on-1 training gives you a dedicated instructor who can customize the pace and topics to your needs. Public Batch is a group class with 8-15 participants and a fixed schedule." },
    { q: "Do I get lab access?", a: "Yes, all formats include hands-on lab access for the duration of training plus 30 days post-training so you can continue practicing." },
    { q: "What if I need to reschedule?", a: "You can reschedule up to 7 days before the start date at no additional cost. Rescheduling within 7 days may incur a $50 admin fee." },
    { q: "What is the exam format for AZ-104?", a: "The AZ-104 exam consists of 40-60 questions including multiple choice, drag-and-drop, case studies, and hands-on lab scenarios. You have 2 hours to complete it." },
    { q: "How long is the certification valid?", a: "The AZ-104 certification is valid for 1 year. Microsoft requires an annual renewal assessment, which is free and available on Microsoft Learn." },
    { q: "Do you provide study materials?", a: "Yes, all participants receive official Microsoft courseware, practice test questions, exam preparation guides, and access to supplementary learning resources." },
    { q: "What if I need extra time to complete the course?", a: "For 1-on-1 training, your instructor can adjust the pace. For public batches, you get 30 days of post-training lab access and recordings to review at your own pace." },
    { q: "Is there post-training support?", a: "Yes, all formats include 30 days of post-training email support from your instructor. You can ask questions about course topics and exam preparation." },
    { q: "Can I switch formats after enrollment?", a: "Yes, you can switch between formats up to 7 days before your scheduled start date. Any price difference will be adjusted accordingly." },
  ],
  instructor: {
    name: "Rajesh K.",
    title: "Microsoft Certified Trainer (MCT)",
    experience: "15+ years in Azure & cloud infrastructure",
    certifications: [
      "Azure Solutions Architect Expert",
      "Azure Administrator Associate",
      "Azure DevOps Engineer Expert",
    ],
    rating: 4.9,
    sessionsDelivered: 1200,
    specializations: ["Azure Administration", "Cloud Migration", "Infrastructure as Code", "Hybrid Cloud"],
    bio: "Rajesh is a seasoned cloud architect and Microsoft Certified Trainer with over 15 years of experience helping organizations migrate to and optimize their Azure environments. He has trained over 12,000 IT professionals across 40+ countries and is known for his practical, real-world approach to teaching complex cloud concepts. When not training, Rajesh consults for Fortune 500 companies on large-scale Azure deployments.",
  },
};

const tabs = ["Overview", "Schedule", "Curriculum", "Instructor", "Reviews", "FAQs", "Related"];

const curriculumTopics = [
  "Manage Azure Identities and Governance", "Implement and Manage Storage", "Deploy and Manage Azure Compute Resources",
  "Implement and Manage Virtual Networking", "Monitor and Maintain Azure Resources", "Implement Backup and Recovery",
];

const labs = [
  { name: "Deploy a Virtual Machine", duration: "45 min", description: "Provision, configure, and connect to a Windows and Linux VM with managed disks and network interfaces.", tools: "Azure Portal, Azure CLI" },
  { name: "Configure Azure AD", duration: "30 min", description: "Create users, groups, and role assignments. Implement conditional access policies and MFA configuration.", tools: "Azure AD Portal, PowerShell" },
  { name: "Create a Virtual Network", duration: "40 min", description: "Design a multi-subnet virtual network with NSGs, service endpoints, and VNet peering between regions.", tools: "Azure Portal, ARM Templates" },
  { name: "Set up Azure Backup", duration: "35 min", description: "Configure Recovery Services vault, backup policies for VMs, and perform a test restore operation.", tools: "Azure Portal, Azure CLI" },
  { name: "Implement Load Balancer", duration: "50 min", description: "Deploy a public load balancer with health probes, backend pools, and NAT rules across availability zones.", tools: "Azure Portal, ARM Templates" },
  { name: "Configure Azure Monitor", duration: "60 min", description: "Set up metrics, diagnostic settings, Log Analytics workspace, and create alert rules with action groups.", tools: "Azure Portal, KQL" },
];

const reviews = [
  { stars: 5, text: "Exceptional training experience. Rajesh made complex Azure concepts easy to understand with real-world examples. The hands-on labs were incredibly well-structured and directly applicable to my job.", name: "Sarah M.", role: "Systems Administrator", company: "Enterprise IT", country: "United States", date: "Feb 2026" },
  { stars: 5, text: "I passed the AZ-104 exam on my first attempt just two weeks after completing this course. The practice questions and lab access were invaluable for exam preparation.", name: "Amit P.", role: "Cloud Engineer", company: "Consulting Firm", country: "India", date: "Jan 2026" },
  { stars: 4, text: "Great course with comprehensive coverage of all AZ-104 domains. The only suggestion would be to add more time for the networking module. Otherwise, excellent instructor and materials.", name: "Klaus W.", role: "IT Manager", company: "Manufacturing", country: "Germany", date: "Jan 2026" },
  { stars: 5, text: "This was my third Koenig course and they never disappoint. The 1-on-1 format allowed me to deep-dive into areas most relevant to my role. Highly recommend for busy professionals.", name: "Priya S.", role: "DevOps Engineer", company: "Startup", country: "Singapore", date: "Dec 2025" },
];

const ratingDistribution = [
  { stars: 5, pct: 78 },
  { stars: 4, pct: 16 },
  { stars: 3, pct: 4 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
];

const relatedCourses = [
  { code: "AZ-900", title: "Microsoft Azure Fundamentals", vendor: "Microsoft", level: "Fundamentals", duration: "8 Hours (1 Day)", price: "$595", nextDate: "Mar 10, 2026" },
  { code: "AZ-305", title: "Designing Microsoft Azure Infrastructure Solutions", vendor: "Microsoft", level: "Expert", duration: "32 Hours (4 Days)", price: "$1,495", nextDate: "Mar 17, 2026" },
  { code: "AZ-400", title: "Designing & Implementing Microsoft DevOps Solutions", vendor: "Microsoft", level: "Expert", duration: "32 Hours (4 Days)", price: "$1,495", nextDate: "Apr 7, 2026" },
  { code: "AZ-500", title: "Microsoft Azure Security Technologies", vendor: "Microsoft", level: "Associate", duration: "32 Hours (4 Days)", price: "$1,395", nextDate: "Mar 24, 2026" },
  { code: "AZ-204", title: "Developing Solutions for Microsoft Azure", vendor: "Microsoft", level: "Associate", duration: "40 Hours (5 Days)", price: "$1,495", nextDate: "Apr 14, 2026" },
  { code: "SC-200", title: "Microsoft Security Operations Analyst", vendor: "Microsoft", level: "Associate", duration: "32 Hours (4 Days)", price: "$1,395", nextDate: "Apr 21, 2026" },
];

const certPath = [
  { tier: "Fundamentals", certs: [{ code: "AZ-900", name: "Azure Fundamentals", current: false, note: "New to Azure? Start here first", duration: "8 Hours (1 Day)", vendor: "Microsoft" }] },
  { tier: "Associate", certs: [{ code: "AZ-104", name: "Azure Administrator", current: true, duration: course.duration, vendor: "Microsoft" }, { code: "AZ-204", name: "Azure Developer", current: false, duration: "40 Hours (5 Days)", vendor: "Microsoft" }] },
  { tier: "Expert", certs: [{ code: "AZ-305", name: "Azure Solutions Architect", current: false, duration: "32 Hours (4 Days)", vendor: "Microsoft" }, { code: "AZ-400", name: "Azure DevOps Engineer", current: false, duration: "32 Hours (4 Days)", vendor: "Microsoft" }] },
  { tier: "Specialty", certs: [{ code: "AZ-500", name: "Azure Security Engineer", current: false, duration: "32 Hours (4 Days)", vendor: "Microsoft" }] },
];

const included = [
  { item: "Official Microsoft courseware", icon: "book" },
  { item: "Hands-on lab environment (30 days)", icon: "lab" },
  { item: "Exam preparation materials", icon: "doc" },
  { item: "Practice test questions (200+)", icon: "check" },
  { item: "Certificate of completion", icon: "cert" },
  { item: "Post-training support (30 days)", icon: "support" },
  { item: "Session recording access (self-paced)", icon: "video" },
  { item: "Free rescheduling (7+ days notice)", icon: "cal" },
];

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function CoursePageDesign() {
  return (
    <div className="vc-page min-h-screen bg-white" style={{ fontFamily: "'GTWalsheimPro', sans-serif" }}>
      {/* ============================================================ */}
      {/* 1. Back Link Bar                                             */}
      {/* ============================================================ */}
      <div className="bg-koenig-dark px-6 py-2 text-center text-xs text-white/60">
        <Link href="/" className="hover:text-white">
          &larr; Back to all designs
        </Link>
        <span className="mx-4">|</span>
        <span className="font-medium text-koenig-blue">
          Course Detail Page Wireframe
        </span>
      </div>

      {/* ============================================================ */}
      {/* 2. Nav                                                       */}
      {/* ============================================================ */}
      <Nav variant="dark" />
      <ScrollToTop />

      {/* ============================================================ */}
      {/* 3. Breadcrumb                                                */}
      {/* ============================================================ */}
      <div className="border-b border-koenig-border bg-koenig-light px-[15px] sm:px-6 py-3 overflow-x-auto">
        <div className="mx-auto max-w-7xl flex items-center flex-nowrap whitespace-nowrap text-xs text-koenig-muted">
          <Link href="/" className="hover:text-koenig-blue">Home</Link>
          <span className="mx-2">/</span>
          <Link href="#" className="hover:text-koenig-blue">Cloud Computing</Link>
          <span className="mx-2">/</span>
          <BreadcrumbTechDropdown primary={course.vendor} related={course.relatedTechnologies} />
          <span className="mx-2">/</span>
          <span className="font-medium text-koenig-dark">{course.code}</span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4–end. All page sections — 20px gap on mobile                */}
      {/* ============================================================ */}
      <div className="page-sections">

      {/* ============================================================ */}
      {/* 4. Course Hero                                               */}
      {/* ============================================================ */}
      <section className="px-[15px] sm:px-6 py-[15px] sm:py-10" style={{ background: 'radial-gradient(ellipse at 55% 40%, #0D3F5A 0%, #071B2E 45%, #040C18 100%)' }}>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Left: Course Info */}
            <div className="lg:col-span-2">
              {/* Badges row — Vendor + GTR */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-koenig-blue/40 bg-koenig-blue/20 px-3 py-1 text-xs font-semibold text-koenig-blue">
                  <svg width="11" height="11" viewBox="0 0 21 21" fill="currentColor"><rect x="0" y="0" width="10" height="10" fill="#f25022"/><rect x="11" y="0" width="10" height="10" fill="#7fba00"/><rect x="0" y="11" width="10" height="10" fill="#00a4ef"/><rect x="11" y="11" width="10" height="10" fill="#ffb900"/></svg>
                  {course.vendor}
                </span>
                {course.guaranteed && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/40 bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                    Guaranteed-to-Run
                  </span>
                )}
                <SaveCourseButton
                  courseId={course.code}
                  courseTitle={course.title}
                  variant="dark"
                  size={30}
                />
              </div>

              {/* Title with Associate badge inline */}
              <h1 className="mb-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                {course.title}
                <span className="ml-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/75 align-middle">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>
                  {course.level}
                </span>
              </h1>

              {/* Description */}
              <BannerReadMore>
                <p className="mb-3 max-w-2xl text-base leading-relaxed text-white/70">
                  Master the skills needed to manage Azure subscriptions, secure identities, administer
                  infrastructure, configure virtual networking, connect Azure and on-premises sites,
                  manage network traffic, implement storage solutions, and create and scale virtual machines.
                </p>
                <p className="mb-6 max-w-2xl text-base leading-relaxed text-white/70">
                  This official Microsoft course prepares you for the AZ-104 certification exam and is
                  designed for IT professionals looking to specialize in Azure administration. Gain
                  hands-on experience with real-world lab environments guided by a Microsoft Certified Trainer.
                </p>
              </BannerReadMore>

              {/* Meta Row */}
              <div className="mb-6 mt-[18px] sm:mt-0 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/50">
                {/* Grouped so duration + format stay on one line together
                    (as their own row) instead of each wrapping separately */}
                <div className="flex items-center gap-x-4">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <svg className="h-4 w-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span className="text-white">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <svg className="h-4 w-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    <span className="text-white">{course.format}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span>{course.enrolled}+ professionals trained</span>
                </div>
                <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-2">
                  <div className="flex items-center gap-1">
                    <svg className="h-4 w-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                    <span className="ml-1 text-white/50">Course reviews</span>
                    <span className="ml-1 text-yellow-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <span className="ml-1 font-medium text-yellow-400">{course.rating}</span>
                    <span className="ml-1">({course.reviews.toLocaleString()} reviews)</span>
                  </div>
                  {(() => {
                    const GoogleBadge = GOOGLE_REVIEWS_URL ? "a" : "div";
                    return (
                      <GoogleBadge
                        {...(GOOGLE_REVIEWS_URL ? { href: GOOGLE_REVIEWS_URL, target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 transition hover:shadow-md"
                      >
                        <span className="text-sm font-bold leading-none" style={{ letterSpacing: "-0.02em" }}>
                          <span style={{ color: "#4285F4" }}>G</span><span style={{ color: "#EA4335" }}>o</span><span style={{ color: "#FBBC05" }}>o</span><span style={{ color: "#4285F4" }}>g</span><span style={{ color: "#34A853" }}>l</span><span style={{ color: "#EA4335" }}>e</span>
                        </span>
                        <span className="text-yellow-500 text-sm leading-none">★★★★<span className="opacity-30">★</span></span>
                        <span className="text-sm font-bold leading-none text-koenig-dark">4.4</span>
                      </GoogleBadge>
                    );
                  })()}
                </div>
              </div>

              {/* AI-based live training, any language — quote-request note */}
              <div className="mb-4 inline-flex w-fit max-w-full items-start gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                <Globe size={18} strokeWidth={1.75} className="mt-0.5 flex-shrink-0 text-sky-300" />
                <p className="text-base font-medium text-sky-200">
                  Training in <span className="font-bold text-white">any language</span>, with <span className="font-bold text-white">AI-based Live Training</span>. Tell us which one and we&apos;ll send you a quote.
                </p>
              </div>

              {/* CTA Buttons — side by side even on mobile. Tighter mobile
                  padding + whitespace-nowrap keeps each label on one line
                  instead of wrapping inside its half of the row. */}
              <div className="flex flex-row gap-3">
                <RequestInfoModal
                  courseTitle={course.title}
                  courseCode={course.code}
                  triggerClassName="flex-1 sm:flex-none whitespace-nowrap rounded-lg bg-koenig-blue px-3 sm:px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-koenig-blue/30 transition hover:bg-koenig-accent"
                />
                <DownloadSyllabusModal
                  courseTitle={course.title}
                  courseCode={course.code}
                  triggerClassName="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-3 sm:px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
                />
              </div>
            </div>

            {/* Right: Pricing Card — desktop only */}
            <div className="hidden lg:flex lg:items-center">
            <TrainingFormatsCard
              formats={[
                {
                  mode: "1-on-1",
                  icon: <User size={16} />,
                  badge: "Fastest",
                  badgeColor: "bg-sky-500/15 text-sky-300 border border-sky-500/25",
                  points: ["Dedicated instructor, your schedule", "Available in all languages"],
                  cta: "Start this week",
                  targetFormat: "one-on-one",
                },
                {
                  mode: "Public Batch",
                  icon: <Users size={16} />,
                  badge: "Most Popular",
                  badgeColor: "bg-koenig-blue/20 text-koenig-blue border border-koenig-blue/30",
                  extraBadge: "Get 10% Off",
                  extraBadgeColor: "bg-orange-500/15 text-orange-300 border border-orange-500/25",
                  points: ["Group class, fixed schedule", "Available in all languages"],
                  cta: `Next batch: ${formatNextBatchDate(course.nextDates.find((d) => d.mode === "Public Batch")!.date)} · Limited seats`,
                  targetFormat: "public",
                },
                {
                  mode: "Self-Paced",
                  icon: <Clock size={16} />,
                  badge: "Best Value",
                  badgeColor: "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25",
                  points: ["Recorded sessions, learn anytime", "Available in all languages — delivered within 24 hours"],
                  cta: "Start anytime",
                  targetFormat: "self-paced",
                },
              ]}
            />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. Sticky Tab Navigation                                     */}
      {/* ============================================================ */}
      <StickyCourseNav />

      {/* ============================================================ */}
      {/* 6. Course Overview                                           */}
      {/* ============================================================ */}
      <section id="overview" className="!mt-[15px] relative overflow-hidden px-[15px] sm:px-6 py-[15px] sm:py-10">
        {/* Glow blobs — same pattern as homepage white sections */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-[450px] w-[450px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,148,209,0.13) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-[380px] w-[380px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(77,191,239,0.13) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(ellipse, rgba(0,180,216,0.08) 0%, transparent 70%)' }} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="mb-3 text-2xl font-bold text-koenig-dark">
              Course <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Overview</span>
            </h2>
            <ReadMore lines={3}><div className="space-y-4 text-sm leading-relaxed text-koenig-gray">
              <p>
                The AZ-104T00-A: Microsoft Azure Administrator course by Microsoft is designed for IT
                professionals preparing for the Microsoft Certified: Azure Administrator Associate
                certification (Exam AZ-104). This intermediate-level training targets Azure
                Administrators, Cloud Engineers, and Systems Administrators responsible for managing
                cloud infrastructure in Microsoft Azure. These roles involve implementing, managing, and
                monitoring identity, governance, storage, compute, and virtual networks. With Azure
                powering over 80% of Fortune 500 companies, demand for certified administrators remains
                strong, representing approximately 10% of all cloud infrastructure job postings in the
                U.S. market.
              </p>
              <p>
                Participants engage with core Azure services including Microsoft Entra ID, Azure Virtual
                Networks, Azure Storage, Azure App Service, Azure Monitor, and Azure Resource Manager
                (ARM) templates. The course features hands-on labs delivered through the Azure Portal and
                Azure Cloud Shell, where students build real-world solutions such as configuring virtual
                networks with subnets and network security groups, deploying virtual machines,
                implementing web apps, and setting up backup and monitoring with Azure Backup and Azure
                Monitor. A key lab scenario involves creating a virtual network to support organizational
                growth, configuring DNS zones, and implementing role-based access control (RBAC) to
                secure access across subscriptions.
              </p>
              <p>
                This course prepares candidates for the Microsoft Certified: Azure Administrator
                Associate credential, widely recognized across enterprises for validating cloud
                operations expertise. Certified professionals earn a median salary of $125,000 in the
                U.S., with senior roles reaching $165,000. Koenig Solutions enhances preparation with
                Guaranteed-to-Run batches, official Microsoft courseware, and 1-on-1 instructor support,
                ensuring learners master both exam objectives and real-world administration tasks. Upon
                completion, graduates are positioned to advance into cloud architecture, DevOps, or
                security engineering roles, driving digital transformation in enterprise IT environments.
              </p>
            </div></ReadMore>

            {/* Topics Covered in This Course */}
            <h3 className="mb-1 mt-8 text-lg font-bold text-koenig-dark">
              Topics Covered in This Course
            </h3>
            <p className="mb-4 text-sm text-koenig-gray">
              Extracted directly from the full course curriculum &mdash; every topic below is actually taught, module by module.
            </p>
            <div className="rounded-2xl border border-koenig-blue/20 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap gap-2">
                {curriculumTopics.map((topic, idx) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-2 rounded-full border border-koenig-border bg-koenig-light px-3.5 py-1.5 text-xs font-medium text-koenig-dark"
                  >
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-koenig-blue text-[10px] font-bold text-white">
                      {idx + 1}
                    </span>
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            <h3 className="mb-1 mt-8 text-lg font-bold text-koenig-dark">
              Prerequisites
            </h3>
            <p className="mb-4 text-sm text-koenig-muted">
              Recommended knowledge to get the most from this course.
            </p>
            <div className="rounded-2xl border border-koenig-border p-5">
              <ExpandableList items={course.prerequisites} visibleCount={3} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            {/* Quick Facts */}
            <div className="rounded-xl border border-koenig-border bg-white p-6 shadow-sm">
              <h4 className="mb-5 text-sm font-bold uppercase tracking-wide text-koenig-dark">
                Quick Facts
              </h4>
              <div className="space-y-3 text-sm">
                {[
                  ["Course Code", "AZ-104T00"],
                  ["Duration", course.duration],
                  ["Vendor", course.vendor],
                  ["Format", course.format],
                  ["Certification", "AZ-104T00-A: Microsoft Azure Administrator"],
                  ["Language", "English, Arabic, French, German, Polish, Spanish"],
                  ["Exam Code", "AZ-104"],
                  ["Passing Score", "700 (out of 1000)"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-3 border-b border-koenig-border/50 pb-2 last:border-0 last:pb-0">
                    <span className="flex-shrink-0 text-koenig-muted">{label}</span>
                    <span className="text-right font-bold text-koenig-dark">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-koenig-border/50 pt-5">
                <JumpToFormatButton
                  targetFormat="public"
                  className="w-full rounded-lg bg-koenig-blue px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-koenig-blue/20 transition hover:bg-koenig-accent"
                >
                  Get price and dates
                </JumpToFormatButton>
                <div className="mt-3 flex justify-center">
                  <DownloadSyllabusModal
                    courseTitle={course.title}
                    courseCode={course.code}
                    triggerClassName="inline-flex items-center gap-1.5 text-sm font-medium text-koenig-blue transition hover:text-koenig-accent"
                  />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. Certification Details                                     */}
      {/* ============================================================ */}
      <section className="!mt-[15px] relative overflow-hidden border-t border-koenig-border bg-koenig-light px-[15px] sm:px-6 py-[15px] sm:py-10">
        {/* Section glow blobs */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,148,209,0.10) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-60 w-60 rounded-full" style={{ background: 'radial-gradient(circle, rgba(77,191,239,0.08) 0%, transparent 70%)' }} />

        <div className="relative mx-auto max-w-7xl">
          <h2 className="mb-2 text-2xl font-bold text-koenig-dark">
            Certification <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Exam</span>
          </h2>
          <p className="mb-6 text-sm text-koenig-muted">
            Everything you need to know about the AZ-104 Microsoft Azure Administrator certification exam
          </p>

          <div>
            {/* Exam Details Card */}
            <div className="relative overflow-hidden rounded-2xl border border-koenig-blue/20 bg-white p-7 shadow-[0_4px_24px_rgba(6,148,209,0.08)]">
              <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-koenig-blue/50 via-cyan-400/70 to-koenig-blue/30" />
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,148,209,0.07) 0%, transparent 70%)' }} />
              <h3 className="mb-5 flex items-center gap-2 text-base font-bold text-koenig-dark">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-koenig-blue/10">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-koenig-blue"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </span>
                Exam <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Details</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: "Exam Name", value: "AZ-104", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg> },
                  { label: "Exam Cost", value: "$165 (bundle available)", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> },
                  { label: "Format", value: "Multiple choice, labs & case studies", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg> },
                  { label: "Questions", value: "40-60 questions", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
                  { label: "Duration", value: "2 hours", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
                  { label: "Passing Score", value: "700 / 1000", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
                  { label: "Validity", value: "1 year (renewal required)", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
                  { label: "Retake Policy", value: "24hr wait, then 14-day wait", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.92"/></svg> },
                ].map(({ label, value, icon }) => (
                  <div key={label} className="flex items-center justify-between rounded-xl border border-koenig-blue/10 bg-gradient-to-br from-koenig-light to-white px-4 py-3 gap-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-koenig-blue/70 shrink-0">
                      <span className="text-koenig-blue/60">{icon}</span>
                      {label}
                    </div>
                    <div className="text-sm font-semibold text-koenig-dark text-right">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7b. Individual vs Enterprise — benefit cards                 */}
      {/* ============================================================ */}
      <AudienceCards courseTitle={course.title} courseCode="AZ-104T00-A" />

      {/* ============================================================ */}
      {/* 8. Schedule & Pricing — Interactive Scheduler                */}
      {/* ============================================================ */}
      <CourseScheduler courseTitle={course.title} courseId={course.code} />

      {/* ============================================================ */}
      {/* 8b. Request for More Information Form                        */}
      {/* ============================================================ */}
      <RequestInfoForm courseTitle={course.title} courseCode="AZ-104T00-A" />

      {/* ============================================================ */}
      {/* 8a2. Meet the Trainers                                        */}
      {/* ============================================================ */}
      <TrainerCarousel />

      {/* ============================================================ */}
      {/* 10. What's Included in Your Training                         */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden border-t border-koenig-border bg-[#f4f8fc] px-[15px] sm:px-6 py-[15px] sm:py-10">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,148,209,0.18) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(77,191,239,0.10) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(ellipse, rgba(6,148,209,0.06) 0%, transparent 70%)' }} />

        <div className="relative mx-auto max-w-7xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-koenig-dark">
            What&apos;s Included in Your <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Training</span>
          </h2>
          <p className="mb-6 text-center text-sm text-koenig-muted">
            Every enrollment comes packed with resources to maximise your learning and exam success
          </p>

          <WhatsIncludedCarousel />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 11–13. Instructor · Reviews · Skills — sticky left tabs      */}
      {/* ============================================================ */}
      <div id="instructor">
        <StickyInfoTabs />
      </div>

      {/* ============================================================ */}
      {/* 14. Student Reviews                                          */}
      {/* ============================================================ */}
      <CourseTestimonials />

      {/* ============================================================ */}
      {/* 15. FAQs                                                     */}
      {/* ============================================================ */}
      <CourseFaq faqs={course.faqs} />

      {/* ============================================================ */}
      {/* 16. Resources                                                */}
      {/* ============================================================ */}
      <CourseResources />

      {/* ============================================================ */}
      {/* 19. Certification Path                                       */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden border-t border-koenig-border bg-white px-[15px] sm:px-6 py-[15px] sm:py-12">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full" style={{ background: "radial-gradient(circle, rgba(6,148,209,0.18) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-[380px] w-[380px] rounded-full" style={{ background: "radial-gradient(circle, rgba(77,191,239,0.16) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(ellipse, rgba(6,148,209,0.07) 0%, transparent 70%)" }} />

        <div className="relative mx-auto max-w-7xl">
          <iframe
            src="/course-roadmap.html?course=9055"
            title="AZ-104 Learning Path Mind Map"
            className="w-full border-0 h-[1700px] lg:h-[950px]"
          />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 21. Money-Back Guarantee                                     */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden px-[15px] sm:px-6 py-[15px] sm:py-14" style={{ background: "linear-gradient(135deg, #061018 0%, #0a1f2b 45%, #071826 100%)" }}>
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full" style={{ background: "radial-gradient(circle, rgba(34,197,94,0.22) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full" style={{ background: "radial-gradient(circle, rgba(6,148,209,0.28) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(ellipse, rgba(6,148,209,0.14) 0%, transparent 70%)" }} />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between">

            {/* Left — icon + headline */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              {/* Smiley icon bubble */}
              <div className="relative mb-6">
                <div className="absolute inset-0 rounded-full blur-xl" style={{ background: "rgba(34,197,94,0.40)" }} />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-500/40">
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M8 13s1.5 2.5 4 2.5 4-2.5 4-2.5"/>
                    <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3"/>
                    <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3"/>
                  </svg>
                </div>
              </div>

              {/* Big stat */}
              <div className="mb-1 bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-5xl sm:text-6xl font-black text-transparent leading-none">
                100%
              </div>
              <h2 className="mb-3 text-2xl font-bold text-white">
                Happiness <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">Guarantee</span>
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-white/60">
                We are so confident in the quality of our training that we offer a full money-back guarantee. Not satisfied? Contact us within 24 hours of your first session — we&apos;ll refund you completely, no questions asked.
              </p>
            </div>

            {/* Right — 2×2 feature cards */}
            <div className="grid w-full grid-cols-2 gap-3 lg:max-w-sm">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                  ),
                  label: "Full Refund",
                  sub: "Within 24 hours",
                  bubble: "bg-sky-500 text-white",
                  glow: "rgba(6,148,209,0.18)",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  ),
                  label: "No Questions",
                  sub: "Asked ever",
                  bubble: "bg-indigo-500 text-white",
                  glow: "rgba(99,102,241,0.18)",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  ),
                  label: "Secure Payment",
                  sub: "Encrypted checkout",
                  bubble: "bg-teal-500 text-white",
                  glow: "rgba(20,184,166,0.18)",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
                    </svg>
                  ),
                  label: "PCI DSS",
                  sub: "Compliant",
                  bubble: "bg-sky-500 text-white",
                  glow: "rgba(14,165,233,0.18)",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm backdrop-blur-sm"
                >
                  <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${item.bubble}`}>
                    {item.icon}
                  </div>
                  <div className="text-sm font-bold text-white">{item.label}</div>
                  <div className="text-[11px] text-white/50">{item.sub}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      </div>{/* end .page-sections */}

      {/* ============================================================ */}
      {/* 22. Footer                                                   */}
      {/* ============================================================ */}
      <Footer />
    </div>
  );
}
