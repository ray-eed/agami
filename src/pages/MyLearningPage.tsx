import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getDomainById } from "../data/domains";
import { UI_COPY } from "../data/i18n";
import { getLessonById, LESSONS } from "../data/lessons";
import { Section } from "../components/layout/Section";
import { CornerSculptureHalo } from "../components/common/SculpturalAccents";
import { LessonCard } from "../components/explore/LessonCard";
import { ProgressBar } from "../components/common/ProgressBar";
import { ArrowRightIcon, CheckCircleIcon } from "../components/icons/DomainIcons";

export const MyLearningPage: React.FC = () => {
  const { state } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].mylearning;

  const inProgressIds = state.startedLessons.filter(
    (id) => !state.completedLessons.includes(id) && Boolean(getLessonById(id))
  );
  const completedLessons = state.completedLessons
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const savedLessons = state.savedLessons
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const quizLessonIds = Object.keys(state.quizResults).filter((id) => Boolean(getLessonById(id)));
  const practiceLessonIds = Object.keys(state.practiceEntries).filter((id) => Boolean(getLessonById(id)));

  const suggestedNext = LESSONS.filter(
    (l) => !state.completedLessons.includes(l.id) && !inProgressIds.includes(l.id)
  )
    .sort((a, b) => {
      const aFocus = state.focusDomains.includes(a.domain) ? 0 : 1;
      const bFocus = state.focusDomains.includes(b.domain) ? 0 : 1;
      return aFocus - bFocus;
    })
    .slice(0, 3);

  return (
    <>
      <Section variant="white" compact ariaLabel={t.title}>
        <div className="workspace-hero-shell">
          <CornerSculptureHalo variant="gold" />
          <div className="workspace-hero-shell__content">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{UI_COPY[lang].nav.mylearning}</span>
            </p>
            <h1>{t.title}</h1>
            <p className="muted" style={{ maxWidth: "56ch", marginBottom: 22 }}>
              {t.subtitle}
            </p>
          </div>
        </div>

        <div className="domains-ruled-index" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
          <div className="domain-index-item" style={{ paddingBlock: 14 }}>
            <div className="muted" style={{ fontSize: "0.84rem" }}>
              {t.continueTitle}
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.75rem", fontWeight: 600, color: "var(--midnight)" }}>
              {inProgressIds.length}
            </div>
          </div>
          <div className="domain-index-item" style={{ paddingBlock: 14 }}>
            <div className="muted" style={{ fontSize: "0.84rem" }}>
              {t.completedTitle}
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.75rem", fontWeight: 600, color: "var(--midnight)" }}>
              {completedLessons.length}
            </div>
          </div>
          <div className="domain-index-item" style={{ paddingBlock: 14 }}>
            <div className="muted" style={{ fontSize: "0.84rem" }}>
              {t.savedTitle}
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.75rem", fontWeight: 600, color: "var(--midnight)" }}>
              {savedLessons.length}
            </div>
          </div>
          <div className="domain-index-item" style={{ paddingBlock: 14 }}>
            <div className="muted" style={{ fontSize: "0.84rem" }}>
              {isBn ? "সম্পন্ন অনুশীলন" : "Practice entries"}
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.75rem", fontWeight: 600, color: "var(--midnight)" }}>
              {practiceLessonIds.length}
            </div>
          </div>
        </div>
      </Section>

      <Section compact ariaLabel={t.continueTitle}>
        <div className="section-head">
          <h2>{t.continueTitle}</h2>
        </div>

        {inProgressIds.length > 0 ? (
          <div className="grid-3">
            {inProgressIds.map((id) => {
              const lesson = getLessonById(id)!;
              const readCount = (state.sectionReads[id] || []).length;
              const pct = Math.round((readCount / 8) * 100);
              return (
                <div key={id} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                  <div>
                    <span className="badge badge--stardust" style={{ marginBottom: 10 }}>
                      {isBn ? "চলমান" : "In progress"} · {pct}%
                    </span>
                    <h3 style={{ marginBottom: 8 }}>
                      {isBn && lesson.titleBn ? lesson.titleBn : lesson.title}
                    </h3>
                    <ProgressBar percent={pct} />
                    <p className="muted" style={{ fontSize: "0.85rem", marginTop: 8, marginBottom: 0 }}>
                      {isBn ? `৮টির মধ্যে ${readCount}টি ধাপ পড়া হয়েছে` : `${readCount} of 8 sections completed`}
                    </p>
                  </div>
                  <Link to={`/learn/${lesson.id}`} className="btn btn--primary btn--sm">
                    <span>{isBn ? "পাঠে ফিরুন" : "Resume lesson"}</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <p style={{ marginBottom: 14 }}>{t.continueEmpty}</p>
            <Link to="/explore" className="btn btn--primary btn--sm">
              {UI_COPY[lang].home.exploreCta}
            </Link>
          </div>
        )}
      </Section>

      <Section variant="surface" compact ariaLabel={t.completedTitle}>
        <div className="grid-2" style={{ gap: 28 }}>
          <div>
            <h2 style={{ marginBottom: 16 }}>{t.completedTitle}</h2>
            {completedLessons.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {completedLessons.map((lesson) => (
                  <LessonCard key={lesson.id} lesson={lesson} />
                ))}
              </div>
            ) : (
              <div className="empty-state">{t.completedEmpty}</div>
            )}
          </div>

          <div>
            <h2 style={{ marginBottom: 16 }}>{t.savedTitle}</h2>
            {savedLessons.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {savedLessons.map((lesson) => (
                  <LessonCard key={lesson.id} lesson={lesson} />
                ))}
              </div>
            ) : (
              <div className="empty-state">{t.savedEmpty}</div>
            )}
          </div>
        </div>
      </Section>

      <Section compact ariaLabel={t.quizTitle}>
        <h2 style={{ marginBottom: 16 }}>{t.quizTitle}</h2>
        {quizLessonIds.length > 0 || practiceLessonIds.length > 0 ? (
          <div className="grid-2">
            {quizLessonIds.map((id) => {
              const lesson = getLessonById(id)!;
              const answers = Object.values(state.quizResults[id]);
              const correct = answers.filter(Boolean).length;
              const total = lesson.quiz.length;
              const pct = Math.round((correct / total) * 100);
              return (
                <div key={`quiz-${id}`} className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span className="badge badge--gold">{isBn ? "কুইজ ফলাফল" : "Quiz result"}</span>
                    <span style={{ fontWeight: 700, color: "var(--midnight)" }}>
                      {correct} / {total}
                    </span>
                  </div>
                  <h3 style={{ marginBottom: 10 }}>
                    {isBn && lesson.titleBn ? lesson.titleBn : lesson.title}
                  </h3>
                  <ProgressBar percent={pct} />
                  <div style={{ marginTop: 12 }}>
                    <Link to={`/learn/${lesson.id}`} style={{ fontSize: "0.88rem", fontWeight: 600 }}>
                      {isBn ? "পাঠ ও কুইজ দেখুন" : "Review lesson & quiz"}
                    </Link>
                  </div>
                </div>
              );
            })}

            {practiceLessonIds.map((id) => {
              const lesson = getLessonById(id)!;
              const entry = state.practiceEntries[id];
              return (
                <div key={`prac-${id}`} className="card" style={{ backgroundColor: "var(--surface-subtle)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span className="badge badge--lilac">
                      <CheckCircleIcon size={13} />
                      <span>{isBn ? "অনুশীলন নোট" : "Practice note"}</span>
                    </span>
                    <span className="muted" style={{ fontSize: "0.82rem" }}>
                      {entry.checked.length} / {lesson.practice.checklist.length} {isBn ? "ধাপ" : "checks"}
                    </span>
                  </div>
                  <h3 style={{ marginBottom: 8 }}>
                    {isBn && lesson.titleBn ? lesson.titleBn : lesson.title}
                  </h3>
                  {entry.note && (
                    <p className="muted" style={{ fontSize: "0.9rem", whiteSpace: "pre-line", marginBottom: 10 }}>
                      {entry.note}
                    </p>
                  )}
                  <Link to={`/learn/${lesson.id}#section-practice`} style={{ fontSize: "0.88rem", fontWeight: 600 }}>
                    {isBn ? "অনুশীলন সম্পাদনা করুন" : "Edit practice note"}
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">{t.quizEmpty}</div>
        )}
      </Section>

      <Section variant="white" compact ariaLabel={t.goalsTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <h2>{t.goalsTitle}</h2>
            {state.learningGoal && (
              <p>
                <strong>{isBn ? "আপনার লক্ষ্য: " : "Your goal: "}</strong>
                {state.learningGoal}
              </p>
            )}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              {state.focusDomains.map((domId) => {
                const dom = getDomainById(domId);
                return dom ? (
                  <span key={domId} className="badge badge--midnight">
                    {isBn ? dom.nameBn : dom.nameEn}
                  </span>
                ) : null;
              })}
            </div>
          </div>

          <Link to="/profile" className="btn btn--secondary btn--sm">
            {isBn ? "লক্ষ্য পরিবর্তন করুন" : "Edit goals in Profile"}
          </Link>
        </div>

        {suggestedNext.length > 0 && (
          <div className="grid-3">
            {suggestedNext.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
};
