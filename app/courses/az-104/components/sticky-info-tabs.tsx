"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                               */
/* ------------------------------------------------------------------ */

interface Review {
  name: string;
  role: string;
  company: string;
  stars: number;
  text: string;
  date: string;
}

interface RatingRow {
  stars: number;
  pct: number;
}

interface StickyInfoTabsProps {
  reviews?: Review[];
  ratingDistribution?: RatingRow[];
  reviewCount?: number;
}

/* ------------------------------------------------------------------ */
/*  Career Outcomes data                                                */
/* ------------------------------------------------------------------ */

const jobRoles = ["Azure Administrator", "Cloud Engineer", "Systems Administrator", "DevOps Engineer", "Infrastructure Engineer", "Cloud Consultant"];
const companies = ["Microsoft", "Amazon", "Deloitte", "Accenture", "Wipro", "Infosys", "TCS", "Capgemini", "IBM", "Google"];
const whoShouldAttend = [
  { text: "IT professionals and sysadmins moving on-prem infrastructure skills to Azure", fit: true },
  { text: "Candidates preparing for the AZ-104 exam to earn the Azure Administrator Associate certification", fit: true },
  { text: "Team members responsible for identity, storage, compute, and virtual networks in Azure", fit: true },
  { text: "Not for complete beginners — basic networking and Windows/Linux admin experience recommended", fit: false },
];

/* ------------------------------------------------------------------ */
/*  Mobile paged cards helper                                           */
/* ------------------------------------------------------------------ */

function PagedCards<T>({ items, page, setPage, renderCard, cols = "md:grid-cols-2" }: {
  items: T[];
  page: number;
  setPage: (p: number) => void;
  renderCard: (item: T, idx: number) => React.ReactNode;
  cols?: string;
}) {
  const totalPages = items.length;
  const touchX = useRef(0);
  return (
    <>
      <div className={`hidden md:grid gap-5 ${cols}`}>
        {items.map((item, idx) => renderCard(item, idx))}
      </div>
      <div
        className="md:hidden"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const delta = touchX.current - e.changedTouches[0].clientX;
          if (Math.abs(delta) > 50) {
            if (delta > 0) setPage(Math.min(totalPages - 1, page + 1));
            else setPage(Math.max(0, page - 1));
          }
        }}
      >
        <div className="grid gap-5">{renderCard(items[page], page)}</div>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-koenig-blue/20 bg-white text-koenig-blue shadow-sm transition hover:bg-koenig-blue hover:text-white disabled:opacity-30 disabled:cursor-not-allowed">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 19l-7-7 7-7"/></svg>
          </button>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i)}
                className={`rounded-full transition-all ${i === page ? "h-2 w-5 bg-koenig-blue" : "h-2 w-2 bg-koenig-blue/25 hover:bg-koenig-blue/50"}`} />
            ))}
          </div>
          <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page === totalPages - 1}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-koenig-blue/20 bg-white text-koenig-blue shadow-sm transition hover:bg-koenig-blue hover:text-white disabled:opacity-30 disabled:cursor-not-allowed">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                           */
/* ------------------------------------------------------------------ */

interface SalaryTier { level: string; range: string }
interface SalaryData { increase: string; regionLabel: string; tiers: SalaryTier[]; source: string }

const SALARY: Record<string, SalaryData> = {
  IN: {
    increase: "+35%",
    regionLabel: "Typical Salary Range (India)",
    tiers: [
      { level: "Entry",  range: "₹6–10 LPA"  },
      { level: "Mid",    range: "₹12–22 LPA" },
      { level: "Senior", range: "₹22–40 LPA" },
    ],
    source: "Glassdoor / LinkedIn 2025",
  },
  default: {
    increase: "+26%",
    regionLabel: "Typical Salary Range (Global)",
    tiers: [
      { level: "Entry",  range: "$75,000–$95,000"   },
      { level: "Mid",    range: "$95,000–$120,000"  },
      { level: "Senior", range: "$120,000–$145,000" },
    ],
    source: "Glassdoor / LinkedIn 2025",
  },
};

