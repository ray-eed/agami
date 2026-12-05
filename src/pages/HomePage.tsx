import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { DOMAINS, getDomainById } from "../data/domains";
import { UI_COPY } from "../data/i18n";
import { LEARNING_PATHS } from "../data/learningPaths";
import { getLessonById, LESSONS } from "../data/lessons";
import { DAILY_CHALLENGES, getTodayChallengeIndex } from "../data/dailyChallenge";
import { Section } from "../components/layout/Section";
import { SearchBar, SearchSuggestionItem } from "../components/common/SearchBar";
import { ProgressBar } from "../components/common/ProgressBar";
import { HeroEditorialIllustration } from "../components/icons/Illustrations";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  DomainIcon,
  NavIcon,
  SparkIcon,
} from "../components/icons/DomainIcons";

const PREVIEW_LESSON_IDS = ["first-aid-1", "mental-health-1", "public-speaking-1", "career-discovery-1"];

export const HomePage: React.FC = () => {
  const { state, setPref, setTourOpen } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].home;
  const navigate = useNavigate();

  // Interactive Featured Journey spotlight state
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [spotlightStepIdx, setSpotlightStepIdx] = useState(0);

  // Interactive Discovery Lesson Preview state
  const previewLessons = useMemo(
    () => PREVIEW_LESSON_IDS.map((id) => getLessonById(id)).filter((l): l is NonNullable<typeof l> => Boolean(l)),
    []
  );
  const [selectedPreviewId, setSelectedPreviewId] = useState<string>(PREVIEW_LESSON_IDS[0]);
  const [previewTab, setPreviewTab] = useState<"what" | "myth" | "practice">("what");

  // Today's Little Challenge state
  const [challengeIdx, setChallengeIdx] = useState<number>(() => getTodayChallengeIndex());
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Ask Agami Preview input
  const [askQuickInput, setAskQuickInput] = useState("");

  // Search suggestions combining lessons, domains, and Ask Agami tools
  const searchSuggestions: SearchSuggestionItem[] = useMemo(() => {
    const lessonItems: SearchSuggestionItem[] = LESSONS.map((l) => ({
      id: `lesson-${l.id}`,
      label: isBn && l.titleBn ? l.titleBn : l.title,
      meta: isBn ? "পাঠ" : "Lesson",
      to: `/learn/${l.id}`,
    }));
    const domainItems: SearchSuggestionItem[] = DOMAINS.map((d) => ({
      id: `domain-${d.id}`,
      label: isBn ? d.nameBn : d.nameEn,
      meta: isBn ? "ক্ষেত্র" : "Domain",
      to: `/explore?domain=${d.id}`,
    }));
    const toolItems: SearchSuggestionItem[] = [
      {
        id: "tool-speech",
        label: isBn ? "স্পিচ কোচ: বক্তব্য অনুশীলন" : "Speech Coach: Practise a talk",
        meta: "Ask Agami",
        to: "/ask?tab=speech",
      },
      {
        id: "tool-ssc-hsc",
        label: isBn ? "SSC/HSC পরবর্তী খাত অন্বেষণ" : "SSC/HSC Career Explorer",
        meta: "Ask Agami",
        to: "/ask?tab=ssc-hsc",
      },
    ];
    return [...lessonItems, ...toolItems, ...domainItems];
  }, [isBn]);

  const handleSearch = (q: string) => {
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : "/explore");
  };

  const handleAskPreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = askQuickInput.trim();
    if (clean) {
      navigate(`/ask?tab=companion&q=${encodeURIComponent(clean)}`);
    } else {
      navigate("/ask");
    }
  };

  // Real Continue Learning state (only shown if genuinely started)
  const inProgressIds = state.startedLessons.filter(
    (id) => !state.completedLessons.includes(id) && Boolean(getLessonById(id))
  );
  const activeResumeLesson = inProgressIds.length > 0 ? getLessonById(inProgressIds[inProgressIds.length - 1]) : undefined;
  const activeResumeReads = activeResumeLesson ? (state.sectionReads[activeResumeLesson.id] || []).length : 0;
  const activeResumePct = activeResumeLesson ? Math.round((activeResumeReads / 8) * 100) : 0;
  const nextRecommendedLesson = LESSONS.find(
    (l) => !state.completedLessons.includes(l.id) && !inProgressIds.includes(l.id)
  );

  // Featured Journey computed values
  const activeJourney = LEARNING_PATHS[spotlightIdx] || LEARNING_PATHS[0];
  const activeJourneySteps = isBn ? activeJourney.stepsBn : activeJourney.stepsEn;
  const safeStepIdx = Math.min(spotlightStepIdx, activeJourneySteps.length - 1);

  // Selected preview lesson computed values
  const previewLesson = previewLessons.find((l) => l.id === selectedPreviewId) || previewLessons[0];
  const previewSections =
    previewLesson && isBn && previewLesson.sectionsBn ? previewLesson.sectionsBn : previewLesson?.sections;

  // Domains split into 3 Core Pillars + 3 Foundational Domains (avoiding 6 identical cards)
  const corePillars = DOMAINS.slice(0, 3);
  const foundationalDomains = DOMAINS.slice(3, 6);

  // Active Daily Challenge
  const challenge = DAILY_CHALLENGES[challengeIdx];
  const challengeOptions = isBn ? challenge.optionsBn : challenge.optionsEn;

  return (
    <>
      {/* 1. Editorial Hero */}
      <Section variant="white" ariaLabel="Agami hero">
        <div className="hero-editorial">
          <div>
            <p className="eyebrow eyebrow--accent">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </p>
            <h1 className="hero-headline">{t.heroHeadline}</h1>
            <p className="hero-sub">{t.heroSub}</p>

            <div className="hero-search-wrap">
              <SearchBar
                placeholder={t.searchPlaceholder}
                buttonLabel={t.searchBtn}
                onSubmit={handleSearch}
                suggestions={searchSuggestions}
                onSelectSuggestion={(item) => {
                  if (item.to) navigate(item.to);
                  else if (item.query) handleSearch(item.query);
                }}
                ariaLabel={t.searchPlaceholder}
              />
            </div>

            <div className="hero-actions">
              <Link to="/explore" className="btn btn--primary btn--lg">
                <span>{t.exploreCta}</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/ask" className="text-link">
                <SparkIcon size={16} />
                <span>{t.askCta}</span>
              </Link>
              <Link to="/ask?tab=ssc-hsc" className="text-link">
                <span>{isBn ? "SSC/HSC খাত" : "SSC/HSC Paths"}</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="hero-prompts">
              <span className="hero-prompts__label">{t.quickPromptsLabel}</span>
              {t.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="chip-btn"
                  onClick={() => handleSearch(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {!state.tourCompleted && (
              <div className="hero-tour-hint">
                <span>
                  {isBn
                    ? "প্রথমবার এসেছেন? ১ মিনিটের নির্দেশিকা দেখুন:"
                    : "New here? Take a quick 1-minute walkthrough:"}
                </span>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => setTourOpen(true)}
                  style={{ borderColor: "var(--lunar-gold)", backgroundColor: "var(--lunar-gold-soft)" }}
                >
                  {isBn ? "ট্যুর শুরু করুন" : "Start guided tour"}
                </button>
              </div>
            )}
          </div>

          <div className="hero-art">
            <HeroEditorialIllustration lang={lang} />
          </div>
        </div>
      </Section>

      {/* 2. Continue Learning (real started lessons) OR 3-way Entry Intent Strip */}
      <Section compact ariaLabel={isBn ? "শেখা শুরু বা চালিয়ে যান" : "Continue or start learning"}>
        {activeResumeLesson ? (
          <div className="resume-strip">
            <div className="resume-strip__info">
              <span className="eyebrow" style={{ marginBottom: 2 }}>
                {isBn ? "শেখা চালিয়ে যান" : "Continue learning"}
              </span>
              <strong style={{ fontSize: "1.06rem" }}>
                {isBn && activeResumeLesson.titleBn ? activeResumeLesson.titleBn : activeResumeLesson.title}
              </strong>
              <span className="muted" style={{ fontSize: "0.85rem" }}>
                {isBn
                  ? `৮টির মধ্যে ${activeResumeReads}টি ধাপ পড়া হয়েছে (${activeResumePct}%)`
                  : `${activeResumeReads} of 8 sections completed (${activeResumePct}%)`}
              </span>
            </div>

            <div className="resume-strip__progress">
              <ProgressBar percent={activeResumePct} label={isBn ? "পাঠের অগ্রগতি" : "Lesson progress"} />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <Link to={`/learn/${activeResumeLesson.id}`} className="btn btn--primary btn--sm">
                <span>{isBn ? "পাঠে ফিরুন" : "Resume lesson"}</span>
                <ArrowRightIcon size={14} />
              </Link>
              {nextRecommendedLesson && (
                <Link to={`/learn/${nextRecommendedLesson.id}`} className="btn btn--ghost btn--sm">
                  {isBn ? "পরবর্তী প্রস্তাবনা" : "Next recommended"}
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="intent-strip">
            <Link to="/learn/first-aid-1" className="intent-strip__item">
              <div>
                <span className="eyebrow" style={{ marginBottom: 2 }}>
                  {isBn ? "দৈনন্দিন প্রস্তুতি" : "Everyday readiness"}
                </span>
                <div style={{ fontWeight: 600 }}>
                  {isBn ? "প্রাথমিক চিকিৎসা ও নিরাপত্তা" : "First Aid & Safety Basics"}
                </div>
              </div>
              <ArrowRightIcon size={16} />
            </Link>

            <Link to="/learn/mental-health-1" className="intent-strip__item">
              <div>
                <span className="eyebrow" style={{ marginBottom: 2 }}>
                  {isBn ? "মানসিক সুস্থতা" : "Emotional well-being"}
                </span>
                <div style={{ fontWeight: 600 }}>
                  {isBn ? "চাপ সামলানো ও সুস্থ সীমারেখা" : "Stress & Healthy Boundaries"}
                </div>
              </div>
              <ArrowRightIcon size={16} />
            </Link>

            <Link to="/ask?tab=ssc-hsc" className="intent-strip__item">
              <div>
                <span className="eyebrow" style={{ marginBottom: 2 }}>
                  {isBn ? "শিক্ষা ও ক্যারিয়ার" : "Study & career"}
                </span>
                <div style={{ fontWeight: 600 }}>
                  {isBn ? "SSC/HSC পরবর্তী খাত অন্বেষণ" : "Explore SSC/HSC Pathways"}
                </div>
              </div>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        )}
      </Section>

      {/* 3. Featured Learning Journeys (1+3 Editorial Spotlight) */}
      <Section ariaLabel={t.flagshipTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{t.flagshipEyebrow}</span>
            </p>
            <h2>{t.flagshipTitle}</h2>
            <p>{t.flagshipLead}</p>
          </div>
          <Link to="/explore" className="text-link">
            <span>{isBn ? "সব পাঠ দেখুন" : "Browse full catalog"}</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        <div className="journeys-spotlight">
          {/* Left: Interactive Spotlight Journey */}
          <article className="journey-featured">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="badge badge--gold">
                {isBn ? `যাত্রা ০${spotlightIdx + 1}` : `Journey 0${spotlightIdx + 1}`}
              </span>
              <span style={{ color: "var(--midnight)" }}>
                <DomainIcon name={activeJourney.domain} size={22} />
              </span>
            </div>

            <h3 style={{ marginTop: 14, marginBottom: 8, fontSize: "1.35rem" }}>
              {isBn ? activeJourney.titleBn : activeJourney.titleEn}
            </h3>
            <p className="muted" style={{ fontSize: "0.95rem", marginBottom: 0 }}>
              {isBn ? activeJourney.descBn : activeJourney.descEn}
            </p>

            {/* Step preview selector */}
            <div className="journey-step-tabs" role="tablist" aria-label={isBn ? "যাত্রার ধাপসমূহ" : "Journey steps"}>
              {activeJourneySteps.map((step, sIdx) => (
                <button
                  key={step}
                  type="button"
                  role="tab"
                  aria-selected={safeStepIdx === sIdx}
                  className={`journey-step-tab ${safeStepIdx === sIdx ? "is-active" : ""}`}
                  onClick={() => setSpotlightStepIdx(sIdx)}
                >
                  {isBn ? `ধাপ ${sIdx + 1}` : `Step ${sIdx + 1}`}
                </button>
              ))}
            </div>

            <div className="journey-step-detail" role="tabpanel">
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--muted)", marginBottom: 4 }}>
                {isBn ? `ধাপ ০${safeStepIdx + 1}` : `STEP 0${safeStepIdx + 1}`}
              </div>
              <div style={{ fontWeight: 600 }}>{activeJourneySteps[safeStepIdx]}</div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <Link to={`/learn/${activeJourney.lessonId}`} className="btn btn--primary btn--sm">
                <span>{isBn ? "যাত্রা শুরু করুন" : "Start this journey"}</span>
                <ArrowRightIcon size={14} />
              </Link>
              {activeJourney.companionAction && (
                <Link to={activeJourney.companionAction.route} className="btn btn--ghost btn--sm">
                  {isBn ? activeJourney.companionAction.labelBn : activeJourney.companionAction.labelEn}
                </Link>
              )}
            </div>
          </article>

          {/* Right: Numbered Editorial Index for all 4 journeys */}
          <div className="journey-index" aria-label={isBn ? "মূল শেখার যাত্রার তালিকা" : "Learning journeys list"}>
            {LEARNING_PATHS.map((path, idx) => {
              const isSelected = idx === spotlightIdx;
              const domain = getDomainById(path.domain);
              return (
                <div
                  key={path.id}
                  className={`journey-row ${isSelected ? "is-spotlighted" : ""}`}
                >
                  <span className="journey-row__num">0{idx + 1}</span>
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setSpotlightIdx(idx);
                        setSpotlightStepIdx(0);
                      }}
                      style={{
                        background: "none",
                        border: 0,
                        padding: 0,
                        textAlign: "left",
                        cursor: "pointer",
                        color: "var(--text)",
                        fontWeight: 600,
                        fontSize: "1.03rem",
                        marginBottom: 4,
                      }}
                      aria-pressed={isSelected}
                    >
                      {isBn ? path.titleBn : path.titleEn}
                    </button>
                    <p className="muted" style={{ fontSize: "0.88rem", margin: 0 }}>
                      {domain ? (isBn ? domain.nameBn : domain.nameEn) : ""} ·{" "}
                      {(isBn ? path.stepsBn : path.stepsEn).length} {isBn ? "ধাপ" : "steps"}
                    </p>
                  </div>
                  <Link
                    to={`/learn/${path.lessonId}`}
                    className="btn btn--ghost btn--sm"
                    aria-label={`${isBn ? "খুলুন" : "Open"}: ${isBn ? path.titleBn : path.titleEn}`}
                  >
                    <span>{isBn ? "শুরু" : "Open"}</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 4. Six Learning Domains (2-Tier Editorial Index — NOT 6 identical cards) */}
      <Section variant="white" ariaLabel={t.domainsTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">
              <span className="eyebrow-dot eyebrow-dot--lilac" aria-hidden="true" />
              <span>{t.domainsEyebrow}</span>
            </p>
            <h2>{t.domainsTitle}</h2>
            <p>{t.domainsLead}</p>
          </div>
          <Link to="/explore" className="btn btn--secondary btn--sm">
            <span>{t.viewAllDomains}</span>
            <ArrowRightIcon size={14} />
          </Link>
        </div>

        {/* Tier 1: Three Core Everyday Pillars */}
        <div className="domains-pillars">
          {corePillars.map((domain) => {
            const count = LESSONS.filter((l) => l.domain === domain.id).length;
            const topics = (isBn ? domain.topicsBn : domain.topicsEn).slice(0, 3);
            const modifier =
              domain.id === "mental-health"
                ? "domain-pillar--lilac"
                : domain.id === "career"
                ? "domain-pillar--gold"
                : "domain-pillar--stardust";
            return (
              <Link key={domain.id} to={`/explore?domain=${domain.id}`} className={`domain-pillar ${modifier}`}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div className="domain-icon-wrap">
                      <DomainIcon name={domain.id} size={22} />
                    </div>
                    <span className="badge">
                      {count} {isBn ? "টি পাঠ" : count === 1 ? "lesson" : "lessons"}
                    </span>
                  </div>
                  <h3 style={{ marginTop: 14, marginBottom: 8 }}>{isBn ? domain.nameBn : domain.nameEn}</h3>
                  <p className="muted" style={{ fontSize: "0.92rem", marginBottom: 0 }}>
                    {isBn ? domain.descBn : domain.descEn}
                  </p>
                </div>

                <div>
                  <div className="domain-topics" style={{ marginBottom: 12 }}>
                    {topics.map((topic) => (
                      <span key={topic} className="domain-topic-tag">
                        {topic}
                      </span>
                    ))}
                  </div>
                  <span className="text-link" style={{ fontSize: "0.88rem" }}>
                    <span>{isBn ? "ক্ষেত্রটি দেখুন" : "Explore domain"}</span>
                    <ArrowRightIcon size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Tier 2: Three Foundational Domains as a Ruled Editorial Index */}
        <div className="domains-ruled-index">
          {foundationalDomains.map((domain) => {
            const count = LESSONS.filter((l) => l.domain === domain.id).length;
            return (
              <Link key={domain.id} to={`/explore?domain=${domain.id}`} className="domain-index-item">
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--midnight)" }}>
                      <DomainIcon name={domain.id} size={20} />
                      <strong style={{ fontSize: "1.02rem" }}>{isBn ? domain.nameBn : domain.nameEn}</strong>
                    </span>
                    <span className="muted" style={{ fontSize: "0.8rem", fontWeight: 600 }}>
                      {count} {isBn ? "টি পাঠ" : count === 1 ? "lesson" : "lessons"}
                    </span>
                  </div>
                  <p className="muted" style={{ fontSize: "0.89rem", margin: 0 }}>
                    {isBn ? domain.descBn : domain.descEn}
                  </p>
                </div>
                <span className="text-link" style={{ fontSize: "0.86rem", marginTop: 6 }}>
                  <span>{isBn ? "পাঠ দেখুন" : "Browse topics"}</span>
                  <ArrowRightIcon size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 5. Interactive Discovery & Lesson Preview Workbench */}
      <Section variant="stardust" ariaLabel={isBn ? "পাঠের সরাসরি পূর্বরূপ" : "Interactive lesson preview"}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{isBn ? "আগেই পরীক্ষা করে দেখুন" : "Try Before You Commit"}</span>
            </p>
            <h2>
              {isBn
                ? "একটি পাঠ ভেতর থেকে কেমন দেখায় তা এখনই দেখুন"
                : "Peek inside a real Agami lesson before starting"}
            </h2>
            <p>
              {isBn
                ? "কোনো সাইন-আপ ছাড়াই যেকোনো বিষয় বেছে নিয়ে মূল ধারণা, প্রচলিত ভুল ধারণা ও অনুশীলন দেখে নিন।"
                : "Select any everyday topic to explore how Agami breaks down core concepts, common myths, and hands-on practice — no login required."}
            </p>
          </div>
        </div>

        <div className="discovery-workbench">
          <div className="discovery-topic-list" role="tablist" aria-label={isBn ? "নমুনা পাঠ নির্বাচন" : "Sample lessons"}>
            {previewLessons.map((lesson) => {
              const dom = getDomainById(lesson.domain);
              const active = lesson.id === previewLesson?.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`discovery-topic-btn ${active ? "is-active" : ""}`}
                  onClick={() => setSelectedPreviewId(lesson.id)}
                >
                  <div>
                    <div style={{ fontSize: "0.78rem", fontWeight: 600, opacity: 0.85, marginBottom: 2 }}>
                      {dom ? (isBn ? dom.nameBn : dom.nameEn) : ""}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: "0.96rem" }}>
                      {isBn && lesson.titleBn ? lesson.titleBn : lesson.title}
                    </div>
                  </div>
                  <span className="muted" style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>
                    {lesson.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {previewLesson && previewSections && (
            <div className="discovery-preview" role="tabpanel">
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span className="badge badge--stardust">{previewLesson.difficulty}</span>
                <span className="muted" style={{ fontSize: "0.84rem", display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <ClockIcon size={14} />
                  <span>{previewLesson.duration} · {previewLesson.langTag}</span>
                </span>
              </div>

              <h3 style={{ marginTop: 12, marginBottom: 4 }}>
                {isBn && previewLesson.titleBn ? previewLesson.titleBn : previewLesson.title}
              </h3>

              <div className="discovery-mode-tabs" role="tablist" aria-label={isBn ? "পাঠের অংশ" : "Lesson preview section"}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === "what"}
                  className={`pill-toggle ${previewTab === "what" ? "is-active" : ""}`}
                  onClick={() => setPreviewTab("what")}
                >
                  {isBn ? "১. এটি কী?" : "1. What is it?"}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === "myth"}
                  className={`pill-toggle ${previewTab === "myth" ? "is-active" : ""}`}
                  onClick={() => setPreviewTab("myth")}
                >
                  {isBn ? "২. ভুল ধারণা বনাম বাস্তবতা" : "2. Myth vs Reality"}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === "practice"}
                  className={`pill-toggle ${previewTab === "practice" ? "is-active" : ""}`}
                  onClick={() => setPreviewTab("practice")}
                >
                  {isBn ? "৩. হাতে-কলমে অনুশীলন" : "3. Try it yourself"}
                </button>
              </div>

              {previewTab === "what" && (
                <div>
                  <p style={{ fontSize: "0.98rem", marginBottom: 12 }}>{previewSections.what}</p>
                  <p className="muted" style={{ fontSize: "0.92rem", marginBottom: 0 }}>
                    <strong>{isBn ? "মূল বিষয়: " : "Key takeaway: "}</strong>
                    {previewSections.core[0]}
                  </p>
                </div>
              )}

              {previewTab === "myth" && previewSections.misconceptions[0] && (
                <div className="lesson-callout lesson-callout--myth" style={{ marginTop: 0 }}>
                  <p style={{ marginBottom: 8 }}>
                    <strong>{isBn ? "প্রচলিত ভুল ধারণা: " : "Common myth: "}</strong>
                    {previewSections.misconceptions[0].myth}
                  </p>
                  <p style={{ marginBottom: 0 }}>
                    <strong>{isBn ? "বাস্তবতা: " : "Reality: "}</strong>
                    {previewSections.misconceptions[0].reality}
                  </p>
                </div>
              )}

              {previewTab === "practice" && (
                <div className="lesson-callout" style={{ marginTop: 0 }}>
                  <p style={{ fontWeight: 600, marginBottom: 8 }}>
                    {isBn && previewLesson.practice.promptBn
                      ? previewLesson.practice.promptBn
                      : previewLesson.practice.prompt}
                  </p>
                  <ul className="lesson-list" style={{ fontSize: "0.88rem" }}>
                    {(isBn && previewLesson.practice.checklistBn
                      ? previewLesson.practice.checklistBn
                      : previewLesson.practice.checklist
                    ).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
                <Link to={`/learn/${previewLesson.id}`} className="btn btn--primary btn--sm">
                  <span>{isBn ? "সম্পূর্ণ ৮ ধাপের পাঠ খুলুন" : "Open full 8-step lesson"}</span>
                  <ArrowRightIcon size={14} />
                </Link>
                <Link to={`/ask?lesson=${previewLesson.id}`} className="text-link" style={{ fontSize: "0.88rem" }}>
                  <SparkIcon size={14} />
                  <span>{isBn ? "এই পাঠ নিয়ে জিজ্ঞাসা করুন" : "Ask Agami about this"}</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* 6. Today's Little Challenge */}
      <Section variant="white" ariaLabel={isBn ? "আজকের ছোট চ্যালেঞ্জ" : "Today's Little Challenge"}>
        <div className="challenge-shell">
          <div>
            <p className="eyebrow eyebrow--accent">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{isBn ? "আজকের ছোট চ্যালেঞ্জ" : "Today's Little Challenge"}</span>
            </p>
            <h2 style={{ marginBottom: 10 }}>
              {isBn ? "৬০ সেকেন্ডে বাস্তব সিদ্ধান্ত যাচাই করুন" : "Test one real-life instinct in 60 seconds"}
            </h2>
            <p className="muted" style={{ fontSize: "0.95rem", marginBottom: 16 }}>
              {isBn
                ? "প্রতিদিনের একটি ছোট পরিস্থিতি — কোনো পয়েন্ট বা চাপ নেই, শুধু শেখার আনন্দ।"
                : "One practical scenario drawn from Agami's lessons — no points or streaks, just calm everyday reasoning."}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <span className="badge badge--gold">
                {isBn ? challenge.domainLabelBn : challenge.domainLabelEn}
              </span>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setChallengeIdx((prev) => (prev + 1) % DAILY_CHALLENGES.length);
                  setSelectedOption(null);
                }}
              >
                {isBn ? "আরেকটি প্রশ্ন দেখুন" : "Try another scenario"}
              </button>
            </div>
          </div>

          <div>
            <p style={{ fontWeight: 600, fontSize: "1.03rem", marginBottom: 14 }}>
              {isBn ? challenge.questionBn : challenge.questionEn}
            </p>

            <div className="challenge-options">
              {challengeOptions.map((opt, idx) => {
                const answered = selectedOption !== null;
                let stateClass = "";
                if (answered) {
                  if (idx === challenge.correctIndex) stateClass = "is-correct";
                  else if (selectedOption === idx) stateClass = "is-wrong";
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    className={`challenge-option ${stateClass}`}
                    onClick={() => setSelectedOption(idx)}
                  >
                    <strong style={{ minWidth: 20 }}>{String.fromCharCode(65 + idx)}.</strong>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="quiz-feedback" role="status" style={{ marginTop: 14 }}>
                <div style={{ marginBottom: 8 }}>
                  <strong>
                    {selectedOption === challenge.correctIndex
                      ? isBn
                        ? "চমৎকার! "
                        : "Spot on: "
                      : isBn
                      ? "দেখে নিন: "
                      : "Good to know: "}
                  </strong>
                  <span>{isBn ? challenge.explanationBn : challenge.explanationEn}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
                  <Link to={`/learn/${challenge.lessonId}`} className="text-link" style={{ fontSize: "0.88rem" }}>
                    <CheckCircleIcon size={14} />
                    <span>{isBn ? "সংশ্লিষ্ট পূর্ণ পাঠ পড়ুন" : "Go deeper in this lesson"}</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* 7. How Agami Works — Connected 5-Step Progression */}
      <Section ariaLabel={t.cycleTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">{t.cycleEyebrow}</p>
            <h2>{t.cycleTitle}</h2>
            <p>{t.cycleLead}</p>
          </div>
        </div>

        <div className="process-rail">
          {t.cycleSteps.map((step, i) => (
            <div key={step.title} className="process-node">
              <span className="process-node__dot" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "1.05rem" }}>{step.title}</h3>
                <p className="muted" style={{ fontSize: "0.88rem", margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. Ask Agami Preview */}
      <Section variant="white" ariaLabel={isBn ? "আগামীকে জিজ্ঞাসা পূর্বরূপ" : "Ask Agami preview"}>
        <div className="ask-preview-shell">
          <p className="eyebrow eyebrow--accent" style={{ justifyContent: "center" }}>
            <span className="eyebrow-dot eyebrow-dot--lilac" aria-hidden="true" />
            <span>{isBn ? "আগামীকে জিজ্ঞাসা · সহায়ক এআই কর্মক্ষেত্র" : "Ask Agami · Calm AI Workspace"}</span>
          </p>
          <h2>
            {isBn
              ? "একটি প্রশ্ন দিয়েই শুরু করুন, অথবা নির্দিষ্ট টুল বেছে নিন"
              : "Start with one honest question, or open a focused tool"}
          </h2>
          <p className="muted" style={{ maxWidth: "56ch", marginInline: "auto" }}>
            {isBn
              ? "আগামীর প্রতিটি এআই সহায়তা টুল (প্রোটোটাইপ) আলাদা ও শান্ত কর্মক্ষেত্রে খোলে — কোনো বিভ্রান্তিকর ড্যাশবোর্ড নয়।"
              : "Each specialized tool inside Ask Agami opens its own quiet workspace — transparent prototype guidance for learning, speaking, and career discovery."}
          </p>

          <form className="ask-preview-form" onSubmit={handleAskPreviewSubmit}>
            <div className="search-bar">
              <span className="search-bar__icon" style={{ color: "var(--cosmic-lilac)" }}>
                <SparkIcon size={18} />
              </span>
              <input
                type="text"
                className="search-bar__input"
                value={askQuickInput}
                onChange={(e) => setAskQuickInput(e.target.value)}
                placeholder={
                  isBn
                    ? "আজ আপনি কী শিখতে বা নিয়ে কাজ করতে চান?"
                    : "What would you like to learn or work on today?"
                }
                aria-label={isBn ? "আগামীকে প্রশ্ন করুন" : "Ask Agami a question"}
              />
              <button type="submit" className="btn btn--primary btn--sm">
                {isBn ? "জিজ্ঞাসা করুন" : "Ask Agami"}
              </button>
            </div>
          </form>

          <div className="ask-preview-tools">
            <Link to="/ask?tab=companion" className="ask-preview-tool">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, color: "var(--midnight)" }}>
                  <NavIcon route="ask" size={18} />
                  <strong>{isBn ? "জিজ্ঞাসা ও ব্যাখ্যা" : "Ask & Explain"}</strong>
                </div>
                <p className="muted" style={{ fontSize: "0.84rem", margin: 0 }}>
                  {isBn
                    ? "সহজ উদাহরণ, পাঠভিত্তিক ব্যাখ্যা ও অনুশীলন প্রশ্ন।"
                    : "Plain-language answers, examples, and mini-drills."}
                </p>
              </div>
              <span className="text-link" style={{ fontSize: "0.82rem" }}>
                {isBn ? "খুলুন" : "Open"} <ArrowRightIcon size={13} />
              </span>
            </Link>

            <Link to="/ask?tab=speech" className="ask-preview-tool">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, color: "var(--midnight)" }}>
                  <NavIcon route="speech" size={18} />
                  <strong>{isBn ? "স্পিচ কোচ" : "Speech Coach"}</strong>
                </div>
                <p className="muted" style={{ fontSize: "0.84rem", margin: 0 }}>
                  {isBn
                    ? "ইথোস, পাথোস, লোগোস ও বক্তব্যের খসড়া পর্যালোচনা।"
                    : "Learn rhetoric, plan timed talks, and review drafts."}
                </p>
              </div>
              <span className="text-link" style={{ fontSize: "0.82rem" }}>
                {isBn ? "খুলুন" : "Open"} <ArrowRightIcon size={13} />
              </span>
            </Link>

            <Link to="/ask?tab=career" className="ask-preview-tool">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, color: "var(--midnight)" }}>
                  <NavIcon route="career" size={18} />
                  <strong>{isBn ? "ক্যারিয়ার ম্যাচার" : "Career Matcher"}</strong>
                </div>
                <p className="muted" style={{ fontSize: "0.84rem", margin: 0 }}>
                  {isBn
                    ? "আগ্রহ ও আত্মবিশ্বাস অনুযায়ী খাত ও পাঠের পরামর্শ।"
                    : "Confidence-aware career exploration and starter lessons."}
                </p>
              </div>
              <span className="text-link" style={{ fontSize: "0.82rem" }}>
                {isBn ? "খুলুন" : "Open"} <ArrowRightIcon size={13} />
              </span>
            </Link>

            <Link to="/ask?tab=ssc-hsc" className="ask-preview-tool">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, color: "var(--midnight)" }}>
                  <NavIcon route="explore" size={18} />
                  <strong>{isBn ? "SSC/HSC খাত" : "SSC/HSC Explorer"}</strong>
                </div>
                <p className="muted" style={{ fontSize: "0.84rem", margin: 0 }}>
                  {isBn
                    ? "বিজ্ঞান, ব্যবসায়, মানবিক ও সৃজনশীল পথের তুলনা।"
                    : "Explore Bangladesh study groups and field pathways."}
                </p>
              </div>
              <span className="text-link" style={{ fontSize: "0.82rem" }}>
                {isBn ? "খুলুন" : "Open"} <ArrowRightIcon size={13} />
              </span>
            </Link>
          </div>
        </div>
      </Section>

      {/* 9. Inclusive Learning & Accessibility (with Live Comfort Preview & SDG tags) */}
      <Section ariaLabel={t.inclusiveTitle}>
        <div className="inclusive-split">
          <div>
            <p className="eyebrow">{t.inclusiveEyebrow}</p>
            <h2>{t.inclusiveTitle}</h2>
            <ul className="inclusive-points">
              {t.inclusivePoints.map((pt) => (
                <li key={pt.title} className="inclusive-point">
                  <strong style={{ display: "block", marginBottom: 4 }}>{pt.title}</strong>
                  <span className="muted" style={{ fontSize: "0.93rem" }}>
                    {pt.desc}
                  </span>
                </li>
              ))}
            </ul>

            <div className="sdg-inline-strip" aria-label={t.sdgTitle}>
              {t.sdgItems.map((item) => (
                <span key={item.code} className="badge" title={item.desc}>
                  <strong>{item.code}:</strong> {item.title}
                </span>
              ))}
            </div>
          </div>

          <div className="comfort-preview">
            <span className="badge badge--stardust" style={{ marginBottom: 12 }}>
              {isBn ? "সরাসরি পরীক্ষা করুন" : "Live Reading Comfort"}
            </span>
            <h3 style={{ marginBottom: 8 }}>
              {isBn ? "পড়ার আরাম নিজের মতো সাজিয়ে নিন" : "Adjust reading comfort anytime"}
            </h3>
            <p className="muted" style={{ fontSize: "0.92rem", marginBottom: 16 }}>
              {isBn
                ? "আগামীর প্রতিটি পাঠ বাংলা ও ইংরেজিতে পড়ার উপযোগী এবং কীবোর্ড ও স্ক্রিন রিডার বান্ধব।"
                : "Every lesson adapts to your preferred script, text scale, line spacing, and contrast across desktop and mobile."}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.86rem", fontWeight: 600 }}>{isBn ? "ভাষা" : "Language"}</span>
                <div className="pill-toggle-group">
                  <button
                    type="button"
                    className={`pill-toggle ${lang === "bn" ? "is-active" : ""}`}
                    aria-pressed={lang === "bn"}
                    onClick={() => setPref("lang", "bn")}
                    style={{ padding: "5px 12px", fontSize: "0.82rem" }}
                  >
                    বাংলা
                  </button>
                  <button
                    type="button"
                    className={`pill-toggle ${lang === "en" ? "is-active" : ""}`}
                    aria-pressed={lang === "en"}
                    onClick={() => setPref("lang", "en")}
                    style={{ padding: "5px 12px", fontSize: "0.82rem" }}
                  >
                    English
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.86rem", fontWeight: 600 }}>{isBn ? "লেখার আকার" : "Text size"}</span>
                <div className="pill-toggle-group">
                  {[
                    { val: 1, label: "A" },
                    { val: 1.125, label: "A+" },
                    { val: 1.25, label: "A++" },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      className={`pill-toggle ${state.prefs.textSize === opt.val ? "is-active" : ""}`}
                      aria-pressed={state.prefs.textSize === opt.val}
                      onClick={() => setPref("textSize", opt.val)}
                      style={{ padding: "5px 11px", fontSize: "0.82rem" }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.86rem", fontWeight: 600 }}>{isBn ? "হাই কন্ট্রাস্ট" : "High contrast"}</span>
                <button
                  type="button"
                  className={`pill-toggle ${state.prefs.contrast === "high" ? "is-active" : ""}`}
                  aria-pressed={state.prefs.contrast === "high"}
                  onClick={() => setPref("contrast", state.prefs.contrast === "high" ? "normal" : "high")}
                  style={{ padding: "5px 12px", fontSize: "0.82rem" }}
                >
                  {state.prefs.contrast === "high" ? (isBn ? "চালু" : "On") : isBn ? "বন্ধ" : "Off"}
                </button>
              </div>
            </div>

            <Link to="/profile" className="btn btn--secondary btn--sm">
              <span>{isBn ? "সব অ্যাক্সেসিবিলিটি সেটিংস" : "All reading & accessibility settings"}</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>
      </Section>

      {/* 10. Strong Final Call to Action (Midnight Anchor) */}
      <Section variant="midnight" ariaLabel={isBn ? "শেখা শুরু করার আহ্বান" : "Start learning call to action"}>
        <div className="closing-cta">
          <div className="closing-cta__copy">
            <p className="eyebrow" style={{ color: "var(--lunar-gold)" }}>
              {isBn ? "আজই প্রথম ধাপ নিন" : "Begin at your own pace"}
            </p>
            <h2 style={{ marginBottom: 10 }}>
              {isBn
                ? "একটি প্রয়োজনীয় দক্ষতা বেছে নিয়ে আজই প্রথম ১০ মিনিট শুরু করুন"
                : "Pick one practical skill and take your first ten minutes today"}
            </h2>
            <p style={{ margin: 0, opacity: 0.88 }}>
              {isBn
                ? "লগইন বা পেমেন্ট ছাড়াই প্রতিটি পাঠ, কুইজ ও অনুশীলন সবার জন্য উন্মুক্ত।"
                : "Every lesson, interactive check, and reflection space is open to explore freely — without sign-up walls."}
            </p>
          </div>

          <div className="closing-cta__actions">
            <Link to="/explore" className="btn btn--gold btn--lg">
              <span>{isBn ? "সব পাঠ অন্বেষণ করুন" : "Browse all lessons"}</span>
              <ArrowRightIcon size={16} />
            </Link>
            <Link to="/ask" className="btn btn--on-midnight-ghost">
              <SparkIcon size={16} />
              <span>{isBn ? "আগামীকে জিজ্ঞাসা" : "Try Ask Agami"}</span>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
};
