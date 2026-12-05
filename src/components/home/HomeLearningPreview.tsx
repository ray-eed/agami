import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getDomainById } from "../../data/domains";
import { Lang } from "../../data/i18n";
import { getLessonById } from "../../data/lessons";
import { DAILY_CHALLENGES, getTodayChallengeIndex } from "../../data/dailyChallenge";
import { Section } from "../layout/Section";
import { SpeechOutputBar } from "../voice/VoiceControls";
import { ArrowRightIcon, CheckCircleIcon, ClockIcon, SparkIcon } from "../icons/DomainIcons";

const PREVIEW_LESSON_IDS = ["first-aid-1", "mental-health-1", "public-speaking-1", "career-discovery-1"];

interface HomeLearningPreviewProps {
  lang: Lang;
}

export const HomeLearningPreview: React.FC<HomeLearningPreviewProps> = ({ lang }) => {
  const isBn = lang === "bn";

  const previewLessons = useMemo(
    () => PREVIEW_LESSON_IDS.map((id) => getLessonById(id)).filter((l): l is NonNullable<typeof l> => Boolean(l)),
    []
  );
  const [selectedPreviewId, setSelectedPreviewId] = useState<string>(PREVIEW_LESSON_IDS[0]);
  const [previewTab, setPreviewTab] = useState<"what" | "myth" | "practice">("what");

  const [challengeIdx, setChallengeIdx] = useState<number>(() => getTodayChallengeIndex());
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const previewLesson = previewLessons.find((l) => l.id === selectedPreviewId) || previewLessons[0];
  const previewSections =
    previewLesson && isBn && previewLesson.sectionsBn ? previewLesson.sectionsBn : previewLesson?.sections;

  const challenge = DAILY_CHALLENGES[challengeIdx];
  const challengeOptions = isBn ? challenge.optionsBn : challenge.optionsEn;

  const previewSpeechText = useMemo(() => {
    if (!previewLesson || !previewSections) return "";
    if (previewTab === "what") {
      return `${previewSections.what} ${previewSections.core[0] || ""}`;
    }
    if (previewTab === "myth" && previewSections.misconceptions[0]) {
      return `${previewSections.misconceptions[0].myth}. ${previewSections.misconceptions[0].reality}`;
    }
    const promptText = isBn && previewLesson.practice.promptBn
      ? previewLesson.practice.promptBn
      : previewLesson.practice.prompt;
    return promptText;
  }, [previewLesson, previewSections, previewTab, isBn]);

  const previewContentLang: "bn" | "en" =
    isBn && previewLesson?.sectionsBn ? "bn" : "en";

  const challengeQuestion = isBn ? challenge.questionBn : challenge.questionEn;
  const challengeExplanation = isBn ? challenge.explanationBn : challenge.explanationEn;

  return (
    <>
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
              <div className="cluster--between">
                <span className="badge badge--stardust">{previewLesson.difficulty}</span>
                <span className="muted cluster" style={{ fontSize: "0.84rem", gap: 5 }}>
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

              <div style={{ marginTop: 14 }}>
                <SpeechOutputBar
                  text={previewSpeechText}
                  itemId={`home-preview-${previewLesson.id}-${previewTab}`}
                  contentLang={previewContentLang}
                  compact
                />
              </div>

              <div className="cluster" style={{ gap: 12, marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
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

            <div className="cluster" style={{ marginBottom: 14 }}>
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

            <SpeechOutputBar
              text={
                selectedOption !== null
                  ? `${challengeQuestion} ${challengeExplanation}`
                  : challengeQuestion
              }
              itemId={`daily-challenge-${challengeIdx}`}
              contentLang={lang}
              compact
            />
          </div>

          <div>
            <p style={{ fontWeight: 600, fontSize: "1.03rem", marginBottom: 14 }}>
              {challengeQuestion}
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
                  <span>{challengeExplanation}</span>
                </div>
                <div className="cluster">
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
    </>
  );
};
