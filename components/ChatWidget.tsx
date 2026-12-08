"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

const PROACTIVE_DELAY_MS = 30000;
const SESSION_KEY = "koenig_chat_proactive_shown";
const BRAND_BLUE = "#1A73E8";

const SKIP_PREFIXES = ["/checkout", "/cart", "/payment"];

const COURSE_PAGES: { prefix: string; name: string }[] = [
  { prefix: "/courses/az-104", name: "AZ-104: Microsoft Azure Administrator" },
  { prefix: "/agentic-ai-certification", name: "Agentic AI Foundations (AWS)" },
  { prefix: "/cisa-training-certification-course", name: "CISA – Certified Information Systems Auditor" },
  { prefix: "/iso-27001-lead-implementer-training", name: "ISO/IEC 27001 Lead Implementer (PECB)" },
  { prefix: "/sap-finance-course", name: "SAP S/4HANA Finance (TS4F01)" },
];

const VENDOR_PAGES: { prefix: string; name: string }[] = [
  { prefix: "/microsoft-v2", name: "Microsoft" },
  { prefix: "/microsoft", name: "Microsoft" },
  { prefix: "/technologies/power-platform", name: "Power Platform" },
  { prefix: "/technologies", name: "the technology" },
];

function isSkippedPath(pathname: string) {
  return SKIP_PREFIXES.some((p) => pathname.startsWith(p) || pathname.includes(p));
}

function getPageGreeting(pathname: string): string {
  const course = COURSE_PAGES.find((c) => pathname.startsWith(c.prefix));
  if (course) return `Need help choosing a date for ${course.name}?`;

  const vendor = VENDOR_PAGES.find((v) => pathname.startsWith(v.prefix));
  if (vendor) return `Need help picking the right ${vendor.name} course?`;

  if (pathname === "/" || pathname === "/bala-homepage") {
    return "Looking for the right course to get certified?";
  }

  return "Have a question? We're here to help.";
}

const QUICK_REPLIES = ["See next batches", "Talk to an advisor"] as const;

export function ChatWidget() {
  const pathname = usePathname() || "/";
  const skip = isSkippedPath(pathname);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [quickReplyNote, setQuickReplyNote] = useState<string | null>(null);

  const greeting = useMemo(() => getPageGreeting(pathname), [pathname]);

  useEffect(() => {
    if (skip) return;
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const timer = setTimeout(() => {
      setChatOpen(true);
      sessionStorage.setItem(SESSION_KEY, "1");
    }, PROACTIVE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [pathname, skip]);

  if (skip) return null;

  function handleQuickReply(reply: string) {
    if (reply === "Talk to an advisor") {
      window.location.href = "/contact";
      return;
    }
    setQuickReplyNote("Great — our team will share the next available batches shortly!");
  }

  return (
    <>
      {/* Popup — always rendered, toggled via opacity/translateY */}
      <div
        className="fixed z-50 overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300"
        style={{
          bottom: "7rem",
          right: "1rem",
          width: "calc(100vw - 2rem)",
          maxWidth: "340px",
          opacity: chatOpen ? 1 : 0,
          transform: chatOpen ? "translateY(0)" : "translateY(20px)",
          pointerEvents: chatOpen ? "auto" : "none",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 p-3" style={{ background: BRAND_BLUE }}>
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => setChatOpen(false)}
              aria-label="Minimize chat"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white/10"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L8.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">Koenig Support</p>
              <p className="text-xs text-white/80">Online</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => { window.location.href = "/contact"; }}
              className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
              style={{ color: BRAND_BLUE }}
            >
              Get in Touch
            </button>
            <button
              onClick={() => setChatOpen(false)}
              className="text-white/80 transition-colors hover:text-white"
              aria-label="Close chat"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-3 p-4" style={{ background: "#F8F9FA" }}>
          <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-gray-200 p-3 text-sm text-gray-700">
            👋 {greeting}
          </div>
          {quickReplyNote && (
            <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-gray-200 p-3 text-sm text-gray-700">
              {quickReplyNote}
            </div>
          )}
          {/* Quick replies */}
          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                onClick={() => handleQuickReply(q)}
                className="cursor-pointer rounded-full border bg-white px-3 py-1 text-sm transition-all duration-150"
                style={{ borderColor: BRAND_BLUE, color: BRAND_BLUE }}
                onMouseEnter={(e) => { e.currentTarget.style.background = BRAND_BLUE; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = BRAND_BLUE; }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Footer / input */}
        <div className="flex gap-2 border-t border-gray-200 bg-white p-3">
          <input
            type="text"
            placeholder="Type a message..."
            aria-label="Chat message"
            value={chatMsg}
            onChange={(e) => setChatMsg(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") setChatMsg(""); }}
            className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none transition-colors focus:border-[#1A73E8]"
          />
          <button
            onClick={() => setChatMsg("")}
            aria-label="Send"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-opacity hover:opacity-90"
            style={{ background: BRAND_BLUE }}
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Floating chat button */}
      <button
        onClick={() => setChatOpen((v) => !v)}
        aria-label="Open chat"
        className="fixed z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-2xl transition-transform duration-200 hover:scale-105 sm:h-14 sm:w-14"
        style={{ bottom: "1rem", right: "1rem", background: BRAND_BLUE }}
      >
        {/* Ping ring */}
        <span className="absolute inset-0 animate-ping rounded-full opacity-40" style={{ background: BRAND_BLUE }} />
        {/* Icon toggles */}
        {chatOpen ? (
          <svg className="relative h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="relative h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
          </svg>
        )}
      </button>
    </>
  );
}
