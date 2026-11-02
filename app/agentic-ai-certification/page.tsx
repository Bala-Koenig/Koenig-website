import { Nav } from "./components/nav";
import { Footer } from "./components/footer";
import { CourseScheduler } from "./components/course-scheduler";
import { TrainingFormatsCard } from "./components/training-formats-card";
import { StickyInfoTabs } from "./components/sticky-info-tabs";
import { StickyCourseNav } from "./components/sticky-course-nav";
import { CourseFaq } from "./components/course-faq";
import { CourseResources } from "./components/course-resources";
import { RequestInfoForm } from "./components/request-info-form";
import { RequestInfoModal } from "./components/request-info-modal";
import { DownloadSyllabusModal } from "./components/download-syllabus-modal";
import { WhatsIncludedCarousel } from "./components/whats-included-carousel";
import { ReadMore } from "./components/read-more";
import { CourseTestimonials } from "./components/course-testimonials";
import { RelatedCourses } from "./components/related-courses";
import { CertificationPath } from "./components/certification-path";
import { BannerReadMore } from "./components/banner-read-more";
import { ScrollToTop } from "./components/scroll-to-top";
import { BreadcrumbTechDropdown } from "./components/breadcrumb-tech-dropdown";
import { AudienceCards } from "./components/audience-cards";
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

