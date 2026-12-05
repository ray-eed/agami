import React from "react";
import { SpeechLangPref, useApp } from "../context/AppContext";
import { useVoiceContext } from "../context/VoiceContext";
import { DOMAINS } from "../data/domains";
import { UI_COPY } from "../data/i18n";
import { Section } from "../components/layout/Section";
import { CornerSculptureHalo } from "../components/common/SculpturalAccents";
import { ReadingAccessibilityPanel } from "../components/accessibility/ReadingAccessibilityPanel";
import { AvatarBadge, DEMO_AVATARS } from "../components/account/AvatarPicker";
import { VolumeIcon } from "../components/icons/DomainIcons";

const SPEECH_RATES = [0.75, 0.85, 1, 1.15, 1.25];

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

  const {
    supported: ttsSupported,
    banglaVoices,
    englishVoices,
    otherVoices,
    hasBanglaVoice,
    hasEnglishVoice,
    status: ttsStatus,
    activeId: ttsActiveId,
    statusMessage: ttsStatusMessage,
    previewVoice,
    stop: stopTts,
  } = useVoiceContext();

  const { prefs, focusDomains, learningGoal, userMode, profile } = state;
  const lang = prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].profile;

  const isAutoVoice = prefs.voiceUriBn === "auto" && prefs.voiceUriEn === "auto";

  return (
    <>
      <Section variant="white" compact ariaLabel={t.title}>
        <div className="workspace-hero-shell">
          <CornerSculptureHalo variant="lilac" />
          <div className="workspace-hero-shell__content">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{UI_COPY[lang].nav.profile}</span>
            </p>
            <h1>{t.title}</h1>
            <p className="muted" style={{ maxWidth: "60ch", marginBottom: 0 }}>
              {t.subtitle}
            </p>
          </div>
        </div>
      </Section>

      <Section compact ariaLabel="Profile and preferences">
        <div className="grid-2" style={{ alignItems: "start", gap: 24 }}>
          {/* Column 1: Demo Sign-In, Profile & Learning Goals */}
          <div className="stack-lg">
            <div className="card">
              <div className="cluster--between" style={{ marginBottom: 14 }}>
                <div className="cluster" style={{ gap: 12 }}>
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

              <div className="stack-sm" style={{ gap: 12, marginTop: 12 }}>
                <div>
                  <span className="field-label">{isBn ? "অ্যাভাটার নির্বাচন করুন" : "Choose demo avatar"}</span>
                  <div className="cluster">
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
                  <span className="field-label">{isBn ? "প্রদর্শিত নাম" : "Display name"}</span>
                  <input
                    className="input"
                    value={profile.displayName}
                    onChange={(e) => updateProfile({ displayName: e.target.value })}
                  />
                </label>

                <div className="grid-2" style={{ gap: 10 }}>
                  <label>
                    <span className="field-label">{isBn ? "বয়সসীমা (ঐচ্ছিক)" : "Age range (optional)"}</span>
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
                    <span className="field-label">{isBn ? "শিক্ষা / বর্তমান ধাপ" : "Education / stage"}</span>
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
                  <span className="field-label">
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

                <div className="cluster">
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

              <div className="cluster" style={{ gap: 8, marginBottom: 16 }}>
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

              <label htmlFor="personal-learning-goal" className="field-label">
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

          {/* Column 2: Organised Preferences (Language, Voice & Reading, Appearance, Layout, Accessibility) */}
          <div className="stack-lg">
            {/* Group 1: Language */}
            <div className="card">
              <h2 style={{ fontSize: "1.25rem", marginBottom: 10 }}>
                {isBn ? "১. ভাষা (Language)" : "1. Language"}
              </h2>
              <div className="settings-row" style={{ paddingBlock: 10 }}>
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
            </div>

            {/* Group 2: Voice & Reading */}
            <div className="card">
              <div className="cluster--between" style={{ marginBottom: 8 }}>
                <h2 style={{ fontSize: "1.25rem", margin: 0 }}>
                  {isBn ? "২. ভয়েস ও পড়ে শোনানো (Voice & Reading)" : "2. Voice & Reading"}
                </h2>
                {!isAutoVoice && (
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => {
                      setPref("voiceUriBn", "auto");
                      setPref("voiceUriEn", "auto");
                    }}
                  >
                    {isBn ? "স্বয়ংক্রিয় মোডে ফিরুন" : "Reset to Auto"}
                  </button>
                )}
              </div>
              <p className="muted" style={{ fontSize: "0.84rem", marginBottom: 10 }}>
                {isBn
                  ? "ব্রাউজারে ইনস্টল থাকা প্রকৃত ভয়েস অনুযায়ী বাংলা (bn-BD) ও ইংরেজি পাঠ পড়া হয়। কোনো ভয়েস না থাকলে ভুল ভাষায় পড়া হয় না।"
                  : "Uses real voices installed in your browser/device, matched strictly to the content language. Bangla text is never read using an English voice."}
              </p>

              <div className="settings-group">
                {/* Speech language preference */}
                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "কথার ভাষা পছন্দ" : "Speech language preference"}</strong>
                    <div className="muted" style={{ fontSize: "0.82rem" }}>
                      {isBn
                        ? "স্বয়ংক্রিয় থাকলে পাঠের মূল ভাষা অনুযায়ী ভয়েস বাছাই হয়।"
                        : "Automatic matches each lesson or response to its actual language."}
                    </div>
                  </div>
                  <select
                    className="select"
                    style={{ width: "auto", minWidth: 195 }}
                    value={prefs.speechLangPref}
                    onChange={(e) => setPref("speechLangPref", e.target.value as SpeechLangPref)}
                    aria-label={isBn ? "কথার ভাষা পছন্দ" : "Speech language preference"}
                  >
                    <option value="auto">{isBn ? "স্বয়ংক্রিয় (পাঠ অনুযায়ী)" : "Automatic (match content)"}</option>
                    <option value="bn">{isBn ? "প্রমিত বাংলা (bn-BD)" : "Standard Bangla (bn-BD)"}</option>
                    <option value="en">English</option>
                  </select>
                </div>

                {/* Speech rate */}
                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "পড়ার গতি (Speech rate)" : "Speech rate"}</strong>
                    <div className="muted" style={{ fontSize: "0.82rem" }}>
                      {isBn ? "০.৭৫x (ধীর) থেকে ১.২৫x (দ্রুত)" : "Comfortable range from 0.75x to 1.25x"}
                    </div>
                  </div>
                  <div className="pill-toggle-group">
                    {SPEECH_RATES.map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        className={`pill-toggle ${prefs.speechRate === rate ? "is-active" : ""}`}
                        aria-pressed={prefs.speechRate === rate}
                        onClick={() => setPref("speechRate", rate)}
                        style={{ padding: "5px 10px", fontSize: "0.82rem" }}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* Available Bangla Voice */}
                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "বাংলা ভয়েস (bn-BD / bn)" : "Bangla voice (bn-BD / bn)"}</strong>
                    <div className="muted" style={{ fontSize: "0.82rem" }}>
                      {!ttsSupported
                        ? isBn
                          ? "ব্রাউজারে টেক্সট-টু-স্পিচ সমর্থিত নয়।"
                          : "Speech synthesis unsupported in this browser."
                        : hasBanglaVoice
                        ? isBn
                          ? `${banglaVoices.length}টি বাংলা ভয়েস পাওয়া গেছে।`
                          : `${banglaVoices.length} compatible Bangla voice(s) found.`
                        : isBn
                        ? "এই ব্রাউজার/ডিভাইসে কোনো বাংলা ভয়েস ইনস্টল নেই।"
                        : "No compatible Bangla voice is installed on this browser/device."}
                    </div>
                  </div>
                  {hasBanglaVoice ? (
                    <select
                      className="select"
                      style={{ width: "auto", maxWidth: 230 }}
                      value={prefs.voiceUriBn}
                      onChange={(e) => setPref("voiceUriBn", e.target.value)}
                      aria-label={isBn ? "বাংলা ভয়েস নির্বাচন" : "Select Bangla voice"}
                    >
                      <option value="auto">{isBn ? "স্বয়ংক্রিয় নির্বাচন (প্রস্তাবিত)" : "Automatic (Recommended)"}</option>
                      {banglaVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="badge">{isBn ? "উপলব্ধ নয়" : "Unavailable"}</span>
                  )}
                </div>

                {/* Available English Voice */}
                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "ইংরেজি ভয়েস (English)" : "English voice"}</strong>
                    <div className="muted" style={{ fontSize: "0.82rem" }}>
                      {!ttsSupported
                        ? isBn
                          ? "ব্রাউজারে টেক্সট-টু-স্পিচ সমর্থিত নয়।"
                          : "Speech synthesis unsupported in this browser."
                        : hasEnglishVoice
                        ? isBn
                          ? `${englishVoices.length}টি ইংরেজি ভয়েস পাওয়া গেছে।`
                          : `${englishVoices.length} English voice(s) available.`
                        : isBn
                        ? "এই ব্রাউজারে কোনো ইংরেজি ভয়েস পাওয়া যায়নি।"
                        : "No English voice detected in this browser."}
                    </div>
                  </div>
                  {hasEnglishVoice ? (
                    <select
                      className="select"
                      style={{ width: "auto", maxWidth: 230 }}
                      value={prefs.voiceUriEn}
                      onChange={(e) => setPref("voiceUriEn", e.target.value)}
                      aria-label={isBn ? "ইংরেজি ভয়েস নির্বাচন" : "Select English voice"}
                    >
                      <option value="auto">{isBn ? "স্বয়ংক্রিয় নির্বাচন (প্রস্তাবিত)" : "Automatic (Recommended)"}</option>
                      {englishVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="badge">{isBn ? "উপলব্ধ নয়" : "Unavailable"}</span>
                  )}
                </div>

                {/* Voice preview / test */}
                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "ভয়েস পরীক্ষা করুন (Test Voice)" : "Test voice"}</strong>
                    <div className="muted" style={{ fontSize: "0.82rem" }}>
                      {isBn
                        ? "বর্তমান গতি ও নির্বাচিত ভয়েসে ছোট নমুনা শুনুন।"
                        : "Hear a short sample using your selected voice and speed."}
                    </div>
                  </div>
                  <div className="cluster">
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      disabled={!ttsSupported}
                      onClick={() => previewVoice("bn")}
                    >
                      <VolumeIcon size={15} />
                      <span>{isBn ? "বাংলা পরীক্ষা" : "Test Bangla"}</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      disabled={!ttsSupported}
                      onClick={() => previewVoice("en")}
                    >
                      <VolumeIcon size={15} />
                      <span>{isBn ? "ইংরেজি পরীক্ষা" : "Test English"}</span>
                    </button>
                    {(ttsStatus === "playing" || ttsStatus === "paused") && (
                      <button type="button" className="btn btn--ghost btn--sm" onClick={stopTts}>
                        {isBn ? "থামান" : "Stop"}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {(ttsActiveId === "voice-preview-bn" || ttsActiveId === "voice-preview-en") &&
                ttsStatusMessage && (
                  <div className="tts-unavailable" role="status" style={{ marginTop: 10 }}>
                    <span>{ttsStatusMessage}</span>
                  </div>
                )}

              {otherVoices.length > 0 && (
                <p className="muted" style={{ fontSize: "0.78rem", marginTop: 10, marginBottom: 0 }}>
                  {isBn
                    ? `এই ব্রাউজারে আরও ${otherVoices.length}টি অন্যান্য ভাষার ভয়েস ইনস্টল রয়েছে।`
                    : `${otherVoices.length} additional non-Bangla/English OS voice(s) detected on this browser.`}
                </p>
              )}
            </div>

            {/* Group 3 & 4: Appearance & Layout */}
            <div className="card">
              <h2 style={{ fontSize: "1.25rem", marginBottom: 8 }}>
                {isBn ? "৩. দৃশ্যমান থিম ও ৪. লেআউট" : "3. Appearance & 4. Layout"}
              </h2>

              <div className="settings-group">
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

                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "সাইডবার অবস্থান" : "Sidebar position"}</strong>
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

                <div className="settings-row">
                  <div>
                    <strong>{isBn ? "সাইডবার প্রসারণ" : "Sidebar width"}</strong>
                    <div className="muted" style={{ fontSize: "0.84rem" }}>
                      {isBn ? "ডেস্কটপ মেনু পূর্ণ বা সংকুচিত রাখুন।" : "Keep the desktop sidebar expanded or collapsed."}
                    </div>
                  </div>
                  <div className="pill-toggle-group">
                    <button
                      type="button"
                      className={`pill-toggle ${!prefs.sidebarCollapsed ? "is-active" : ""}`}
                      aria-pressed={!prefs.sidebarCollapsed}
                      onClick={() => setPref("sidebarCollapsed", false)}
                    >
                      {isBn ? "প্রসারিত" : "Expanded"}
                    </button>
                    <button
                      type="button"
                      className={`pill-toggle ${prefs.sidebarCollapsed ? "is-active" : ""}`}
                      aria-pressed={prefs.sidebarCollapsed}
                      onClick={() => setPref("sidebarCollapsed", true)}
                    >
                      {isBn ? "সংকুচিত" : "Collapsed"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Group 5: Accessibility */}
            <div className="card">
              <h2 style={{ fontSize: "1.25rem", marginBottom: 8 }}>
                {isBn ? "৫. অ্যাক্সেসিবিলিটি ও পড়ার সুবিধা" : "5. Accessibility"}
              </h2>
              <div className="settings-row" style={{ paddingTop: 6, marginBottom: 10 }}>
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
              <ReadingAccessibilityPanel />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};
