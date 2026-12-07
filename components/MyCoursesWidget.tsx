"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  getSavedCourses,
  getSignedInProvider,
  getSignedInEmail,
  getSignedInName,
  removeSavedCourse,
  signOutOfSavedCourses,
  SAVED_CHANGED_EVENT,
  type SavedCourse,
} from "./SaveCourseButton";
import { ReferFriendButton } from "./ReferFriendButton";

function formatSavedAt(savedAt: number): string {
  return new Date(savedAt).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function MyCoursesWidget() {
  const [signedIn, setSignedIn] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState<SavedCourse[]>([]);
  const [open, setOpen] = useState(false);

  const sync = useCallback(() => {
    setSignedIn(getSignedInProvider());
    setEmail(getSignedInEmail());
    setName(getSignedInName());
    setSaved(getSavedCourses());
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener(SAVED_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SAVED_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [sync]);

  if (!signedIn) return null;

  return (
    <div style={{ position: "fixed", top: 16, right: 16, zIndex: 9500, fontFamily: "inherit" }}>
      {open && (
        <div
          style={{
            position: "absolute",
            top: 54,
            right: 0,
            width: 300,
            maxHeight: 400,
            display: "flex",
            flexDirection: "column",
            background: "linear-gradient(160deg,#EAF6FD 0%,#F7FCFF 100%)",
            border: "1px solid rgba(6,148,209,0.18)",
            borderRadius: 16,
            boxShadow: "0 16px 48px rgba(6,148,209,0.25)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "14px 16px",
              borderBottom: "1px solid rgba(6,148,209,0.12)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    flexShrink: 0,
                    borderRadius: "50%",
                    background: "#0694D1",
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {(name || email || "?").charAt(0).toUpperCase()}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#071e2e", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {name || "My Account"}
                  </div>
                  {email && (
                    <div style={{ fontSize: 10.5, color: "#5b7690", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {email}
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                style={{
                  width: 24,
                  height: 24,
                  flexShrink: 0,
                  borderRadius: "50%",
                  background: "rgba(6,148,209,0.08)",
                  border: "none",
                  color: "#0694D1",
                  fontSize: 12,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#0694D1", marginTop: 10 }}>
              My Courses{saved.length > 0 ? ` (${saved.length})` : ""}
            </div>
          </div>

          <div style={{ overflowY: "auto", padding: saved.length ? "8px 8px" : "20px 16px" }}>
            {saved.length === 0 ? (
              <div style={{ textAlign: "center", color: "#5b7690", fontSize: 12.5, lineHeight: 1.6 }}>
                No saved courses yet. Tap the heart icon on any course to save it here.
              </div>
            ) : (
              saved.map((c) => (
                <div
                  key={c.id}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    padding: "9px 8px",
                    borderRadius: 10,
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link
                      href={c.url ?? "#"}
                      onClick={() => setOpen(false)}
                      style={{
                        display: "block",
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#071e2e",
                        lineHeight: 1.4,
                        textDecoration: "none",
                      }}
                    >
                      {c.title}
                    </Link>
                    <div style={{ fontSize: 10.5, color: "#5b7690", marginTop: 2 }}>
                      Saved {formatSavedAt(c.savedAt)}
                    </div>
                  </div>
                  <button
                    onClick={() => removeSavedCourse(c.id)}
                    aria-label="Remove from saved courses"
                    title="Remove"
                    style={{
                      width: 26,
                      height: 26,
                      flexShrink: 0,
                      marginTop: 2,
                      borderRadius: "50%",
                      background: "#fff",
                      border: "1px solid rgba(6,148,209,0.18)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="#ef4444" stroke="none">
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>

          <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(6,148,209,0.1)" }}>
            <ReferFriendButton />
          </div>

          <button
            onClick={() => {
              signOutOfSavedCourses();
              setOpen(false);
            }}
            style={{
              padding: "10px 16px",
              fontSize: 11.5,
              fontWeight: 700,
              color: "#5b7690",
              background: "rgba(6,148,209,0.05)",
              border: "none",
              borderTop: "1px solid rgba(6,148,209,0.1)",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Sign out
          </button>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="My Courses"
        title={name || "My Courses"}
        style={{
          position: "relative",
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: name ? "#0694D1" : "#fff",
          border: "1px solid rgba(6,148,209,0.2)",
          boxShadow: "0 4px 14px rgba(6,148,209,0.22)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {name ? (
          <span style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>{name.charAt(0).toUpperCase()}</span>
        ) : (
          <svg width="17" height="17" viewBox="0 0 24 24" fill={saved.length ? "#ef4444" : "none"} stroke={saved.length ? "#ef4444" : "#0694D1"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        )}
        {saved.length > 0 && (
          <span
            style={{
              position: "absolute",
              top: -4,
              right: -4,
              minWidth: 18,
              height: 18,
              padding: "0 4px",
              borderRadius: 9,
              background: "#0694D1",
              color: "#fff",
              fontSize: 10,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #fff",
            }}
          >
            {saved.length}
          </span>
        )}
      </button>
    </div>
  );
}
