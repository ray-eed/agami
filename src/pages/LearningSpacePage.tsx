import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getDomainById } from "../data/domains";
import { UI_COPY } from "../data/i18n";
import { getLessonById, LESSONS } from "../data/lessons";
import { Section } from "../components/layout/Section";
import { ProgressBar } from "../components/common/ProgressBar";
import { PracticeActivity } from "../components/learning/PracticeActivity";
import { QuizBlock } from "../components/learning/QuizBlock";
import { SpeechOutputBar } from "../components/voice/VoiceControls";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookmarkIcon,
  CheckCircleIcon,
  ClockIcon,
  SparkIcon,
} from "../components/icons/DomainIcons";

const SECTION_KEYS = ["what", "why", "core", "examples", "misconceptions", "practice", "test", "refs"] as const;

export const LearningSpacePage: React.FC = () => {
  const { lessonId = "" } = useParams<{ lessonId: string }>();
  const {
    state,
    setPref,
    markLessonStarted,
    toggleSectionRead,
    markLessonComplete,
    toggleSaveLesson,
  } = useApp();

  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].learn;
  const lesson = getLessonById(lessonId);

  useEffect(() => {
    if (lesson) {
      markLessonStarted(lesson.id);
    }
  }, [lesson?.id]);

  if (!lesson) {
    return (
      <Section ariaLabel="Lesson not found">
        <div className="empty-state">
          <h1>{isBn ? "পাঠটি পাওয়া যায়নি" : "Lesson not found"}</h1>
          <p style={{ marginBottom: 18 }}>
            {isBn
              ? "আপনি যে পাঠটি খুঁজছেন তা এখনো যুক্ত হয়নি বা ঠিকানাটি সঠিক নয়।"
              : "The lesson you requested could not be found."}
          </p>
          <Link to="/explore" className="btn btn--primary">
            {t.backToExplore}
          </Link>
        </div>
      </Section>
    );
  }

  const domain = getDomainById(lesson.domain);
  const isSaved = state.savedLessons.includes(lesson.id);
  const isCompleted = state.completedLessons.includes(lesson.id);
  const readSections = state.sectionReads[lesson.id] || [];
  const progressPercent = isCompleted ? 100 : Math.round((readSections.length / SECTION_KEYS.length) * 100);

  const activeSections = isBn && lesson.sectionsBn ? lesson.sectionsBn : lesson.sections;
  const title = isBn && lesson.titleBn ? lesson.titleBn : lesson.title;
  const desc = isBn && lesson.descBn ? lesson.descBn : lesson.desc;
  const hasBilingualBody = Boolean(lesson.sectionsBn);
  const bodyLang: "bn" | "en" = isBn && hasBilingualBody ? "bn" : "en";

  const sectionLabels: Record<(typeof SECTION_KEYS)[number], string> = isBn
    ? {
        what: "১. এটি কী?",
        why: "২. এটি কেন গুরুত্বপূর্ণ?",
        core: "৩. মূল ধারণা ও কাজের ধরন",
        examples: "৪. বাস্তব জীবনের উদাহরণ",
        misconceptions: "৫. প্রচলিত ভুল ধারণা",
        practice: "৬. নিজে অনুশীলন করুন",
        test: "৭. আপনার বোঝাপড়া যাচাই করুন",
        refs: "৮. তথ্যসূত্র ও আরও পড়াশোনা",
      }
    : {
        what: "1. What is it?",
        why: "2. Why does it matter?",
        core: "3. Core concepts & how it works",
        examples: "4. Real-life examples",
        misconceptions: "5. Common misconceptions",
        practice: "6. Try it yourself",
        test: "7. Test your understanding",
        refs: "8. References & further reading",
      };

  const currentIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? LESSONS[currentIdx - 1] : undefined;
  const nextLesson = currentIdx >= 0 && currentIdx < LESSONS.length - 1 ? LESSONS[currentIdx + 1] : undefined;

  const jumpToSection = (key: string) => {
    const el = document.getElementById(`section-${key}`);
    el?.scrollIntoView({ behavior: state.prefs.reducedMotion ? "auto" : "smooth", block: "start" });
  };

  const sectionSpeechMap: Record<"what" | "why" | "core" | "examples" | "misconceptions", string> = {
    what: activeSections.what,
    why: activeSections.why,
    core: activeSections.core.join(". "),
    examples: activeSections.examples.join(". "),
    misconceptions: activeSections.misconceptions
      .map((m) =>
        bodyLang === "bn"
          ? `প্রচলিত ভুল ধারণা: ${m.myth}। বাস্তবতা: ${m.reality}`
          : `Common myth: ${m.myth}. Reality: ${m.reality}`
      )
      .join(" "),
  };

  const fullLessonSpeech = [
    bodyLang === "bn" ? title : lesson.title,
    bodyLang === "bn" ? desc : lesson.desc,
    sectionSpeechMap.what,
    sectionSpeechMap.why,
    sectionSpeechMap.core,
    sectionSpeechMap.examples,
    sectionSpeechMap.misconceptions,
  ].join(". ");

  return (
    <>
      <Section variant="white" compact ariaLabel="Lesson header">
        <div style={{ marginBottom: 14 }}>
          <Link to="/explore" className="btn btn--ghost btn--sm">
            <ArrowLeftIcon size={15} />
            <span>{t.backToExplore}</span>
          </Link>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
          {domain && (
            <span className="badge badge--midnight">{isBn ? domain.nameBn : domain.nameEn}</span>
          )}
          <span className="badge badge--stardust">{lesson.difficulty}</span>
          <span className="badge">
            <ClockIcon size={13} />
            <span>{lesson.duration}</span>
          </span>
          <span className="badge">{lesson.langTag}</span>
          {isCompleted && (
            <span className="badge badge--gold">
              <CheckCircleIcon size={13} />
              <span>{t.completedBadge}</span>
            </span>
          )}
        </div>

        <h1 style={{ maxWidth: "34ch" }}>{title}</h1>
        <p className="muted" style={{ fontSize: "1.06rem", maxWidth: "62ch", marginBottom: 16 }}>
          {desc}
        </p>

        {/* Full-lesson Read Aloud */}
        <div style={{ marginBottom: 18 }}>
          <SpeechOutputBar
            text={fullLessonSpeech}
            itemId={`lesson-${lesson.id}-full`}
            contentLang={bodyLang}
            label={isBn ? "পুরো পাঠ শুনুন" : "Listen to full lesson"}
            showVoiceSelector
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <button
            type="button"
            className={`btn btn--sm ${isSaved ? "btn--primary" : "btn--secondary"}`}
            onClick={() => toggleSaveLesson(lesson.id)}
            aria-pressed={isSaved}
          >
            <BookmarkIcon size={15} filled={isSaved} />
            <span>{isSaved ? t.saved : t.save}</span>
          </button>

          <Link to={`/ask?lesson=${lesson.id}`} className="btn btn--secondary btn--sm">
            <SparkIcon size={15} />
            <span>{t.askAbout}</span>
          </Link>

          {hasBilingualBody && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginLeft: 4 }}>
              <span className="muted" style={{ fontSize: "0.85rem" }}>
                {t.bilingualNote}
              </span>
              <button
                type="button"
                className={`pill-toggle ${lang === "bn" ? "is-active" : ""}`}
                onClick={() => setPref("lang", "bn")}
                style={{ padding: "5px 11px", fontSize: "0.82rem" }}
              >
                বাংলা
              </button>
              <button
                type="button"
                className={`pill-toggle ${lang === "en" ? "is-active" : ""}`}
                onClick={() => setPref("lang", "en")}
                style={{ padding: "5px 11px", fontSize: "0.82rem" }}
              >
                EN
              </button>
            </div>
          )}
        </div>

        {isBn && !hasBilingualBody && (
          <p className="muted" style={{ fontSize: "0.86rem", marginTop: 12, marginBottom: 0 }}>
            এই পাঠের মূল লেখাটি বর্তমানে ইংরেজিতে রয়েছে; মূল ফ্ল্যাগশিপ পাঠগুলোতে বাংলা ও ইংরেজি উভয় সংস্করণ যুক্ত আছে।
          </p>
        )}
      </Section>

      <Section compact ariaLabel="Lesson body">
        <div className="lesson-shell">
          <aside className="lesson-sidebar card" aria-label={t.outlineTitle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <strong style={{ fontSize: "0.92rem" }}>{t.progressLabel}</strong>
              <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--midnight)" }}>
                {progressPercent}%
              </span>
            </div>
            <ProgressBar percent={progressPercent} label={t.progressLabel} />

            <p className="muted" style={{ fontSize: "0.82rem", marginTop: 8, marginBottom: 0 }}>
              {isBn
                ? `${readSections.length} / ${SECTION_KEYS.length} ধাপ সম্পন্ন`
                : `${readSections.length} of ${SECTION_KEYS.length} sections read`}
            </p>

            <ul className="lesson-outline-list">
              {SECTION_KEYS.map((key) => {
                const done = readSections.includes(key) || isCompleted;
                return (
                  <li key={key}>
                    <button
                      type="button"
                      className={`lesson-outline-btn ${done ? "is-done" : ""}`}
                      onClick={() => jumpToSection(key)}
                    >
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          border: "1.5px solid var(--midnight)",
                          backgroundColor: done ? "var(--lunar-gold)" : "transparent",
                          color: "#1F293D",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.7rem",
                          flexShrink: 0,
                        }}
                        aria-hidden="true"
                      >
                        {done ? "✓" : ""}
                      </span>
                      <span>{sectionLabels[key]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <article className="lesson-article">
            {(["what", "why", "core", "examples", "misconceptions"] as const).map((key) => {
              const isDone = readSections.includes(key) || isCompleted;
              return (
                <div key={key} id={`section-${key}`} className="lesson-section-block">
                  <div className="lesson-section-header">
                    <h2 style={{ margin: 0 }}>{sectionLabels[key]}</h2>
                    <button
                      type="button"
                      className={`pill-toggle ${isDone ? "is-active" : ""}`}
                      onClick={() => toggleSectionRead(lesson.id, key)}
                      aria-pressed={isDone}
                      style={{ padding: "5px 12px", fontSize: "0.8rem", flexShrink: 0 }}
                    >
                      {isDone ? `✓ ${t.sectionDone}` : t.markSectionRead}
                    </button>
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <SpeechOutputBar
                      text={sectionSpeechMap[key]}
                      itemId={`lesson-${lesson.id}-${key}`}
                      contentLang={bodyLang}
                      label={isBn ? "এই অংশ শুনুন" : "Listen to section"}
                      compact
                    />
                  </div>

                  <div className="lesson-section-body">
                    {key === "what" && <p>{activeSections.what}</p>}
                    {key === "why" && <p>{activeSections.why}</p>}
                    {key === "core" && (
                      <ul className="lesson-list">
                        {activeSections.core.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                    {key === "examples" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {activeSections.examples.map((ex) => (
                          <div key={ex} className="lesson-callout">
                            {ex}
                          </div>
                        ))}
                      </div>
                    )}
                    {key === "misconceptions" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {activeSections.misconceptions.map((item) => (
                          <div key={item.myth} className="lesson-callout lesson-callout--myth">
                            <p style={{ marginBottom: 6 }}>
                              <strong>{isBn ? "ভুল ধারণা: " : "Myth: "}</strong>
                              {item.myth}
                            </p>
                            <p style={{ marginBottom: 0 }}>
                              <strong>{isBn ? "বাস্তবতা: " : "Reality: "}</strong>
                              {item.reality}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            <div id="section-practice" className="lesson-section-block">
              <div className="lesson-section-header">
                <h2 style={{ margin: 0 }}>{sectionLabels.practice}</h2>
              </div>
              <PracticeActivity lessonId={lesson.id} spec={lesson.practice} lang={lang} />
            </div>

            <div id="section-test" className="lesson-section-block">
              <div className="lesson-section-header">
                <h2 style={{ margin: 0 }}>{sectionLabels.test}</h2>
              </div>
              <QuizBlock lessonId={lesson.id} questions={lesson.quiz} lang={lang} />
            </div>

            <div id="section-refs" className="lesson-section-block">
              <div className="lesson-section-header">
                <h2 style={{ margin: 0 }}>{sectionLabels.refs}</h2>
                <button
                  type="button"
                  className={`pill-toggle ${readSections.includes("refs") || isCompleted ? "is-active" : ""}`}
                  onClick={() => toggleSectionRead(lesson.id, "refs")}
                  aria-pressed={readSections.includes("refs") || isCompleted}
                  style={{ padding: "5px 12px", fontSize: "0.8rem" }}
                >
                  {readSections.includes("refs") || isCompleted ? `✓ ${t.sectionDone}` : t.markSectionRead}
                </button>
              </div>
              <ul className="lesson-list">
                {activeSections.refs.map((ref) => (
                  <li key={ref} className="muted">
                    {ref}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="card"
              style={{
                marginTop: 28,
                backgroundColor: isCompleted ? "var(--lunar-gold-soft)" : "var(--stardust-soft)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div>
                <h3 style={{ marginBottom: 4 }}>
                  {isCompleted
                    ? isBn
                      ? "পাঠটি সম্পন্ন হয়েছে"
                      : "You have completed this lesson"
                    : isBn
                    ? "পাঠ শেষ করেছেন?"
                    : "Finished working through this lesson?"}
                </h3>
                <p className="muted" style={{ fontSize: "0.92rem", margin: 0 }}>
                  {isBn
                    ? "আপনার অগ্রগতি সংরক্ষণ করতে সম্পন্ন হিসেবে চিহ্নিত করুন।"
                    : "Mark it complete to record it under Completed in My Learning."}
                </p>
              </div>

              <button
                type="button"
                className="btn btn--primary"
                onClick={() => markLessonComplete(lesson.id)}
                disabled={isCompleted}
              >
                <CheckCircleIcon size={16} />
                <span>{isCompleted ? t.completedBadge : t.markComplete}</span>
              </button>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 28,
                paddingTop: 22,
                borderTop: "1px solid var(--border)",
              }}
            >
              {prevLesson ? (
                <Link to={`/learn/${prevLesson.id}`} className="btn btn--ghost">
                  <ArrowLeftIcon size={15} />
                  <span>
                    {t.prevLesson}: {isBn && prevLesson.titleBn ? prevLesson.titleBn : prevLesson.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {nextLesson ? (
                <Link to={`/learn/${nextLesson.id}`} className="btn btn--secondary">
                  <span>
                    {t.nextLesson}: {isBn && nextLesson.titleBn ? nextLesson.titleBn : nextLesson.title}
                  </span>
                  <ArrowRightIcon size={15} />
                </Link>
              ) : (
                <Link to="/explore" className="btn btn--secondary">
                  <span>{t.backToExplore}</span>
                  <ArrowRightIcon size={15} />
                </Link>
              )}
            </div>
          </article>
        </div>
      </Section>
    </>
  );
};
