import React, { useState } from "react";
import { useApp } from "../../context/AppContext";

export const GuidedTour: React.FC = () => {
  const { state, setTourOpen, completeTour } = useApp();
  const isBn = state.prefs.lang === "bn";
  const [step, setStep] = useState(0);

  if (!state.tourOpen) return null;

  const steps = isBn
    ? [
        {
          title: "১. সমন্বিত শীর্ষ নেভিগেশন বার",
          body: "উপরের নেভিগেশন বার থেকে যেকোনো পাতায় বসেই হোম, এক্সপ্লোর, আগামীকে জিজ্ঞাসা, আমার শেখা, নির্দেশিকা ও প্রোফাইলে সহজে যান।",
        },
        {
          title: "২. বাংলা-প্রথম অভিজ্ঞতা ও পড়া নিয়ন্ত্রণ",
          body: "উপরের হেডার থেকে যেকোনো সময় বাংলা ও ইংরেজি পরিবর্তন করুন এবং 'পড়া ও সুবিধা' বাটন থেকে জুম, লেখার আকার, লাইনের দূরত্ব ও লিংক হাইলাইট নিয়ন্ত্রণ করুন।",
        },
        {
          title: "৩. স্পিচ কোচ, ক্যারিয়ার কাউন্সেলর ও একাডেমিক এক্সপ্লোরার",
          body: "আগামী অংশে গিয়ে ইথোস/পাথোস/লোগোস শিখুন, আত্মবিশ্বাস-সচেতন ক্যারিয়ার কাউন্সেলরে আপনার আগ্রহ, শক্তি ও সম্ভাব্য পেশাগত দিক অন্বেষণ করুন এবং একাডেমিক এক্সপ্লোরারে বিষয় ও শিক্ষার পথ দেখুন।",
        },
        {
          title: "৪. ডেমো প্রোফাইল ও অগ্রগতি সংরক্ষণ",
          body: "উপরের ডান কোণায় অ্যাভাটারে ক্লিক করে অতিথি হিসেবে চালিয়ে যেতে পারেন অথবা ডেমো অ্যাকাউন্টে প্রবেশ করে নিজের প্রোফাইল ও লক্ষ্য সাজাতে পারেন।",
        },
      ]
    : [
        {
          title: "1. Unified Top Navigation",
          body: "Move smoothly between Home, Explore Learning, Ask Agami, My Learning, User Guide, and Profile from the persistent top navigation bar on desktop, or the bottom bar on mobile.",
        },
        {
          title: "2. Language & Reading Controls",
          body: "Switch between Bangla and English from the top header, and use the Reading button for App Zoom, Text Size, Line Height, High Contrast, and Highlight Links.",
        },
        {
          title: "3. Speech Coach, Career Counselor & Explorer",
          body: "Inside Ask Agami, practise ethos/pathos/logos, explore your interests, strengths, and career pathways in Career Counselor (Prototype), and browse academic areas and study pathways in Academic Explorer.",
        },
        {
          title: "4. Top-Right Avatar & Demo Profile",
          body: "Click the avatar at the top-right to browse as a guest or sign in with a local demo profile to customize your stage and goals.",
        },
      ];

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guided-tour-title"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        backgroundColor: "rgba(20, 28, 43, 0.52)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 18,
      }}
    >
      <div className="card" style={{ maxWidth: 500, width: "100%", boxShadow: "var(--shadow-sm)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span className="badge badge--gold">
            {isBn ? `ধাপ ${step + 1} / ${steps.length}` : `Step ${step + 1} of ${steps.length}`}
          </span>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              setStep(0);
              completeTour();
            }}
          >
            {isBn ? "এড়িয়ে যান" : "Skip"}
          </button>
        </div>

        <h2 id="guided-tour-title" style={{ fontSize: "1.35rem", marginBottom: 10 }}>
          {current.title}
        </h2>
        <p className="muted" style={{ fontSize: "0.95rem", marginBottom: 20 }}>
          {current.body}
        </p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            {isBn ? "পূর্ববর্তী" : "Previous"}
          </button>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setTourOpen(false)}
            >
              {isBn ? "পরে দেখব" : "Close"}
            </button>
            {isLast ? (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  setStep(0);
                  completeTour();
                }}
              >
                {isBn ? "শেষ করুন" : "Finish"}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              >
                {isBn ? "পরবর্তী" : "Next"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
