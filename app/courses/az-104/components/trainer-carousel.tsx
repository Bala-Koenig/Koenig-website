"use client";

import { useState } from "react";

interface Trainer {
  name: string;
  certifications: number;
  bio: string;
  email: string;
  experienceYears: string;
  initials?: string;
}

const TRAINERS: Trainer[] = [
  {
    name: "Aloysious Ambrose",
    certifications: 23,
    bio: "Microsoft Certified Trainer | Cloud, Identity & Modern Endpoint Management Consultant With over 14 years of experience in Information Technology, specializing in Microsoft 365, Azure, and endpoint management solutions for enterprise clients.",
    email: "aloysious.ambrose@koenig-solutions.com",
    experienceYears: "14+",
  },
  {
    name: "Girish Kumar",
    certifications: 14,
    bio: "Working as Sr. Corporate Trainer at Koenig Solutions Limited for the past 18 years. Delivering training/support to corporate clients and individual learners across a wide range of Microsoft technologies.",
    email: "girish.kumar@koenig-solutions.com",
    experienceYears: "18+",
    initials: "GK",
  },
  {
    name: "Indu Bhushan Saxena",
    certifications: 18,
    bio: "To obtain a creative and challenging position in an organization that gives me an opportunity for self-improvement and leadership, while delivering high-quality, hands-on technical training to IT professionals.",
    email: "Indubhushan.saxena@koenig-solutions.com",
    experienceYears: "",
  },
  // Placeholder trainers — replace with verified data
  {
    name: "Trainer Name",
    certifications: 12,
    bio: "Placeholder bio — replace with verified trainer details once available.",
    email: "trainer.name@koenig-solutions.com",
    experienceYears: "10+",
    initials: "TN",
  },
  {
    name: "Trainer Name",
    certifications: 15,
    bio: "Placeholder bio — replace with verified trainer details once available.",
    email: "trainer.name2@koenig-solutions.com",
    experienceYears: "12+",
    initials: "TN",
  },
  {
    name: "Trainer Name",
    certifications: 9,
    bio: "Placeholder bio — replace with verified trainer details once available.",
    email: "trainer.name3@koenig-solutions.com",
    experienceYears: "8+",
    initials: "TN",
  },
  {
    name: "Trainer Name",
    certifications: 20,
    bio: "Placeholder bio — replace with verified trainer details once available.",
    email: "trainer.name4@koenig-solutions.com",
    experienceYears: "16+",
    initials: "TN",
  },
  {
    name: "Trainer Name",
    certifications: 11,
    bio: "Placeholder bio — replace with verified trainer details once available.",
    email: "trainer.name5@koenig-solutions.com",
    experienceYears: "9+",
    initials: "TN",
  },
  {
    name: "Trainer Name",
    certifications: 17,
    bio: "Placeholder bio — replace with verified trainer details once available.",
    email: "trainer.name6@koenig-solutions.com",
    experienceYears: "13+",
    initials: "TN",
  },
];

function TrainerCard({ trainer }: { trainer: Trainer }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col rounded-2xl border border-koenig-border bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-3">
        {trainer.initials ? (
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-koenig-navy text-sm font-bold text-white">
            {trainer.initials}
          </span>
        ) : (
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-koenig-blue/10 text-koenig-blue">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>
          </span>
        )}
        <div>
          <div className="text-sm font-bold text-koenig-dark">{trainer.name}</div>
          <div className="text-xs text-koenig-muted">Koenig Trainer &middot; {trainer.certifications} certifications</div>
        </div>
      </div>

      <p className={`text-sm leading-relaxed text-koenig-gray ${expanded ? "" : "line-clamp-3"}`}>
        {trainer.bio}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="mt-1 self-start text-sm font-semibold text-koenig-blue hover:text-koenig-accent transition"
      >
        {expanded ? "Read less" : "Read more"}
      </button>

      <div className="mt-4 flex items-center gap-2 border-t border-koenig-border/70 pt-3">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-koenig-blue">
          <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" />
        </svg>
        <a href={`mailto:${trainer.email}`} className="truncate text-xs font-medium text-koenig-blue hover:underline">
          {trainer.email}
        </a>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-koenig-border/70 pt-3">
        {trainer.experienceYears ? (
          <span className="text-xs text-koenig-muted">
            Experience: <span className="font-bold text-koenig-dark">{trainer.experienceYears} years</span>
          </span>
        ) : <span />}
        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#0A66C2] text-white">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.56V9h3.554v11.452z"/></svg>
        </span>
      </div>
    </div>
  );
}

const PAGE_SIZE = 3;

export function TrainerCarousel() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(TRAINERS.length / PAGE_SIZE);
  const visible = TRAINERS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section id="trainers" className="border-t border-koenig-border bg-white px-[15px] sm:px-6 py-[15px] sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-koenig-blue">Our Support System</span>
          <h2 className="mb-2 text-2xl font-bold text-koenig-dark">
            Meet the Experts Invested in <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">Your Success</span>
          </h2>
          <p className="text-sm text-koenig-muted">Certified instructors and course authors who guide you from the first session to certification</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {visible.map((trainer) => (
            <TrainerCard key={trainer.name + trainer.email} trainer={trainer} />
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition ${page === 0 ? "cursor-not-allowed bg-koenig-light text-koenig-muted/50" : "bg-koenig-light text-koenig-dark hover:bg-koenig-border"}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <span className="text-sm font-semibold text-koenig-muted">{page + 1} / {totalPages}</span>
          <button
            type="button"
            disabled={page === totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition ${page === totalPages - 1 ? "cursor-not-allowed bg-koenig-light text-koenig-muted/50" : "bg-koenig-navy text-white hover:bg-koenig-dark"}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