const course = {
  title: "Agentic AI Foundations (AWS)",
  vendor: "AWS",
  relatedTechnologies: [] as string[],
  technology: "AWS Generative AI",
  level: "Foundation",
  duration: "8 Hours (1 Day)",
  format: "Live Online / Classroom",
  price: "INR 36,900",
  oneOnOnePrice: "INR 66,900",
  selfPacedPrice: "$449/year",
  enrolled: "765",
  rating: 4.8,
  reviews: 2340,
  guaranteed: true,
  code: "AIF101",
  nextDates: [
    { date: "Feb 21, 2026", format: "Online", mode: "Public Batch", seats: 8, price: "INR 36,900" },
    { date: "Mar 2, 2026", format: "Classroom (Delhi)", mode: "Public Batch", seats: 12, price: "INR 44,900" },
    { date: "Mar 11, 2026", format: "Online", mode: "Public Batch", seats: 15, price: "INR 36,900" },
    { date: "Mar 16, 2026", format: "Classroom (Bengaluru)", mode: "Classroom", seats: 10, price: "INR 44,900" },
    { date: "Any date", format: "Online / In-person", mode: "1-on-1", seats: 1, price: "INR 66,900" },
    { date: "Start anytime", format: "Recorded Sessions", mode: "Self-Paced", seats: 999, price: "INR 6,888" },
  ],
  objectives: [
    "Architect the development of agentic AI systems to optimize token usage and enhance decision-making",
    "Configure key components of agentic systems using Amazon Bedrock Agents and Knowledge Bases",
    "Orchestrate workflow, autonomous, and hybrid agents on AWS to streamline complex business processes",
    "Deploy Amazon Bedrock Agents and AWS Step Functions for multi-step reasoning and tool execution",
    "Implement fundamental agentic AI solutions using Amazon Bedrock Agents to solve real-world problems",
    "Monitor and tailor agentic AI systems on AWS to optimize performance, reliability, and cost-efficiency",
  ],
  prerequisites: [
    "Generative AI Foundations by AWS or equivalent work experience.",
    "Basic AWS knowledge, including core services and architecture.",
    "Fundamental understanding of software development principles and practices.",
    "Basic Python programming skills.",
    "Familiarity with Amazon Bedrock and Amazon Q services.",
    "Experience with AWS IAM permissions and CLI configuration.",
  ],
  syllabus: [
    {
      day: "Module 1",
      title: "Agentic AI Architecture & Decision-Making",
      topics: [
        "Agentic AI fundamentals vs. static LLMs",
        "Token usage optimization",
        "Decision-making design patterns",
        "Lab: Build your first Bedrock agent",
      ],
    },
    {
      day: "Module 2",
      title: "Amazon Bedrock Agents & Knowledge Bases",
      topics: [
        "Configure Amazon Bedrock Agents",
        "Build Amazon Bedrock Knowledge Bases",
        "Intelligent automation patterns",
        "Lab: Connect an agent to a knowledge base",
      ],
    },
    {
      day: "Module 3",
      title: "Workflow, Autonomous & Hybrid Agent Orchestration",
      topics: [
        "Workflow agents",
        "Autonomous agents",
        "Hybrid agent patterns",
        "Lab: Orchestrate multi-step reasoning with AWS Step Functions",
      ],
    },
    {
      day: "Module 4",
      title: "Building with Amazon Q, Kiro & Strands Agents SDK",
      topics: [
        "Amazon Q Developer & Amazon Q Business",
        "Spec-driven builds with Kiro",
        "Strands Agents SDK",
        "Lab: Generate, debug, and manage PRs with Amazon Q Developer",
      ],
    },
  ],
  faqs: [
    { q: "Is the AWS Certified AI Practitioner exam included in the course fee? If not, what is the exam cost?", a: "The official AIF-C01 exam is not included in the course fee. You register for it separately through the AWS Certification portal for $100 USD, which covers a single exam attempt." },
    { q: "What training formats does Koenig offer for Agentic AI Foundations (AWS), and is Guaranteed-to-Run scheduling available?", a: "Koenig delivers this course via live online instructor-led, classroom, 1-on-1, and self-paced Flexi formats. All public batches are Guaranteed-to-Run, so training proceeds even with a single student enrolled." },
    { q: "How long is lab access provided, and what environment is used?", a: "You get 30 days of extended access to a live AWS Console lab environment after training ends, covering Amazon Bedrock, Amazon Q, and Kiro, so you can keep practicing without any local setup." },
    { q: "What is Koenig's rescheduling and cancellation policy for this course?", a: "Koenig allows a free reschedule if requested 7 or more days before the session. Cancellations within 7 days incur a fee, and one free reschedule is permitted per enrollment." },
    { q: "What is the format, duration, and passing score of the AWS Certified AI Practitioner (AIF-C01) exam?", a: "AIF-C01 is a 90-minute exam of roughly 65 questions combining multiple-choice and multiple-response formats. It is scored on a scale of 100-1000, with a passing score of 700." },
    { q: "How long is the AWS Certified AI Practitioner certification valid, and how do I renew it?", a: "The certification is valid for 3 years. You can recertify by retaking the current version of the AIF-C01 exam before it expires." },
    { q: "Does Koenig provide post-training support after completing the course?", a: "Yes. Koenig provides 30 days of post-training support, including trainer access for technical questions about Bedrock Agents, Amazon Q, and Kiro covered in the course." },
    { q: "What are the prerequisites for enrolling in this course?", a: "AWS recommends completing Generative AI Foundations by AWS (or equivalent experience), basic AWS knowledge, fundamental software development skills, basic Python, and familiarity with Amazon Bedrock, Amazon Q, and AWS IAM/CLI." },
    { q: "What career opportunities or salary impact can I expect after this course?", a: "Agentic AI job postings grew 280% year-over-year in 2026, and AWS reports salary premiums of up to 25% for professionals with agentic AI skills, particularly in AI Engineer and Agentic AI Developer roles." },
    { q: "How does this course compare with self-study for learning agentic AI on AWS?", a: "Instructor-led labs on Bedrock AgentCore, Amazon Q, and Kiro give you real-time doubt resolution and a structured path that's hard to replicate through self-study, especially when designing production-ready multi-agent systems." },
  ],
  instructor: {
    name: "Arjun Mehta",
    title: "AWS Authorized Instructor & AI/ML Specialist",
    experience: "10+ years in applied AI/ML and generative AI on AWS",
    certifications: [
      "AWS Certified AI Practitioner",
      "AWS Certified Machine Learning - Specialty",
      "AWS Certified Solutions Architect - Associate",
    ],
    rating: 4.9,
    sessionsDelivered: 620,
    specializations: ["Amazon Bedrock Agents", "Agentic AI Design", "Amazon Q Developer", "Generative AI on AWS"],
    bio: "Arjun is a seasoned AI/ML engineer and AWS Authorized Instructor with over 10 years of experience building and deploying generative and agentic AI systems on AWS. He has trained over 4,000 AI and IT professionals across 25+ countries and is known for his practical, build-it-yourself approach to teaching complex agentic concepts. When not training, Arjun consults with enterprises on production-grade agentic AI architectures built on Amazon Bedrock.",
  },
};

