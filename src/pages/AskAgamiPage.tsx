import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { SUGGESTED_PROMPTS } from "../data/askEngine";
import { UI_COPY } from "../data/i18n";
import { getLessonById } from "../data/lessons";
import { Section } from "../components/layout/Section";
import { CornerSculptureHalo, MaterialCornerMotif, MaterialMotifVariant } from "../components/common/SculpturalAccents";
import { AskChat } from "../components/ai/AskChat";
import { SpeechCoach } from "../components/ai/SpeechCoach";
import { CareerMatcher } from "../components/ai/CareerMatcher";
import { AcademicExplorer } from "../components/ai/SscHscExplorer";
import { ArrowLeftIcon, ArrowRightIcon, NavIcon, NavRouteKey, SparkIcon } from "../components/icons/DomainIcons";

type AskTab = "companion" | "speech" | "career" | "academic";

const VALID_TABS: AskTab[] = ["companion", "speech", "career", "academic"];

export const AskAgamiPage: React.FC = () => {
  const { state } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].ask;
  const [searchParams, setSearchParams] = useSearchParams();
  const [landingInput, setLandingInput] = useState("");

  const rawTab = searchParams.get("tab");
  const paramTab: AskTab | null =
    rawTab === "ssc-hsc"
      ? "academic"
      : rawTab && VALID_TABS.includes(rawTab as AskTab)
      ? (rawTab as AskTab)
      : null;
  const lessonId = searchParams.get("lesson") || "";
  const queryParam = searchParams.get("q") || "";
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  const activeTab: AskTab | null = paramTab
    ? paramTab
    : lessonId || queryParam
    ? "companion"
    : null;

  const openWorkspace = (tab: AskTab, initialQuestion?: string) => {
    const next = new URLSearchParams();
    next.set("tab", tab);
    if (lessonId) next.set("lesson", lessonId);
    if (initialQuestion?.trim()) next.set("q", initialQuestion.trim());
    setSearchParams(next);
  };

  const returnToLanding = () => {
    setLandingInput("");
    setSearchParams({});
  };

  const handleLandingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWorkspace("companion", landingInput);
  };

  const tools: {
    id: AskTab;
    icon: NavRouteKey;
    motif: MaterialMotifVariant;
    title: string;
    desc: string;
  }[] = [
    {
      id: "companion",
      icon: "ask",
      motif: "lilac-glass",
      title: isBn ? "জিজ্ঞাসা ও ব্যাখ্যা" : "Ask & Explain",
      desc: isBn
        ? "সহজ ভাষায় উত্তর, দৈনন্দিন উদাহরণ, অনুশীলন এবং পাঠভিত্তিক সহায়তা।"
        : "Plain-language explanations, everyday analogies, mini-drills, and lesson guidance.",
    },
    {
      id: "speech",
      icon: "speech",
      motif: "gold-ring",
      title: isBn ? "স্পিচ কোচ" : "Speech Coach",
      desc: isBn
        ? "ইথোস, পাথোস, লোগোস ও কাঠামো শিখুন এবং আপনার বক্তব্যের খসড়া যাচাই করুন।"
        : "Learn rhetorical structure, generate a timed outline, and review your written speech draft.",
    },
    {
      id: "career",
      icon: "career",
      motif: "blue-drop",
      title: isBn ? "ক্যারিয়ার ম্যাচার" : "Career Matcher",
      desc: isBn
        ? "আগ্রহ ও আত্মবিশ্বাস অনুযায়ী সম্ভাব্য ক্ষেত্র ও প্রাথমিক পাঠের পরামর্শ দেখুন।"
        : "Explore career areas based on curiosity and confidence, with starter lessons.",
    },
    {
      id: "academic",
      icon: "explore",
      motif: "cream-fold",
      title: isBn ? "একাডেমিক এক্সপ্লোরার" : "Academic Explorer",
      desc: isBn
        ? "বিজ্ঞান, ব্যবসায় শিক্ষা, মানবিক ও সৃজনশীল আগ্রহ অনুযায়ী বিষয়, শিক্ষার পথ ও সম্ভাব্য ক্যারিয়ার সংযোগ।"
        : "Explore academic areas, related subjects, possible study pathways, and career connections across backgrounds.",
    },
  ];

  // Calm Landing State: 1 central question + 4 focused choices
  if (!activeTab) {
    return (
      <>
        <Section
          variant="white"
          className="workspace-hero-shell workspace-hero-shell--centered"
          ariaLabel={t.title}
        >
          <CornerSculptureHalo variant="lilac" />
          <div className="ask-landing workspace-hero-shell__content">
            <div className="ask-landing__center">
              <p className="eyebrow eyebrow--accent" style={{ justifyContent: "center" }}>
                <span className="eyebrow-dot eyebrow-dot--lilac" aria-hidden="true" />
                <span>{t.eyebrow}</span>
              </p>
              <h1>{isBn ? "আজ আপনি কী শিখতে বা নিয়ে কাজ করতে চান?" : "What would you like to learn or work on today?"}</h1>
              <p className="muted" style={{ fontSize: "1.03rem", marginBottom: 22 }}>
                {t.subtitle}
              </p>

              <form onSubmit={handleLandingSubmit} style={{ maxWidth: 640, marginInline: "auto" }}>
                <div className="search-bar">
                  <span className="search-bar__icon" style={{ color: "var(--cosmic-lilac)" }}>
                    <SparkIcon size={18} />
                  </span>
                  <input
                    type="text"
                    className="search-bar__input"
                    value={landingInput}
                    onChange={(e) => setLandingInput(e.target.value)}
                    placeholder={t.inputPlaceholder}
                    aria-label={t.inputPlaceholder}
                  />
                  <button type="submit" className="btn btn--primary btn--sm">
                    <span>{isBn ? "শুরু করুন" : "Ask Agami"}</span>
                    <ArrowRightIcon size={14} />
                  </button>
                </div>
              </form>

              <div className="hero-prompts" style={{ justifyContent: "center", marginTop: 14 }}>
                <span className="hero-prompts__label">{isBn ? "নমুনা প্রশ্ন:" : "Try asking:"}</span>
                {SUGGESTED_PROMPTS.slice(0, 3).map((item) => (
                  <button
                    key={item.en}
                    type="button"
                    className="chip-btn"
                    onClick={() => openWorkspace("companion", isBn ? item.bn : item.en)}
                  >
                    {isBn ? item.bn : item.en}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "var(--space-5)" }}>
              <p className="eyebrow" style={{ marginBottom: 10 }}>
                {isBn ? "অথবা একটি নির্দিষ্ট কর্মক্ষেত্র বেছে নিন" : "Or open a dedicated workspace"}
              </p>
              <div className="ask-tool-grid">
                {tools.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    className={`ask-tool-choice ask-tool-choice--sculpted ask-tool-choice--${tool.id}`}
                    onClick={() => openWorkspace(tool.id)}
                  >
                    <MaterialCornerMotif variant={tool.motif} />
                    <span className="ask-tool-choice__icon">
                      <NavIcon route={tool.icon} size={20} />
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
                        <strong style={{ fontSize: "1.02rem" }}>{tool.title}</strong>
                        <ArrowRightIcon size={15} />
                      </div>
                      <p className="muted" style={{ fontSize: "0.87rem", margin: 0 }}>
                        {tool.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <p className="muted" style={{ fontSize: "0.82rem", marginTop: "var(--space-5)", textAlign: "center" }}>
              {t.disclaimer}
            </p>
          </div>
        </Section>
      </>
    );
  }

  const activeToolMeta = tools.find((tool) => tool.id === activeTab) || tools[0];

  // Dedicated Focused Workspace
  return (
    <>
      <Section variant="white" compact ariaLabel={activeToolMeta.title}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
          <div>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={returnToLanding}
              style={{ marginBottom: 10 }}
            >
              <ArrowLeftIcon size={14} />
              <span>{isBn ? "সব টুল দেখুন" : "All Ask Agami tools"}</span>
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <h1 style={{ fontSize: "clamp(1.45rem, 2.2vw, 1.9rem)", margin: 0 }}>{activeToolMeta.title}</h1>
              <span className="badge badge--lilac">{isBn ? "প্রোটোটাইপ ডেমো" : "Prototype Demo"}</span>
            </div>
            <p className="muted" style={{ fontSize: "0.9rem", maxWidth: "60ch", marginTop: 4, marginBottom: 0 }}>
              {activeToolMeta.desc}
            </p>
          </div>

          <div className="ask-tool-switcher" role="tablist" aria-label={isBn ? "আগামী এআই টুলসমূহ" : "Ask Agami tools"}>
            {tools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tool.id}
                className={`ask-tool-btn ${activeTab === tool.id ? "is-active" : ""}`}
                onClick={() => openWorkspace(tool.id)}
              >
                {tool.title}
              </button>
            ))}
          </div>
        </div>
      </Section>

      <Section compact ariaLabel="Active AI tool workspace">
        {activeTab === "companion" && <AskChat lesson={lesson} initialQuery={queryParam} />}
        {activeTab === "speech" && <SpeechCoach />}
        {activeTab === "career" && <CareerMatcher />}
        {activeTab === "academic" && <AcademicExplorer />}
      </Section>
    </>
  );
};
