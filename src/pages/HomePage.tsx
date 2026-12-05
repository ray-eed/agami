import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { DOMAINS, getDomainById } from "../data/domains";
import { UI_COPY } from "../data/i18n";
import { LEARNING_PATHS } from "../data/learningPaths";
import { getLessonById, LESSONS } from "../data/lessons";
import { Section } from "../components/layout/Section";
import { SearchSuggestionItem } from "../components/common/SearchBar";
import { ProgressBar } from "../components/common/ProgressBar";
import { HomeHero } from "../components/home/HomeHero";
import { HomeLearningPreview } from "../components/home/HomeLearningPreview";
import { MaterialCornerMotif } from "../components/common/SculpturalAccents";
import { ArrowRightIcon, DomainIcon, NavIcon, SparkIcon } from "../components/icons/DomainIcons";

export const HomePage: React.FC = () => {
  const { state, setPref, setTourOpen } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].home;
  const navigate = useNavigate();

  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [spotlightStepIdx, setSpotlightStepIdx] = useState(0);
  const [askQuickInput, setAskQuickInput] = useState("");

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
        id: "tool-career",
        label: isBn ? "ক্যারিয়ার কাউন্সেলর: পথ ও দক্ষতা নির্দেশিকা" : "Career Counselor: Interests & Career Guidance",
        meta: "Ask Agami",
        to: "/ask?tab=career",
      },
      {
        id: "tool-academic",
        label: isBn ? "একাডেমিক এক্সপ্লোরার: বিষয় ও পথ অন্বেষণ" : "Academic Explorer: Study & Career Paths",
        meta: "Ask Agami",
        to: "/ask?tab=academic",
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

  const inProgressIds = state.startedLessons.filter(
    (id) => !state.completedLessons.includes(id) && Boolean(getLessonById(id))
  );
  const activeResumeLesson = inProgressIds.length > 0 ? getLessonById(inProgressIds[inProgressIds.length - 1]) : undefined;
  const activeResumeReads = activeResumeLesson ? (state.sectionReads[activeResumeLesson.id] || []).length : 0;
  const activeResumePct = activeResumeLesson ? Math.round((activeResumeReads / 8) * 100) : 0;
  const nextRecommendedLesson = LESSONS.find(
    (l) => !state.completedLessons.includes(l.id) && !inProgressIds.includes(l.id)
  );

  const activeJourney = LEARNING_PATHS[spotlightIdx] || LEARNING_PATHS[0];
  const activeJourneySteps = isBn ? activeJourney.stepsBn : activeJourney.stepsEn;
  const safeStepIdx = Math.min(spotlightStepIdx, activeJourneySteps.length - 1);

  const corePillars = DOMAINS.slice(0, 3);
  const foundationalDomains = DOMAINS.slice(3, 6);

  const featuredHeroPreview = activeResumeLesson
    ? {
        eyebrow: isBn ? "চলমান পাঠ · Continue" : "Continue · চলমান পাঠ",
        title: isBn && activeResumeLesson.titleBn ? activeResumeLesson.titleBn : activeResumeLesson.title,
        percent: activeResumePct,
        lessonTo: `/learn/${activeResumeLesson.id}`,
        askTo: `/ask?lesson=${activeResumeLesson.id}`,
      }
    : undefined;

  return (
    <>
      {/* 1. Surreal Hybrid 3D Hero */}
      <HomeHero
        lang={lang}
        searchSuggestions={searchSuggestions}
        tourCompleted={state.tourCompleted}
        featuredPreview={featuredHeroPreview}
        onSearch={handleSearch}
        onSelectSuggestion={(item) => {
          if (item.to) navigate(item.to);
          else if (item.query) handleSearch(item.query);
        }}
        onOpenTour={() => setTourOpen(true)}
      />

      {/* 2. Six Learning Domains — Asymmetric Surreal-Editorial Bento */}
      <Section id="domains-section" variant="white" ariaLabel={t.domainsTitle}>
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

        <div className="domains-bento">
          {corePillars.map((domain, idx) => {
            const count = LESSONS.filter((l) => l.domain === domain.id).length;
            const topics = (isBn ? domain.topicsBn : domain.topicsEn).slice(0, 3);
            const variantClass =
              idx === 0
                ? "domain-bento-card--lead"
                : domain.id === "mental-health"
                ? "domain-bento-card--lilac"
                : "domain-bento-card--gold";
            return (
              <Link
                key={domain.id}
                to={`/explore?domain=${domain.id}`}
                className={`domain-bento-card ${variantClass}`}
              >
                {idx === 0 && <MaterialCornerMotif variant="stardust-wave" />}
                <div className="domain-bento-card__top">
                  <div className="domain-icon-wrap">
                    <DomainIcon name={domain.id} size={22} />
                  </div>
                  <span className="badge">
                    {count} {isBn ? "টি পাঠ" : count === 1 ? "lesson" : "lessons"}
                  </span>
                </div>

                <div>
                  <h3 className="domain-bento-card__title">
                    {isBn ? domain.nameBn : domain.nameEn}
                  </h3>
                  <p className="muted domain-bento-card__desc">
                    {isBn ? domain.descBn : domain.descEn}
                  </p>
                </div>

                <div className="domain-bento-card__foot">
                  <div className="domain-topics">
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

          <div className="domain-bento-tier" aria-label={isBn ? "মৌলিক শিক্ষার ক্ষেত্রসমূহ" : "Foundational learning domains"}>
            {foundationalDomains.map((domain) => {
              const count = LESSONS.filter((l) => l.domain === domain.id).length;
              return (
                <Link
                  key={domain.id}
                  to={`/explore?domain=${domain.id}`}
                  className="domain-bento-tier__row"
                >
                  <div className="domain-bento-tier__main">
                    <span className="domain-bento-tier__icon" aria-hidden="true">
                      <DomainIcon name={domain.id} size={19} />
                    </span>
                    <div>
                      <strong className="domain-bento-tier__name">
                        {isBn ? domain.nameBn : domain.nameEn}
                      </strong>
                      <p className="muted domain-bento-tier__desc">
                        {isBn ? domain.descBn : domain.descEn}
                      </p>
                    </div>
                  </div>
                  <span className="domain-bento-tier__meta">
                    <span>
                      {count} {isBn ? "টি পাঠ" : count === 1 ? "lesson" : "lessons"}
                    </span>
                    <ArrowRightIcon size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 3. Continue Learning OR 3-way Entry Intent Strip */}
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

            <div className="cluster">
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

            <Link to="/ask?tab=academic" className="intent-strip__item">
              <div>
                <span className="eyebrow" style={{ marginBottom: 2 }}>
                  {isBn ? "শিক্ষা ও ক্যারিয়ার" : "Study & career"}
                </span>
                <div style={{ fontWeight: 600 }}>
                  {isBn ? "একাডেমিক এক্সপ্লোরার ও শিক্ষার পথ" : "Academic Explorer & Study Paths"}
                </div>
              </div>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        )}
      </Section>

      {/* 4. Featured Learning Journeys (1+3 Editorial Spotlight) */}
      <Section variant="white" ariaLabel={t.flagshipTitle}>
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
          <article className="journey-featured">
            <div className="cluster--between">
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

            <div className="cluster">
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

          <div className="journey-index" aria-label={isBn ? "মূল শেখার যাত্রার তালিকা" : "Learning journeys list"}>
            {LEARNING_PATHS.map((path, idx) => {
              const isSelected = idx === spotlightIdx;
              const domain = getDomainById(path.domain);
              return (
                <div key={path.id} className={`journey-row ${isSelected ? "is-spotlighted" : ""}`}>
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

      {/* 5 & 6. Interactive Lesson Preview & Today's Little Challenge */}
      <HomeLearningPreview lang={lang} />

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

      {/* 8. Ask Agami Preview (Concise transition into focused tools) */}
      <Section variant="white" ariaLabel={isBn ? "আগামীকে জিজ্ঞাসা পূর্বরূপ" : "Ask Agami preview"}>
        <div className="ask-preview-shell">
          <p className="eyebrow eyebrow--accent" style={{ justifyContent: "center" }}>
            <span className="eyebrow-dot eyebrow-dot--lilac" aria-hidden="true" />
            <span>{isBn ? "আগামীকে জিজ্ঞাসা · সহায়ক এআই কর্মক্ষেত্র" : "Ask Agami · Calm AI Workspace"}</span>
          </p>
          <h2>
            {isBn
              ? "যেকোনো প্রশ্ন দিয়ে শুরু করুন, বা নির্দিষ্ট শেখার টুল খুলুন"
              : "Ask a plain-language question, or open one specialised tool"}
          </h2>
          <p className="muted" style={{ maxWidth: "56ch", marginInline: "auto" }}>
            {isBn
              ? "সহজ ব্যাখ্যা, বক্তব্যের কাঠামো অনুশীলন, ক্যারিয়ার কাউন্সেলর এবং একাডেমিক এক্সপ্লোরার — প্রতিটি টুল আলাদা শান্ত কর্মক্ষেত্রে খোলে।"
              : "From plain-language explanations to Speech Coach, Career Counselor, and Academic Explorer — each tool opens in its own quiet prototype workspace."}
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
                    ? "যেমন: উপস্থাপনার প্রথম ১০ সেকেন্ডে শান্ত থাকব কীভাবে?"
                    : "e.g. How do I stay calm in the first 10 seconds of a talk?"
                }
                aria-label={isBn ? "আগামীকে প্রশ্ন করুন" : "Ask Agami a question"}
              />
              <button type="submit" className="btn btn--primary btn--sm">
                {isBn ? "জিজ্ঞাসা করুন" : "Ask Agami"}
              </button>
            </div>
          </form>

          <div className="ask-preview-tools">
            {[
              {
                tab: "companion",
                icon: "ask" as const,
                title: isBn ? "জিজ্ঞাসা ও ব্যাখ্যা" : "Ask & Explain",
                tag: isBn ? "উত্তর ও অনুশীলন" : "Q&A & drills",
              },
              {
                tab: "speech",
                icon: "speech" as const,
                title: isBn ? "স্পিচ কোচ" : "Speech Coach",
                tag: isBn ? "বক্তব্য ও খসড়া" : "Rhetoric & drafts",
              },
              {
                tab: "career",
                icon: "career" as const,
                title: isBn ? "ক্যারিয়ার কাউন্সেলর" : "Career Counselor",
                tag: isBn ? "পথ ও দক্ষতা" : "Pathways & skills",
              },
              {
                tab: "academic",
                icon: "explore" as const,
                title: isBn ? "একাডেমিক এক্সপ্লোরার" : "Academic Explorer",
                tag: isBn ? "বিষয় ও শিক্ষার পথ" : "Study pathways",
              },
            ].map((tool) => (
              <Link key={tool.tab} to={`/ask?tab=${tool.tab}`} className="ask-preview-tool">
                <div className="cluster" style={{ gap: 8, color: "var(--midnight)" }}>
                  <NavIcon route={tool.icon} size={18} />
                  <strong>{tool.title}</strong>
                </div>
                <div className="cluster--between" style={{ marginTop: 4 }}>
                  <span className="muted" style={{ fontSize: "0.82rem" }}>{tool.tag}</span>
                  <ArrowRightIcon size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* 9. Inclusive Learning & Accessibility */}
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

            <div className="stack-sm" style={{ gap: 12, marginBottom: 18 }}>
              <div className="cluster--between">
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

              <div className="cluster--between">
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

              <div className="cluster--between">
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
              <span>{isBn ? "ভয়েস ও সব অ্যাক্সেসিবিলিটি সেটিংস" : "Voice & all accessibility settings"}</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>
      </Section>

      {/* 10. Closing Call to Action (One clear primary action) */}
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
              <span>{isBn ? "একটি দরকারি দক্ষতা বেছে নিন" : "Explore a useful skill"}</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
};