const tabs = ["Overview", "Schedule", "Curriculum", "Instructor", "Reviews", "FAQs", "Related"];

const skills = [
  "Amazon Bedrock Agents", "Amazon Bedrock Knowledge Bases", "Amazon Bedrock AgentCore", "Amazon Q Developer",
  "Amazon Q Business", "Kiro", "Strands Agents SDK", "AWS Step Functions", "Agentic Workflow Orchestration",
  "Autonomous Agent Design", "Multi-Step Reasoning", "Agent Observability & Interoperability",
];

const curriculumTopics = [
  "Agentic AI", "Autonomous Agents", "Amazon Q", "Amazon Bedrock", "Agentic AI Workflows", "DIY Solutions",
];

const labs = [
  { name: "Build Your First Bedrock Agent", duration: "50 min", description: "Configure an Amazon Bedrock Agent with an associated Knowledge Base to automate a real business workflow.", tools: "Amazon Bedrock, AWS Console" },
  { name: "Generate & Debug Code with Amazon Q Developer", duration: "40 min", description: "Use Amazon Q Developer to generate code, debug applications, and manage pull requests end to end.", tools: "Amazon Q Developer" },
  { name: "Spec-Driven Agent Build with Kiro", duration: "45 min", description: "Translate a specification into a working agentic application using Kiro.", tools: "Kiro" },
  { name: "Orchestrate Multi-Step Reasoning", duration: "50 min", description: "Chain Amazon Bedrock Agents with AWS Step Functions to execute multi-step reasoning and external tool calls.", tools: "Amazon Bedrock Agents, AWS Step Functions" },
  { name: "Build an Autonomous Agent with Strands Agents SDK", duration: "45 min", description: "Build and test an autonomous agent using the open-source Strands Agents SDK.", tools: "Strands Agents SDK" },
  { name: "Observe & Monitor Agentic Systems", duration: "30 min", description: "Configure observability and interoperability checks for a production agentic workflow.", tools: "Amazon Bedrock AgentCore" },
];

const reviews = [
  { stars: 5, text: "Exceptional training experience. Arjun made complex agentic AI concepts easy to understand with real Bedrock examples. The hands-on labs were incredibly well-structured and directly applicable to my job.", name: "Neha R.", role: "AI Engineer", company: "Enterprise IT", country: "India", date: "Feb 2026" },
  { stars: 5, text: "I passed the AIF-C01 exam on my first attempt two weeks after this course. The practice scenarios and 30-day lab access were invaluable for exam preparation.", name: "Daniel O.", role: "Machine Learning Engineer", company: "Consulting Firm", country: "South Africa", date: "Jan 2026" },
  { stars: 4, text: "Great course with comprehensive coverage of Amazon Bedrock and Amazon Q. The only suggestion would be more time on multi-agent orchestration. Otherwise, excellent instructor and materials.", name: "Marco T.", role: "Agentic AI Developer", company: "Manufacturing", country: "Italy", date: "Jan 2026" },
  { stars: 5, text: "This was my second Koenig course and they never disappoint. The 1-on-1 format allowed me to deep-dive into the areas most relevant to my role. Highly recommend for busy professionals.", name: "Aisha K.", role: "AI Solutions Analyst", company: "Startup", country: "UAE", date: "Dec 2025" },
];

