import React from "react";
import { DialectOption, useApp } from "../context/AppContext";
import { DOMAINS } from "../data/domains";
import { UI_COPY } from "../data/i18n";
import { Section } from "../components/layout/Section";
import { ReadingAccessibilityPanel } from "../components/accessibility/ReadingAccessibilityPanel";
import { AvatarBadge, DEMO_AVATARS } from "../components/account/AvatarPicker";

export const ProfilePage: React.FC = () => {
  const {
    state,
    setPref,
    signInDemo,
    signOutToGuest,
    updateProfile,
    clearDemoProfile,
    toggleFocusDomain,
    setLearningGoal,
  } = useApp();

  const { prefs, focusDomains, learningGoal, userMode, profile } = state;
  const lang = prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].profile;

  return (
    <>
      <Section variant="white" compact ariaLabel={t.title}>
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>{UI_COPY[lang].nav.profile}</span>
        </p>
        <h1>{t.title}</h1>
        <p className="muted" style={{ maxWidth: "66ch", marginBottom: 0 }}>
          {t.subtitle}
        </p>
      </Section>

      <Section compact ariaLabel="Profile and preferences">
        <div className="grid-2" style={{ alignItems: "start", gap: 24 }}>
          {/* Column 1: Demo Sign-In & Local Profile Editor */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <AvatarBadge avatarId={profile.avatarId} size={44} />
                  <div>
                    <h2 style={{ fontSize: "1.3rem", marginBottom: 2 }}>
                      {userMode === "demo"
                        ? profile.displayName
                        : isBn
                        ? "অতিথি মোড (Guest)"
                        : "Guest Mode"}
                    </h2>
                    <span className="badge badge--gold">
                      {userMode === "demo"
                        ? isBn
                          ? "ডেমো প্রোফাইল সক্রিয়"
                          : "Demo profile active"
                        : isBn
                        ? "সাইন-ইন ছাড়াই ব্যবহারযোগ্য"
                        : "Browsing without sign-in"}
                    </span>
                  </div>
                </div>

                {userMode === "guest" ? (
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => signInDemo()}>
                    {isBn ? "ডেমো সাইন ইন" : "Sign in (Demo)"}
                  </button>
                ) : (
                  <button type="button" className="btn btn--ghost btn--sm" onClick={signOutToGuest}>
                    {isBn ? "সাইন আউট" : "Sign out"}
                  </button>
                )}
              </div>

              <p className="muted" style={{ fontSize: "0.86rem" }}>
                {isBn
                  ? "নিরাপত্তা তথ্য: এটি একটি স্থানীয় ডেমো প্রোফাইল (localStorage)। কোনো পাসওয়ার্ড নেওয়া হয় না এবং কোনো সার্ভারে তথ্য পাঠানো হয় না।"
                  : "Prototype notice: This demo profile is stored only in your browser's localStorage. No passwords are collected or sent externally."}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
                <div>
                  <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 6 }}>
                    {isBn ? "অ্যাভাটার নির্বাচন করুন" : "Choose demo avatar"}
                  </span>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {DEMO_AVATARS.map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => updateProfile({ avatarId: av.id })}
                        aria-pressed={profile.avatarId === av.id}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "6px 10px",
                          borderRadius: "var(--radius-pill)",
                          border: profile.avatarId === av.id ? "2px solid var(--midnight)" : "1px solid var(--border)",
                          backgroundColor: "var(--surface)",
                          cursor: "pointer",
                        }}
                      >
                        <AvatarBadge avatarId={av.id} size={24} />
                        <span style={{ fontSize: "0.82rem" }}>{isBn ? av.labelBn : av.labelEn}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <label>
                  <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                    {isBn ? "প্রদর্শিত নাম" : "Display name"}
                  </span>
                  <input
                    className="input"
                    value={profile.displayName}
                    onChange={(e) => updateProfile({ displayName: e.target.value })}
                  />
                </label>

                <div className="grid-2" style={{ gap: 10 }}>
                  <label>
                    <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                      {isBn ? "বয়সসীমা (ঐচ্ছিক)" : "Age range (optional)"}
                    </span>
                    <select
                      className="select"
                      value={profile.ageRange}
                      onChange={(e) => updateProfile({ ageRange: e.target.value })}
                    >
                      <option value="">{isBn ? "উল্লেখ করতে চাই না" : "Prefer not to say"}</option>
                      <option value="13–17">13–17</option>
                      <option value="18–24">18–24</option>
                      <option value="25–39">25–39</option>
                      <option value="40+">40+</option>
                    </select>
                  </label>

                  <label>
                    <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                      {isBn ? "শিক্ষা / বর্তমান ধাপ" : "Education / stage"}
                    </span>
                    <select
                      className="select"
                      value={profile.educationStage}
                      onChange={(e) => updateProfile({ educationStage: e.target.value })}
                    >
                      <option value="SSC / Secondary">SSC / Secondary</option>
                      <option value="HSC / College">HSC / College</option>
                      <option value="University / Vocational">University / Vocational</option>
                      <option value="Working / Lifelong Learner">Working / Lifelong Learner</option>
                    </select>
                  </label>
                </div>

                <label>
                  <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                    {isBn ? "SSC/HSC বিভাগ (প্রযোজ্য হলে)" : "SSC/HSC group (where relevant)"}
                  </span>
                  <select
                    className="select"
                    value={profile.sscHscGroup}
                    onChange={(e) => updateProfile({ sscHscGroup: e.target.value })}
                  >
                    <option value="Science">Science</option>
                    <option value="Business Studies / Commerce">Business Studies / Commerce</option>
                    <option value="Humanities / Arts">Humanities / Arts</option>
                    <option value="Other / Not applicable">Other / Not applicable</option>
                  </select>
                </label>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {userMode === "guest" && (
                    <button type="button" className="btn btn--primary btn--sm" onClick={() => signInDemo()}>
                      {isBn ? "প্রোফাইল সক্রিয় করুন" : "Activate demo profile"}
                    </button>
                  )}
                  <button type="button" className="btn btn--ghost btn--sm" onClick={clearDemoProfile}>
                    {isBn ? "ডেমো তথ্য রিসেট করুন" : "Clear demo profile"}
                  </button>
                </div>
              </div>
            </div>

            {/* Focus domains & goal */}
            <div className="card">
              <h3 style={{ marginBottom: 8 }}>{t.goalsTitle}</h3>
              <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 14 }}>
                {t.goalsDesc}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {DOMAINS.map((dom) => {
                  const selected = focusDomains.includes(dom.id);
                  return (
                    <button
                      key={dom.id}
                      type="button"
                      className={`pill-toggle ${selected ? "is-active" : ""}`}
                      aria-pressed={selected}
                      onClick={() => toggleFocusDomain(dom.id)}
                    >
                      {isBn ? dom.nameBn : dom.nameEn}
                    </button>
                  );
                })}
              </div>

              <label htmlFor="personal-learning-goal" style={{ display: "block", fontWeight: 600, fontSize: "0.88rem", marginBottom: 6 }}>
                {isBn ? "আপনার ব্যক্তিগত শেখার লক্ষ্য" : "Personal learning goal"}
              </label>
              <input
                id="personal-learning-goal"
                type="text"
                className="input"
                value={learningGoal}
                onChange={(e) => setLearningGoal(e.target.value)}
                placeholder={
                  isBn
                    ? "যেমন: আত্মবিশ্বাসের সাথে ২ মিনিটের উপস্থাপনা দেওয়া"
                    : "e.g. Deliver a calm 2-minute presentation at work"
                }
              />
            </div>
          </div>

          {/* Column 2: Layout, Language & Dialect, and Reading & Accessibility */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div className="card">
              <h2 style={{ fontSize: "1.35rem", marginBottom: 8 }}>
                {isBn ? "ভাষা, ভয়েস ও লেআউট" : "Language, Dialect & Layout"}
              </h2>

              <div className="settings-group">
                {/* Language */}
                <div className="settings-row">
                  <div>
                    <strong>{t.languageTitle}</strong>
                    <div className="muted" style={{ fontSize: "0.84rem" }}>
                      {t.languageDesc}
                    </div>
                  </div>
                  <div className="pill-toggle-group">
                    <button
                      type="button"
                      className={`pill-toggle ${prefs.lang === "bn" ? "is-active" : ""}`}
                      aria-pressed={prefs.lang === "bn"}
                      onClick={() => setPref("lang", "bn")}
                    >
                      বাংলা (ডিফল্ট)
                    </button>
                    <button
                      type="button"
                      className={`pill-toggle ${prefs.lang === "en" ? "is-active" : ""}`}
                      aria-pressed={prefs.lang === "en"}
                      onClick={() => setPref("lang", "en")}
                    >
                      English
                    </button>
                  </div>
                </div>

                {/* Dialect preference */}
                <div className="settings-row">
                  <div style={{ maxWidth: "36ch" }}>
                    <strong>{isBn ? "ভয়েস ও ডায়ালেক্ট পছন্দ" : "Voice & dialect preference"}</strong>
                    <div className="muted" style={{ fontSize: "0.82rem" }}>
                      {isBn
                        ? "আঞ্চলিক উচ্চারণ ব্রাউজারে সীমিত/পরীক্ষামূলক; উপলব্ধ না হলে প্রমিত বাংলা ব্যবহৃত হয়।"
                        : "Regional dialect speech is experimental; falls back to Standard Bangla or text when unavailable."}
                    </div>
                  </div>
                  <select
                    className="select"
                    style={{ width: "auto", minWidth: 190 }}
                    value={prefs.dialect}
                    onChange={(e) => setPref("dialect", e.target.value as DialectOption)}
                    aria-label={isBn ? "ডায়ালেক্ট পছন্দ" : "Dialect preference"}
                  >
                    <option value="standard-bn">{isBn ? "প্রমিত বাংলা (বাংলাদেশ)" : "Standard Bangla (Bangladesh)"}</option>
                    <option value="en">English</option>
                    <option value="dhakaiya">{isBn ? "ঢাকাইয়া (পরীক্ষামূলক)" : "Dhakaiya (Experimental)"}</option>
                    <option value="sylheti">{isBn ? "সিলেটি (পরীক্ষামূলক)" : "Sylheti (Experimental)"}</option>
                    <option value="chittagonian">{isBn ? "চট্টগ্রামী (পরীক্ষামূলক)" : "Chittagonian (Experimental)"}</option>
                  </select>
                </div>

                {/* Sidebar position */}
                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "নেভিগেশন অবস্থান (Sidebar)" : "Navigation position"}</strong>
                    <div className="muted" style={{ fontSize: "0.84rem" }}>
                      {isBn ? "ডেস্কটপে সাইডবার বামে বা ডানে রাখুন।" : "Position the desktop sidebar on the left or right."}
                    </div>
                  </div>
                  <div className="pill-toggle-group">
                    <button
                      type="button"
                      className={`pill-toggle ${prefs.sidebarPosition === "left" ? "is-active" : ""}`}
                      aria-pressed={prefs.sidebarPosition === "left"}
                      onClick={() => setPref("sidebarPosition", "left")}
                    >
                      {isBn ? "বামে (Left)" : "Left"}
                    </button>
                    <button
                      type="button"
                      className={`pill-toggle ${prefs.sidebarPosition === "right" ? "is-active" : ""}`}
                      aria-pressed={prefs.sidebarPosition === "right"}
                      onClick={() => setPref("sidebarPosition", "right")}
                    >
                      {isBn ? "ডানে (Right)" : "Right"}
                    </button>
                  </div>
                </div>

                {/* Appearance */}
                <div className="settings-row">
                  <div>
                    <strong>{t.appearanceTitle}</strong>
                    <div className="muted" style={{ fontSize: "0.84rem" }}>
                      {t.appearanceDesc}
                    </div>
                  </div>
                  <div className="pill-toggle-group">
                    <button
                      type="button"
                      className={`pill-toggle ${prefs.theme === "light" ? "is-active" : ""}`}
                      aria-pressed={prefs.theme === "light"}
                      onClick={() => setPref("theme", "light")}
                    >
                      {isBn ? "লাইট (ডিফল্ট)" : "Light (Default)"}
                    </button>
                    <button
                      type="button"
                      className={`pill-toggle ${prefs.theme === "dark" ? "is-active" : ""}`}
                      aria-pressed={prefs.theme === "dark"}
                      onClick={() => setPref("theme", "dark")}
                    >
                      {isBn ? "ডার্ক" : "Dark"}
                    </button>
                  </div>
                </div>

                {/* Captions */}
                <div className="settings-row">
                  <div>
                    <strong>{t.captionsTitle}</strong>
                    <div className="muted" style={{ fontSize: "0.84rem" }}>
                      {t.captionsDesc}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`pill-toggle ${prefs.captionsEnabled ? "is-active" : ""}`}
                    aria-pressed={prefs.captionsEnabled}
                    onClick={() => setPref("captionsEnabled", !prefs.captionsEnabled)}
                  >
                    {prefs.captionsEnabled ? (isBn ? "চালু" : "On") : isBn ? "বন্ধ" : "Off"}
                  </button>
                </div>
              </div>
            </div>

            {/* Full Reading & Accessibility Panel */}
            <div className="card">
              <ReadingAccessibilityPanel />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};
