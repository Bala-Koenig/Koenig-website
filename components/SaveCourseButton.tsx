"use client";

import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";

const SAVED_KEY = "koenig:saved-courses";
const SIGNED_IN_KEY = "koenig:signed-in-provider";
const SIGNED_IN_EMAIL_KEY = "koenig:signed-in-email";
const SIGNED_IN_NAME_KEY = "koenig:signed-in-name";
const SAVED_CHANGED_EVENT = "koenig:saved-changed";

const MOCK_PROFILES: Record<"google" | "linkedin", { name: string; email: string }> = {
  google: { name: "Arjun Mehta", email: "arjun.mehta@gmail.com" },
  linkedin: { name: "Arjun Mehta", email: "arjun.mehta@outlook.com" },
};

export type SavedCourse = { id: string; title: string; url?: string; savedAt: number };

function readSaved(): SavedCourse[] {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.map((item) =>
      typeof item === "string"
        ? { id: item, title: item, savedAt: Date.now() }
        : { savedAt: Date.now(), ...item }
    );
  } catch {
    return [];
  }
}

function currentUrl(): string {
  return window.location.pathname + window.location.search + window.location.hash;
}

function writeSaved(list: SavedCourse[]) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  } catch {
    /* localStorage unavailable (private mode, etc.) — fail silently, nothing to persist */
  }
  window.dispatchEvent(new Event(SAVED_CHANGED_EVENT));
}

function readSignedInProvider(): string | null {
  try {
    return localStorage.getItem(SIGNED_IN_KEY);
  } catch {
    return null;
  }
}

function readSignedInEmail(): string | null {
  try {
    return localStorage.getItem(SIGNED_IN_EMAIL_KEY);
  } catch {
    return null;
  }
}

function deriveFirstName(email: string): string {
  const local = email.split("@")[0] ?? "";
  const first = local.split(/[.\-_+0-9]+/).filter(Boolean)[0] ?? local;
  return first ? first.charAt(0).toUpperCase() + first.slice(1).toLowerCase() : "";
}

function readSignedInName(): string | null {
  try {
    return localStorage.getItem(SIGNED_IN_NAME_KEY);
  } catch {
    return null;
  }
}

export function getSavedCourses(): SavedCourse[] {
  return readSaved();
}

export function getSignedInProvider(): string | null {
  return readSignedInProvider();
}

export function getSignedInEmail(): string | null {
  return readSignedInEmail();
}

export function getSignedInName(): string {
  const name = readSignedInName();
  if (name) return name;
  const email = readSignedInEmail();
  return email ? deriveFirstName(email) : "";
}

export function signInWithMockProvider(provider: "google" | "linkedin") {
  const profile = MOCK_PROFILES[provider];
  try {
    localStorage.setItem(SIGNED_IN_KEY, provider);
    localStorage.setItem(SIGNED_IN_EMAIL_KEY, profile.email);
    localStorage.setItem(SIGNED_IN_NAME_KEY, profile.name);
  } catch {
    /* localStorage unavailable — sign-in lasts for this session only */
  }
  window.dispatchEvent(new Event(SAVED_CHANGED_EVENT));
}

export function signInWithIdentifier(identifier: string) {
  const trimmed = identifier.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const name = isEmail ? deriveFirstName(trimmed) : "Member";
  try {
    localStorage.setItem(SIGNED_IN_KEY, "identifier");
    localStorage.setItem(SIGNED_IN_EMAIL_KEY, trimmed);
    localStorage.setItem(SIGNED_IN_NAME_KEY, name);
  } catch {
    /* localStorage unavailable — sign-in lasts for this session only */
  }
  window.dispatchEvent(new Event(SAVED_CHANGED_EVENT));
}

export function removeSavedCourse(id: string) {
  writeSaved(readSaved().filter((c) => c.id !== id));
}

export function signOutOfSavedCourses() {
  try {
    localStorage.removeItem(SIGNED_IN_KEY);
    localStorage.removeItem(SIGNED_IN_EMAIL_KEY);
    localStorage.removeItem(SIGNED_IN_NAME_KEY);
  } catch {
    /* localStorage unavailable — nothing to clear */
  }
  window.dispatchEvent(new Event(SAVED_CHANGED_EVENT));
}

export { SAVED_CHANGED_EVENT };

