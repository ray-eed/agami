import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { AvatarBadge } from "./AvatarPicker";

export const ProfileMenu: React.FC = () => {
  const { state, signInDemo, signOutToGuest } = useApp();
  const isBn = state.prefs.lang === "bn";
  const isDemo = state.userMode === "demo";
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (anchorRef.current && !anchorRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="popover-anchor" ref={anchorRef}>
      <button
        type="button"
        className="header-pill-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={
          isDemo
            ? `${state.profile.displayName} — ${isBn ? "প্রোফাইল মেনু" : "Profile menu"}`
            : isBn
            ? "অতিথি প্রোফাইল ও সাইন-ইন"
            : "Guest profile and sign in"
        }
        style={{ padding: "4px 10px 4px 5px" }}
      >
        {isDemo ? (
          <AvatarBadge avatarId={state.profile.avatarId} size={28} />
        ) : (
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              backgroundColor: "var(--stardust-soft)",
              border: "1px solid var(--border)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--midnight)",
            }}
            aria-hidden="true"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
          </span>
        )}
        <span style={{ maxWidth: 110, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {isDemo ? state.profile.displayName : isBn ? "অতিথি" : "Guest"}
        </span>
      </button>

      {open && (
        <div className="popover-menu" role="menu">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <AvatarBadge avatarId={isDemo ? state.profile.avatarId : "star"} size={38} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>
                {isDemo ? state.profile.displayName : isBn ? "অতিথি শিক্ষার্থী" : "Guest Learner"}
              </div>
              <div className="muted" style={{ fontSize: "0.8rem" }}>
                {isDemo
                  ? isBn
                    ? `ডেমো অ্যাকাউন্ট · ${state.profile.educationStage}`
                    : `Demo profile · ${state.profile.educationStage}`
                  : isBn
                  ? "ব্রাউজারে স্থানীয়ভাবে সংরক্ষিত"
                  : "Browsing without sign-in"}
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "8px 10px",
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--stardust-soft)",
              fontSize: "0.8rem",
              marginBottom: 12,
            }}
          >
            {isBn
              ? "ডেমো সাইন-ইন: পাসওয়ার্ড ছাড়াই আপনার প্রোফাইল ও শেখার অগ্রগতি প্রদর্শনের জন্য।"
              : "Demo mode: Local browser state only — no real password or server account."}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {!isDemo ? (
              <>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => {
                    signInDemo();
                    setOpen(false);
                  }}
                >
                  {isBn ? "ডেমো অ্যাকাউন্টে সাইন ইন" : "Sign in with demo profile"}
                </button>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setOpen(false)}>
                  {isBn ? "অতিথি হিসেবে চালিয়ে যান" : "Continue as guest"}
                </button>
              </>
            ) : (
              <>
                <Link to="/profile" className="btn btn--secondary btn--sm" onClick={() => setOpen(false)}>
                  {isBn ? "প্রোফাইল ও সেটিংস সম্পাদনা" : "Edit profile & settings"}
                </Link>
                <Link to="/my-learning" className="btn btn--ghost btn--sm" onClick={() => setOpen(false)}>
                  {isBn ? "আমার শেখা দেখুন" : "My Learning"}
                </Link>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => {
                    signOutToGuest();
                    setOpen(false);
                  }}
                >
                  {isBn ? "সাইন আউট (অতিথি মোড)" : "Sign out to guest mode"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
