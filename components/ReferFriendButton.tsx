"use client";

import { useState, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  getSignedInProvider,
  getSignedInEmail,
  signInWithIdentifier,
} from "./SaveCourseButton";

function referralCodeFor(email: string): string {
  let hash = 0;
  for (let i = 0; i < email.length; i++) hash = (hash * 31 + email.charCodeAt(i)) >>> 0;
  return hash.toString(36).toUpperCase().slice(0, 6);
}

function referralLinkFor(email: string): string {
  const code = referralCodeFor(email);
  return `${window.location.origin}${window.location.pathname}?ref=${code}`;
}

function GiftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

function LoginPromptModal({ onClose, onSignedIn }: { onClose: () => void; onSignedIn: (identifier: string) => void }) {
  const [value, setValue] = useState("");
  const valid = value.trim().length > 3;

  const submit = () => {
    if (valid) onSignedIn(value.trim());
  };

  return createPortal(
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 9998, background: "rgba(7,30,46,0.45)", backdropFilter: "blur(3px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 9999, width: "calc(100vw - 32px)", maxWidth: 420, background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 24px 60px rgba(6,148,209,0.25)", fontFamily: "inherit" }}>
        {/* Decorative blobs */}
        <div style={{ position: "absolute", top: -30, right: -20, width: 140, height: 110, background: "linear-gradient(135deg,#0694D1,#22d3ee)", opacity: 0.18, borderRadius: "60% 40% 55% 45% / 50% 55% 45% 50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -35, left: -25, width: 120, height: 100, background: "linear-gradient(135deg,#22d3ee,#0694D1)", opacity: 0.14, borderRadius: "55% 45% 40% 60% / 45% 50% 50% 55%", pointerEvents: "none" }} />

        <button onClick={onClose} aria-label="Close" style={{ position: "absolute", top: 14, right: 14, zIndex: 1, width: 28, height: 28, borderRadius: "50%", background: "#071e2e", border: "none", color: "#fff", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>

        <div style={{ position: "relative", padding: "32px 28px 28px" }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#071e2e", lineHeight: 1.25 }}>Welcome!</div>
          <div style={{ fontSize: 13.5, color: "#5b7690", marginTop: 4, marginBottom: 20 }}>Sign up or login to get your referral link</div>

          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Enter your phone number or email"
            autoFocus
            style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 10, border: "1px solid rgba(6,148,209,0.25)", background: "#fff", color: "#071e2e", fontSize: 13.5, fontFamily: "inherit", marginBottom: 14, outline: "none" }}
          />

          <button
            type="button"
            disabled={!valid}
            onClick={submit}
            style={{ width: "100%", padding: "13px 0", borderRadius: 10, border: "none", background: valid ? "linear-gradient(to right,#0694D1,#22d3ee)" : "#e5edf3", color: valid ? "#fff" : "#9aacbd", fontSize: 14, fontWeight: 700, cursor: valid ? "pointer" : "not-allowed", fontFamily: "inherit" }}
          >
            Continue
          </button>

          <div style={{ textAlign: "center", fontSize: 11.5, color: "#5b7690", marginTop: 16 }}>
            🔒 We never post without your permission
          </div>

          <div style={{ textAlign: "center", fontSize: 10.5, color: "#90a7ba", marginTop: 14, lineHeight: 1.6 }}>
            By continuing, you agree to our{" "}
            <a href="/terms-of-service" style={{ color: "#0694D1", textDecoration: "underline" }}>Terms &amp; Conditions</a> and our{" "}
            <a href="/terms-of-service" style={{ color: "#0694D1", textDecoration: "underline" }}>Privacy Policy</a>.
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}

function ReferralPopup({ discountLabel, courseTitle, onClose }: { discountLabel: string; courseTitle?: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [friendEmail, setFriendEmail] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const email = getSignedInEmail() ?? "";
  const link = typeof window !== "undefined" ? referralLinkFor(email) : "";
  const shareText = courseTitle
    ? `Hey! I'm learning ${courseTitle} at Koenig Solutions — use my link to sign up and we both save ${discountLabel}: ${link}`
    : `Hey! Check out Koenig Solutions — use my link to sign up for any course and we both save ${discountLabel}: ${link}`;

  const isSelfReferral = friendEmail.trim().length > 0 && friendEmail.trim().toLowerCase() === email.trim().toLowerCase();
  const friendEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(friendEmail.trim()) && !isSelfReferral;

  const openEmailForm = useCallback(() => {
    setEmailMessage(shareText);
    setShowEmailForm(true);
  }, [shareText]);

  const sendEmail = useCallback(() => {
    if (!friendEmailValid) return;
    // TODO (backend): POST to a session-authenticated endpoint that sends this via the mail service.
    setEmailSent(true);
    setTimeout(() => {
      setEmailSent(false);
      setShowEmailForm(false);
      setFriendEmail("");
    }, 2000);
  }, [friendEmailValid]);

  const copyLink = useCallback(() => {
    navigator.clipboard?.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [link]);

  return createPortal(
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 9998, background: "rgba(7,30,46,0.45)", backdropFilter: "blur(3px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 9999, width: "calc(100vw - 32px)", maxWidth: 400, background: "linear-gradient(160deg,#EAF6FD 0%,#F7FCFF 100%)", border: "1px solid rgba(6,148,209,0.15)", borderRadius: 20, padding: "32px 28px 28px", boxShadow: "0 24px 60px rgba(6,148,209,0.22)", fontFamily: "inherit" }}>
        <button onClick={onClose} aria-label="Close" style={{ position: "absolute", top: 14, right: 14, width: 30, height: 30, borderRadius: "50%", background: "rgba(6,148,209,0.08)", border: "none", color: "#0694D1", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ width: 44, height: 44, flexShrink: 0, borderRadius: "50%", background: "rgba(6,148,209,0.1)", border: "1.5px solid rgba(6,148,209,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0694D1" }}>
            <GiftIcon />
          </div>
          <div style={{ fontSize: 19, fontWeight: 800, color: "#071e2e", lineHeight: 1.25 }}>Refer a friend & save {discountLabel}</div>
        </div>

        <div style={{ fontSize: 13, color: "#5b7690", lineHeight: 1.6, marginBottom: 18 }}>
          {courseTitle ? (
            <>Share your personal link below. When your friend enrolls in <strong style={{ color: "#071e2e" }}>{courseTitle}</strong>, you both save {discountLabel}.</>
          ) : (
            <>Share your personal link below. When your friend enrolls in any Koenig Solutions course, you both save {discountLabel}.</>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <input
            readOnly
            value={link}
            onFocus={(e) => e.target.select()}
            style={{ flex: 1, minWidth: 0, padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(6,148,209,0.25)", background: "#fff", color: "#071e2e", fontSize: 12.5, fontFamily: "inherit", outline: "none" }}
          />
          <button
            type="button"
            onClick={copyLink}
            style={{ flexShrink: 0, padding: "10px 14px", borderRadius: 10, border: "1px solid rgba(6,148,209,0.2)", background: copied ? "#0694D1" : "#fff", color: copied ? "#fff" : "#0694D1", fontSize: 12.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        {!showEmailForm ? (
          <div style={{ display: "flex", gap: 10 }}>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px 10px", borderRadius: 10, border: "none", background: "#25D366", color: "#fff", fontSize: 13, fontWeight: 700, textDecoration: "none" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.6 14.3c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.2.1.3 0 .5-.1.2-.2.3-.3.5-.2.2-.3.3-.5.5-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1.2-.2.7-.8.9-1 .2-.2.4-.2.6-.1.2.1 1.5.7 1.8.8.3.1.5.2.5.3.1.2.1.6-.1 1.1z"/></svg>
              WhatsApp
            </a>
            <button
              type="button"
              onClick={openEmailForm}
              style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px 10px", borderRadius: 10, border: "1px solid rgba(6,148,209,0.2)", background: "#fff", color: "#1f2937", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5b7690" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 6 10-6" /></svg>
              Email
            </button>
          </div>
        ) : (
          <div>
            <label style={{ display: "block", fontSize: 11.5, fontWeight: 700, color: "#071e2e", marginBottom: 5 }}>Friend's email</label>
            <input
              type="email"
              value={friendEmail}
              onChange={(e) => setFriendEmail(e.target.value)}
              placeholder="friend@example.com"
              autoFocus
              style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 10, border: isSelfReferral ? "1px solid #e4572e" : "1px solid rgba(6,148,209,0.25)", background: "#fff", color: "#071e2e", fontSize: 12.5, fontFamily: "inherit", marginBottom: 6, outline: "none" }}
            />
            {isSelfReferral && (
              <div style={{ fontSize: 11, color: "#e4572e", marginBottom: 8 }}>You can't refer your own email address.</div>
            )}
            <label style={{ display: "block", fontSize: 11.5, fontWeight: 700, color: "#071e2e", marginBottom: 5, marginTop: isSelfReferral ? 0 : 8 }}>Message</label>
            <textarea
              value={emailMessage}
              onChange={(e) => setEmailMessage(e.target.value)}
              rows={3}
              style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(6,148,209,0.25)", background: "#fff", color: "#071e2e", fontSize: 12.5, fontFamily: "inherit", marginBottom: 12, outline: "none", resize: "vertical" }}
            />
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={() => setShowEmailForm(false)}
                style={{ flex: 1, padding: "11px 10px", borderRadius: 10, border: "1px solid rgba(6,148,209,0.2)", background: "#fff", color: "#5b7690", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
              >
                Back
              </button>
              <button
                type="button"
                disabled={!friendEmailValid}
                onClick={sendEmail}
                style={{ flex: 2, padding: "11px 10px", borderRadius: 10, border: "none", background: friendEmailValid ? "linear-gradient(to right,#0694D1,#22d3ee)" : "#e5edf3", color: friendEmailValid ? "#fff" : "#9aacbd", fontSize: 13, fontWeight: 700, cursor: friendEmailValid ? "pointer" : "not-allowed", fontFamily: "inherit" }}
              >
                {emailSent ? "Sent!" : "Send invite"}
              </button>
            </div>
          </div>
        )}
      </div>
    </>,
    document.body
  );
}

export function ReferFriendButton({
  courseTitle,
  discountLabel = "10%",
  variant = "link",
  className,
  style,
}: {
  courseTitle?: string;
  discountLabel?: string;
  variant?: "link" | "outline";
  className?: string;
  style?: React.CSSProperties;
}) {
  const [showLogin, setShowLogin] = useState(false);
  const [showReferral, setShowReferral] = useState(false);

  const handleClick = useCallback(() => {
    if (!getSignedInProvider()) {
      setShowLogin(true);
      return;
    }
    setShowReferral(true);
  }, []);

  const handleSignedIn = useCallback((identifier: string) => {
    signInWithIdentifier(identifier);
    setShowLogin(false);
    setShowReferral(true);
  }, []);

  const baseStyle: React.CSSProperties =
    variant === "outline"
      ? {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          background: "transparent",
          border: "1.5px solid #0694D1",
          borderRadius: 10,
          padding: "9px 16px",
          color: "#0694D1",
          fontSize: 12.5,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "inherit",
        }
      : {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          background: "none",
          border: "none",
          padding: 0,
          color: "#0694D1",
          fontSize: 12.5,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "inherit",
        };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={className}
        style={{ ...baseStyle, ...style }}
      >
        <GiftIcon />
        <span>Refer a friend & save {discountLabel}</span>
      </button>

      {showLogin && <LoginPromptModal onClose={() => setShowLogin(false)} onSignedIn={handleSignedIn} />}
      {showReferral && <ReferralPopup discountLabel={discountLabel} courseTitle={courseTitle} onClose={() => setShowReferral(false)} />}
    </>
  );
}