export function StickyInfoTabs(_props: StickyInfoTabsProps = {}) {
  const [careerPage, setCareerPage] = useState(0);
  const [country, setCountry] = useState<string>("default");

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((r) => r.json())
      .then((d) => { if (d?.country_code) setCountry(d.country_code); })
      .catch(() => {});
  }, []);

  const salary = SALARY[country] ?? SALARY.default;

  const careerCards: React.ReactNode[] = [
    /* Salary */
    <div key="salary" className="relative overflow-hidden rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-green-400/60 via-emerald-400/80 to-green-400/30" />
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
        </div>
        <div className="flex flex-1 items-center justify-between">
          <h3 className="text-sm font-bold text-koenig-dark">Salary Impact</h3>
          <div className="text-2xl font-bold text-green-600">{salary.increase}</div>
        </div>
      </div>
      <p className="mb-4 text-xs leading-relaxed text-koenig-gray">Average salary increase reported after obtaining the AZ-104 certification</p>
      <div className="rounded-xl bg-green-50/60 px-4 py-3 ring-1 ring-green-100">
        <div className="mb-2.5 text-[10px] font-semibold uppercase tracking-wide text-green-700/70">{salary.regionLabel}</div>
        <div className="space-y-2">
          {salary.tiers.map((tier) => (
            <div key={tier.level} className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-green-700/70 w-12">{tier.level}</span>
              <div className="flex-1 mx-3 h-px bg-green-200/60" />
              <span className="text-xs font-bold text-green-700">{tier.range}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[10px] text-green-600/60">*Source: {salary.source}</p>
      </div>
    </div>,

    /* Job Roles */
    <div key="job-roles" className="relative overflow-hidden rounded-2xl border border-koenig-blue/10 bg-white p-6 shadow-sm">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-koenig-blue/60 via-cyan-400/80 to-koenig-blue/30" />
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-koenig-blue/10 text-koenig-blue">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
          </svg>
        </div>
        <div className="flex flex-1 items-center justify-between">
          <h3 className="text-sm font-bold text-koenig-dark">Job Roles</h3>
          <span className="text-2xl font-bold text-koenig-blue">{jobRoles.length}</span>
        </div>
      </div>
      <ul className="space-y-2">
        {jobRoles.map((role) => (
          <li key={role} className="flex items-center gap-2.5 text-xs text-koenig-gray">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-koenig-blue/10 text-koenig-blue">
              <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            {role}
          </li>
        ))}
      </ul>
    </div>,

    /* Who Should Attend */
    <div key="who-should-attend" className="relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-400/60 via-purple-400/80 to-violet-400/30" />
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="19 11 21 13 17 17"/>
          </svg>
        </div>
        <div className="flex flex-1 items-center justify-between">
          <h3 className="text-sm font-bold text-koenig-dark">Who Should Attend</h3>
        </div>
      </div>
      <ul className="space-y-2">
        {whoShouldAttend.map((item) => (
          <li key={item.text} className="flex items-start gap-2.5 text-xs text-koenig-gray">
            <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${item.fit ? "bg-violet-100 text-violet-600" : "bg-rose-100 text-rose-500"}`}>
              {item.fit ? (
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              ) : (
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              )}
            </span>
            {item.text}
          </li>
        ))}
      </ul>
    </div>,

    /* Companies Hiring */
    <div key="companies" className="relative overflow-hidden rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400/60 via-sky-400/80 to-cyan-400/30" />
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </div>
        <div className="flex flex-1 items-center justify-between">
          <h3 className="text-sm font-bold text-koenig-dark">Companies Hiring</h3>
          <span className="text-2xl font-bold text-cyan-600">5,000+</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {companies.map((company) => (
          <span key={company} className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-[11px] font-medium text-cyan-800">
            {company}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[10px] text-koenig-muted">
        and 5,000+ organizations worldwide seeking AZ-104 certified professionals
      </p>
    </div>,
  ];

  return (
    <div className="border-t border-koenig-border bg-white">
      <div className="mx-auto max-w-7xl px-[15px] sm:px-6 py-[15px] sm:py-10">

        {/* ── Career Outcomes ── */}
        <div className="space-y-5">
          <h2 className="mb-6 text-center text-2xl font-bold text-koenig-dark">
            Career{" "}
            <span className="bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-transparent">
              Outcomes
            </span>
          </h2>

          {/* Hero stat banner */}
          <div className="relative overflow-hidden rounded-2xl border border-koenig-blue/15 bg-white p-8 text-center" style={{ boxShadow: "0 4px 24px rgba(6,148,209,0.10)" }}>
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full" style={{ background: "radial-gradient(circle, rgba(6,148,209,0.12) 0%, transparent 70%)" }} />
            <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full" style={{ background: "radial-gradient(circle, rgba(77,191,239,0.10) 0%, transparent 70%)" }} />
            <div className="relative">
              <div className="mb-1 bg-gradient-to-r from-koenig-blue to-cyan-400 bg-clip-text text-5xl font-bold text-transparent">86%</div>
              <p className="text-sm text-koenig-muted">of AZ-104 certified professionals report career advancement within 6 months</p>
            </div>
          </div>

          <PagedCards
            items={careerCards}
            page={careerPage}
            setPage={setCareerPage}
            cols="md:grid-cols-2 lg:grid-cols-4"
            renderCard={(card) => card}
          />
        </div>

      </div>
    </div>
  );
}
