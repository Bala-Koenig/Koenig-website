"use client";

import type { ReactNode } from "react";

export const SELECT_FORMAT_EVENT = "koenig:az104-select-format";

interface FormatOption {
  mode: string;
  icon: ReactNode;
  points: string[];
  badge?: string;
  badgeColor?: string;
  extraBadge?: string;
  extraBadgeColor?: string;
  cta?: string;
  /** detailTab value in CourseScheduler this row should select when clicked (e.g. "one-on-one", "public", "self-paced"). */
  targetFormat?: string;
}

interface TrainingFormatsCardProps {
  formats: FormatOption[];
  footer?: ReactNode;
}

function selectFormatAndScroll(targetFormat?: string) {
  if (targetFormat) {
    window.dispatchEvent(new CustomEvent(SELECT_FORMAT_EVENT, { detail: targetFormat }));
  }
  document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Reusable button for CTAs elsewhere on the page that should jump to #schedule and pre-select a format tab. */
export function JumpToFormatButton({ targetFormat, className, children }: { targetFormat?: string; className?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={() => selectFormatAndScroll(targetFormat)} className={className}>
      {children}
    </button>
  );
}

/** Banner-side card listing available training formats — no pricing shown here; each row jumps to and filters #schedule. */
export function TrainingFormatsCard({ formats, footer }: TrainingFormatsCardProps) {
  return (
    <div className="w-full rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/80">
        Training Formats
      </h3>

      <div className="space-y-2">
        {formats.map((opt) => (
          <button
            type="button"
            key={opt.mode}
            onClick={() => selectFormatAndScroll(opt.targetFormat)}
            className="relative block w-full rounded-lg border border-white/10 p-2.5 pr-7 text-left transition hover:border-white/25 hover:bg-white/5"
          >
            <div className="mb-1 flex items-center gap-2">
              <span className="text-sm font-semibold text-white">{opt.mode}</span>
              {opt.badge && (
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${opt.badgeColor}`}>
                  {opt.badge}
                </span>
              )}
              {opt.extraBadge && (
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${opt.extraBadgeColor}`}>
                  {opt.extraBadge}
                </span>
              )}
            </div>
            <p className="w-full text-xs text-white/50">{opt.points.join(" · ")}</p>
            {opt.cta && (
              <p className="mt-1 w-full text-xs font-semibold text-green-400">{opt.cta}</p>
            )}
            <svg
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        ))}
      </div>

      {footer && (
        <div className="mt-3 border-t border-white/10 pt-3">
          {footer}
        </div>
      )}
    </div>
  );
}