const ratingDistribution = [
  { stars: 5, pct: 78 },
  { stars: 4, pct: 16 },
  { stars: 3, pct: 4 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
];

const relatedCourses = [
  { code: "GENAI01", title: "Generative AI Foundations by AWS", vendor: "AWS", level: "Foundation", duration: "8 Hours (1 Day)", price: "$395", nextDate: "Mar 10, 2026" },
  { code: "AIF-C01", title: "AWS Certified AI Practitioner - Exam Prep", vendor: "AWS", level: "Foundation", duration: "90 min exam", price: "$100", nextDate: "Any date" },
  { code: "BEDROCK201", title: "Building Generative AI Applications with Amazon Bedrock", vendor: "AWS", level: "Intermediate", duration: "24 Hours (3 Days)", price: "$1,295", nextDate: "Mar 17, 2026" },
  { code: "MLA-C01", title: "AWS Certified Machine Learning Engineer - Associate", vendor: "AWS", level: "Associate", duration: "32 Hours (4 Days)", price: "$1,595", nextDate: "Apr 7, 2026" },
  { code: "MLS-C01", title: "AWS Certified Machine Learning - Specialty", vendor: "AWS", level: "Specialty", duration: "40 Hours (5 Days)", price: "$1,995", nextDate: "Apr 14, 2026" },
  { code: "SAA-C03", title: "AWS Certified Solutions Architect - Associate", vendor: "AWS", level: "Associate", duration: "32 Hours (4 Days)", price: "$1,195", nextDate: "Mar 24, 2026" },
];

const certPath = [
  { tier: "Foundation", certs: [{ code: "GENAI01", name: "Generative AI Foundations by AWS", current: false, note: "New to generative AI? Start here first", duration: "8 Hours (1 Day)", vendor: "AWS" }] },
  { tier: "Intermediate", certs: [{ code: "AIF101", name: "Agentic AI Foundations (AWS)", current: true, duration: course.duration, vendor: "AWS" }, { code: "BEDROCK201", name: "Building Generative AI Applications with Amazon Bedrock", current: false, duration: "24 Hours (3 Days)", vendor: "AWS" }] },
  { tier: "Specialist", certs: [{ code: "MLA-C01", name: "AWS Certified Machine Learning Engineer - Associate", current: false, duration: "32 Hours (4 Days)", vendor: "AWS" }, { code: "MLS-C01", name: "AWS Certified Machine Learning - Specialty", current: false, duration: "40 Hours (5 Days)", vendor: "AWS" }] },
  { tier: "Certification", certs: [{ code: "AIF-C01", name: "AWS Certified AI Practitioner", current: false, duration: "90 min exam", vendor: "AWS" }] },
];

const included = [
  { item: "Official AWS-authorized courseware", icon: "book" },
  { item: "Live AWS Console lab environment (30-day access)", icon: "lab" },
  { item: "Exam preparation materials for AIF-C01", icon: "doc" },
  { item: "Practice scenario questions (100+)", icon: "check" },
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
          <Link href="#" className="hover:text-koenig-blue">AWS Generative AI</Link>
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
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01"/></svg>
                  {course.vendor}
                </span>
                {course.guaranteed && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/40 bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                    Guaranteed-to-Run
                  </span>
                )}
              </div>

              {/* Title with level badge inline */}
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
                  Agentic AI Foundations (AWS) equips software developers, AI engineers, and AWS architects
                  with the core skills to design autonomous, goal-driven AI systems using Amazon Bedrock
                  AgentCore, Amazon Q, and Kiro — moving from static LLMs to dynamic, tool-using agents in a
                  market where agentic AI job postings grew 280% year-over-year in 2026.
                </p>
                <p className="mb-6 max-w-2xl text-base leading-relaxed text-white/70">
                  This official AWS course prepares you for the AWS Certified AI Practitioner (AIF-C01)
                  certification and is designed for professionals looking to build production-ready agentic
                  systems. Koenig Solutions delivers official AWS-authorized courseware with 30-day lab access,
                  guided by an AWS Authorized Instructor.
                </p>
              </BannerReadMore>

              {/* Meta Row */}
              <div className="mb-6 mt-[18px] sm:mt-0 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/50">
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
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  <span className="ml-1 font-medium text-yellow-400">{course.rating}</span>
                  <span className="ml-1">({course.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span>{course.enrolled}+ professionals trained</span>
                </div>
              </div>

              {/* AI-based live training, any language — quote-request note */}
              <div className="mb-4 inline-flex w-fit max-w-full items-start gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                <Globe size={18} strokeWidth={1.75} className="mt-0.5 flex-shrink-0 text-sky-300" />
                <p className="text-base font-medium text-sky-200">
                  Training in <span className="font-bold text-white">any language</span>, with <span className="font-bold text-white">AI-based Live Training</span>. Tell us which one and we&apos;ll send you a quote.
                </p>
              </div>

              {/* CTA Buttons — side by side even on mobile. */}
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
              trust="100% Happiness Guarantee · Free Rescheduling · Secure Payment"
              formats={[
                {
                  mode: "1-on-1",
                  price: course.oneOnOnePrice,
                  desc: "Dedicated instructor, your schedule\nAvailable in all languages",
                  badge: "Fastest",
                  badgeColor: "bg-sky-500/15 text-sky-300 border border-sky-500/25",
                  targetFormat: "one-on-one",
                },
                {
                  mode: "Public Batch",
                  price: course.price,
                  desc: "Group class, fixed schedule\nAvailable in all languages",
                  badge: "Most Popular",
                  badgeColor: "bg-koenig-blue/20 text-koenig-blue border border-koenig-blue/30",
                  targetFormat: "public",
                },
                {
                  mode: "AWS Skill Builder",
                  price: course.selfPacedPrice,
                  desc: "Annual subscription, self-paced\nTrainer support included",
                  badge: "Best Value",
                  badgeColor: "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25",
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
                Agentic AI Foundations (AWS) is a one-day, instructor-led course designed to equip technical
                professionals with the core principles of designing and implementing agentic AI systems using
                AWS services. It builds directly toward the AWS Certified AI Practitioner (AIF-C01)
                certification, and according to AWS, over 70% of enterprises are now exploring or piloting
                agentic AI solutions.
              </p>
              <p>
                Participants get hands-on labs in the AWS Console using Amazon Q Developer, Amazon Q Business,
                Kiro, Amazon Bedrock AgentCore, and the Strands Agents SDK. One lab uses Amazon Q Developer to
                generate code, debug applications, and manage pull requests, while other labs cover observability
                and interoperability across multi-agent systems. A key lab project involves chaining Amazon
                Bedrock Agents with AWS Step Functions to execute multi-step reasoning and external tool calls.
              </p>
              <p>
                By the end of this course, you will have the confidence and skills to design, build, and monitor
                agentic AI systems on AWS. Professionals with these skills report salary premiums of up to 25%,
                and all public batches are Guaranteed-to-Run, with optional 1-on-1 training available.
              </p>
            </div></ReadMore>

            {/* What You'll Learn */}
            <h3 className="mb-4 mt-8 text-lg font-bold text-koenig-dark">
              What You&apos;ll Learn
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {course.objectives.map((obj) => (
                <div
                  key={obj}
                  className="flex items-start gap-3 rounded-lg border border-koenig-blue/20 bg-koenig-blue/5 p-4 shadow-sm backdrop-blur-sm"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-koenig-blue text-xs font-bold text-white">
                    &#10003;
                  </span>
                  <span className="text-sm text-koenig-gray">{obj}</span>
                </div>
              ))}
            </div>

            {/* Skills You'll Gain */}
            <h3 className="mb-4 mt-8 text-lg font-bold text-koenig-dark">
              Skills You&apos;ll Gain
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((name) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-koenig-blue/20 bg-koenig-blue/5 px-3 py-1.5 text-xs font-medium text-koenig-accent"
                >
                  {name}
                </span>
              ))}
            </div>

            {/* Topics Covered in This Course */}
            <h3 className="mb-1 mt-8 text-lg font-bold text-koenig-dark">
              Topics <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Covered</span> in This Course
            </h3>
            <p className="mb-4 text-sm text-koenig-muted">
              Extracted directly from the full course curriculum &mdash; every topic below is actually taught, module by module.
            </p>
            <div className="rounded-2xl border border-koenig-border bg-white p-5 shadow-sm">
              <div className="flex flex-wrap gap-2">
                {curriculumTopics.map((topic, idx) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-2 rounded-full border border-koenig-border bg-koenig-light px-3.5 py-1.5 text-xs font-medium text-koenig-dark"
                  >
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#0E7C99]/15 text-[10px] font-bold text-[#0E7C99]">
                      {idx + 1}
                    </span>
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            <h3 className="mb-4 mt-8 text-lg font-bold text-koenig-dark">
              Prerequisites
            </h3>
            <div className="relative overflow-hidden rounded-2xl border border-koenig-blue/30 bg-koenig-light p-6 shadow-sm">
              {/* Top accent bar */}
              <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-koenig-blue/60 via-cyan-400/80 to-koenig-blue/40" />

              <p className="relative mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-koenig-blue">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-koenig-blue/15 ring-1 ring-koenig-blue/30">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                </span>
                Recommended knowledge before taking this course
              </p>
              <ul className="relative space-y-3">
                {course.prerequisites.map((pre) => (
                  <li key={pre} className="flex items-center gap-3 text-sm text-koenig-gray">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-koenig-blue/20 to-cyan-400/20 text-koenig-blue ring-1 ring-koenig-blue/20">
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    {pre}
                  </li>
                ))}
              </ul>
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
                  ["Course Code", course.code],
                  ["Duration", course.duration],
                  ["Level", course.level],
                  ["Vendor", course.vendor],
                  ["Format", course.format],
                  ["Certification", "AWS Certified AI Practitioner"],
                  ["Language", "English, French"],
                  ["Lab Access", "30 days post-training"],
                  ["Exam Code", "AIF-C01"],
                  ["Passing Score", "700 / 1000"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between border-b border-koenig-border/50 pb-2 last:border-0 last:pb-0">
                    <span className="text-koenig-muted">{label}</span>
                    <span className="font-medium text-koenig-dark">{value}</span>
                  </div>
                ))}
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
            Everything you need to know about the AWS Certified AI Practitioner (AIF-C01) exam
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
                  { label: "Exam Name", value: "AIF-C01", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg> },
                  { label: "Exam Cost", value: "$100 USD (1 attempt)", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> },
                  { label: "Format", value: "Multiple choice / multiple response", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg> },
                  { label: "Duration", value: "90 minutes", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
                  { label: "Passing Score", value: "700 (scaled 100-1000)", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
                  { label: "Validity", value: "3 years (renew by retaking AIF-C01)", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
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
      {/* 8. Schedule & Pricing — Interactive Scheduler                */}
      {/* ============================================================ */}
      <CourseScheduler courseTitle={course.title} courseId={course.code} />

      {/* ============================================================ */}
      {/* 8b. Request for More Information Form                        */}
      {/* ============================================================ */}
      <RequestInfoForm courseTitle={course.title} courseCode="AIF101" />

      {/* ============================================================ */}
      {/* 8c. Individual vs Enterprise — benefit cards                 */}
      {/* ============================================================ */}
      <AudienceCards courseTitle={course.title} courseCode="AIF101" />

      {/* ============================================================ */}
      {/* 9. Detailed Curriculum                                       */}
      {/* ============================================================ */}
      <section id="curriculum" className="relative overflow-hidden border-t border-koenig-border bg-koenig-light px-[15px] sm:px-6 py-[15px] sm:py-10">
        <div className="pointer-events-none absolute -right-20 -top-16 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,148,209,0.10) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-60 w-60 rounded-full" style={{ background: 'radial-gradient(circle, rgba(77,191,239,0.08) 0%, transparent 70%)' }} />
        <div className="relative mx-auto max-w-7xl">
          <h2 className="mb-2 text-2xl font-bold text-koenig-dark">
            Course <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Curriculum</span>
          </h2>
          <p className="mb-4 text-sm text-koenig-muted">
            One day of structured learning with hands-on labs and real-world agentic AI scenarios
          </p>

          {/* Timeline accordion */}
          <div className="relative">
            {/* Vertical connecting line — aligns under the inline dots (pl-6 + 7px = 31px) */}
            <div className="absolute left-[27px] sm:left-[31px] top-3 bottom-3 w-px bg-koenig-blue/20" />

            <div className="space-y-0">
              {([
                {
                  open: true,
                  title: "Module 1",
                  subtitle: "Agentic AI Architecture & Decision-Making",
                  topics: ["Agentic AI Fundamentals", "Static LLMs vs. Agents", "Token Optimization", "Decision-Making Design"],
                },
                {
                  open: false,
                  title: "Module 2",
                  subtitle: "Amazon Bedrock Agents & Knowledge Bases",
                  topics: ["Bedrock Agents", "Bedrock Knowledge Bases", "Intelligent Automation", "Agent Configuration"],
                },
                {
                  open: false,
                  title: "Module 3",
                  subtitle: "Workflow, Autonomous & Hybrid Agent Orchestration",
                  topics: ["Workflow Agents", "Autonomous Agents", "Hybrid Agents", "Business Process Automation"],
                },
                {
                  open: false,
                  title: "Module 4",
                  subtitle: "Multi-Step Reasoning & Tool Execution",
                  topics: ["AWS Step Functions", "External Tool Execution", "Multi-Step Reasoning", "Bedrock AgentCore"],
                },
                {
                  open: false,
                  title: "Module 5",
                  subtitle: "Building with Amazon Q, Kiro & Strands Agents SDK",
                  topics: ["Amazon Q Developer", "Amazon Q Business", "Kiro", "Strands Agents SDK"],
                },
                {
                  open: false,
                  title: "Module 6",
                  subtitle: "Monitoring, Observability & Interoperability",
                  topics: ["Agent Observability", "Interoperability", "Performance Optimization", "Cost Efficiency"],
                },
              ] as const).map((day, idx) => (
                <details key={day.title} {...(day.open ? { open: true } : {})} className="group pl-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 pr-4">
                    <div className="flex items-center gap-3">
                      {/* Numbered circle — always beside the title */}
                      <span className="relative z-10 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 border-koenig-blue bg-white text-[10px] font-bold text-koenig-blue transition-all group-open:border-koenig-blue group-open:bg-gradient-to-br group-open:from-koenig-blue group-open:to-cyan-500 group-open:text-white group-open:shadow-md group-open:shadow-koenig-blue/30">
                        {idx + 1}
                      </span>
                      <div>
                        <span className="text-sm font-semibold text-koenig-dark">{day.title}</span>
                        <span className="ml-2 text-sm text-koenig-muted">&mdash; {day.subtitle}</span>
                      </div>
                    </div>
                    <svg className="h-4 w-4 flex-shrink-0 text-koenig-muted transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>

                  <div className="mb-2 ml-6 rounded-xl border border-koenig-blue/10 bg-koenig-blue/5 px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      {day.topics.map((topic) => (
                        <span key={topic} className="rounded-full border border-koenig-blue/20 bg-white px-3.5 py-1 text-xs font-medium text-koenig-accent shadow-sm">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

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
      <CourseFaq faqs={course.faqs} subtitle="Everything you need to know about the Agentic AI Foundations (AWS) training course" />

      {/* ============================================================ */}
      {/* 16. Resources                                                */}
      {/* ============================================================ */}
      <CourseResources />

      {/* ============================================================ */}
      {/* 18. Related Courses                                          */}
      {/* ============================================================ */}
      <section id="related" className="px-[15px] sm:px-6 py-[15px] sm:py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-koenig-dark">Related <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Courses</span></h2>
              <p className="mt-1 text-sm text-koenig-muted">
                Other {course.vendor} Generative AI courses to advance your career
              </p>
            </div>
            <button className="hidden text-sm font-medium text-koenig-blue hover:underline sm:block">
              View All AWS Courses &rarr;
            </button>
          </div>

          <RelatedCourses courses={relatedCourses} />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 19. Certification Path                                       */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden border-t border-koenig-border bg-koenig-light px-[15px] sm:px-6 py-[15px] sm:py-12">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full" style={{ background: "radial-gradient(circle, rgba(6,148,209,0.18) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-[380px] w-[380px] rounded-full" style={{ background: "radial-gradient(circle, rgba(77,191,239,0.16) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(ellipse, rgba(6,148,209,0.07) 0%, transparent 70%)" }} />

        <div className="relative mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mb-[15px] sm:mb-10 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-koenig-blue/20 bg-koenig-blue/8 px-4 py-1 text-xs font-semibold text-koenig-blue">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              Learning Path
            </span>
            <h2 className="mb-2 text-2xl font-bold text-koenig-dark">
              What&apos;s Next After <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">AIF101?</span>
            </h2>
            <p className="text-sm text-koenig-muted">Continue your AWS AI/ML journey after Agentic AI Foundations</p>
          </div>

          <CertificationPath certPath={certPath} />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 21. Money-Back Guarantee                                     */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden px-[15px] sm:px-6 py-[15px] sm:py-14" style={{ background: "#EAF4FB" }}>
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full" style={{ background: "radial-gradient(circle, rgba(34,197,94,0.16) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full" style={{ background: "radial-gradient(circle, rgba(6,148,209,0.20) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(ellipse, rgba(6,148,209,0.10) 0%, transparent 70%)" }} />

        <div className="relative mx-auto max-w-5xl">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16">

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
              <h2 className="mb-3 text-2xl font-bold text-koenig-dark">
                Happiness <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">Guarantee</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-koenig-gray">
                We are so confident in the quality of our training that we back it with a 100% Happiness
                Guarantee. Free rescheduling with 7+ days notice, AWS Guaranteed-to-Run batches, and secure
                payment — every time.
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
                  label: "Free Rescheduling",
                  sub: "7+ days notice",
                  bubble: "bg-koenig-blue/10 text-koenig-blue/70",
                  glow: "rgba(6,148,209,0.18)",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
                    </svg>
                  ),
                  label: "Guaranteed-to-Run",
                  sub: "Even with one student",
                  bubble: "bg-indigo-50 text-indigo-400",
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
                  bubble: "bg-teal-50 text-teal-400",
                  glow: "rgba(20,184,166,0.18)",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  ),
                  label: "30-Day Support",
                  sub: "From your CSM",
                  bubble: "bg-sky-50 text-sky-400",
                  glow: "rgba(14,165,233,0.18)",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="relative overflow-hidden rounded-2xl border border-koenig-border bg-white p-4 shadow-sm"
                >
                  <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${item.bubble}`}>
                    {item.icon}
                  </div>
                  <div className="text-sm font-bold text-koenig-dark">{item.label}</div>
                  <div className="text-[11px] text-koenig-muted">{item.sub}</div>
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