function HeartIcon({ filled, variant }: { filled: boolean; variant: "light" | "dark" }) {
  const idleStroke = variant === "dark" ? "#fff" : "#0694D1";
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24"
      fill={filled ? "#ef4444" : "none"}
      stroke={filled ? "#ef4444" : idleStroke}
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

function SignInModal({ courseTitle, onClose, onSignedIn }: { courseTitle: string; onClose: () => void; onSignedIn: (provider: "google" | "linkedin") => void }) {
  return createPortal(
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 9998, background: "rgba(7,30,46,0.45)", backdropFilter: "blur(3px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 9999, width: "calc(100vw - 32px)", maxWidth: 400, background: "linear-gradient(160deg,#EAF6FD 0%,#F7FCFF 100%)", border: "1px solid rgba(6,148,209,0.15)", borderRadius: 20, padding: "32px 28px 28px", boxShadow: "0 24px 60px rgba(6,148,209,0.22)", fontFamily: "inherit" }}>
        <button onClick={onClose} aria-label="Close" style={{ position: "absolute", top: 14, right: 14, width: 30, height: 30, borderRadius: "50%", background: "rgba(6,148,209,0.08)", border: "none", color: "#0694D1", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ width: 44, height: 44, flexShrink: 0, borderRadius: "50%", background: "rgba(239,68,68,0.1)", border: "1.5px solid rgba(239,68,68,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444" stroke="none"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" /></svg>
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#071e2e", lineHeight: 1.25 }}>Sign in to save courses</div>
        </div>

        <div style={{ fontSize: 13, color: "#5b7690", lineHeight: 1.6, marginBottom: 18 }}>
          Save <strong style={{ color: "#071e2e" }}>{courseTitle}</strong> to your account and come back to it anytime from My Courses. We&apos;ll also let you know when a new batch opens or seats run low.
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button
            type="button"
            onClick={() => onSignedIn("google")}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid rgba(6,148,209,0.2)", background: "#fff", color: "#1f2937", fontSize: 13.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            <svg width="17" height="17" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.1 8 3l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.9 1.1 8 3l5.7-5.7C34.5 6.1 29.5 4 24 4c-7.5 0-14 4.3-17.7 10.7z"/><path fill="#4CAF50" d="M24 44c5.4 0 10.3-1.9 14-5.4l-6.4-5.4C29.5 34.8 26.9 35.7 24 35.7c-5.2 0-9.7-3.5-11.3-8.3l-6.6 5.1C9.9 39.6 16.4 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.4 5.4C40.1 36.9 44 31.1 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => onSignedIn("linkedin")}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", padding: "11px 14px", borderRadius: 10, border: "none", background: "#0A66C2", color: "#fff", fontSize: 13.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56z"/></svg>
            Continue with LinkedIn
          </button>
        </div>

        <div style={{ textAlign: "center", fontSize: 11, color: "#90a7ba", marginTop: 18 }}>
          One click, no form to fill.
        </div>
      </div>
    </>,
    document.body
  );
}

export function SaveCourseButton({
  courseId,
  courseTitle,
  className,
  style,
  size = 26,
  variant = "light",
}: {
  courseId: string;
  courseTitle: string;
  className?: string;
  style?: React.CSSProperties;
  size?: number;
  /** "dark" — translucent glass pill for use over dark/hero backgrounds. */
  variant?: "light" | "dark";
}) {
  const [saved, setSaved] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(readSaved().some((c) => c.id === courseId));
    sync();
    window.addEventListener(SAVED_CHANGED_EVENT, sync);
    return () => window.removeEventListener(SAVED_CHANGED_EVENT, sync);
  }, [courseId]);

  const toggle = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!readSignedInProvider()) {
        setShowModal(true);
        return;
      }
      const list = readSaved();
      const next = saved
        ? list.filter((c) => c.id !== courseId)
        : [...list, { id: courseId, title: courseTitle, url: currentUrl(), savedAt: Date.now() }];
      writeSaved(next);
      setSaved(!saved);
    },
    [saved, courseId, courseTitle]
  );

  const handleSignedIn = useCallback(
    (provider: "google" | "linkedin") => {
      signInWithMockProvider(provider);
      const list = readSaved();
      if (!list.some((c) => c.id === courseId))
        writeSaved([...list, { id: courseId, title: courseTitle, url: currentUrl(), savedAt: Date.now() }]);
      else window.dispatchEvent(new Event(SAVED_CHANGED_EVENT));
      setSaved(true);
      setShowModal(false);
    },
    [courseId, courseTitle]
  );

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={saved}
        aria-label={saved ? "Remove from saved courses" : "Save course"}
        title={saved ? "Saved" : "Save course"}
        className={className}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: variant === "dark" ? "rgba(255,255,255,0.12)" : "#fff",
          border: variant === "dark" ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(6,148,209,0.18)",
          backdropFilter: variant === "dark" ? "blur(4px)" : undefined,
          boxShadow: variant === "dark" ? "none" : "0 2px 6px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          padding: 0,
          flexShrink: 0,
          ...style,
        }}
      >
        <HeartIcon filled={saved} variant={variant} />
      </button>
      {showModal && (
        <SignInModal courseTitle={courseTitle} onClose={() => setShowModal(false)} onSignedIn={handleSignedIn} />
      )}
    </>
  );
}
