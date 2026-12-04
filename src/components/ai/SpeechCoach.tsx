import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import {
  generateSpeechPlan,
  ORG_PATTERNS,
  OrgPatternId,
  reviewSpeechDraft,
  RHETORIC_APPEALS,
  SpeechPurpose,
} from "../../data/speechCoachData";
import { SpeechOutputBar, VoiceInputButton } from "../voice/VoiceControls";

const SAMPLE_DRAFT_BN =
  "সবাইকে শুভেচ্ছা। আজ আমি বলতে চাই কেন প্রতিটি বাড়িতে একটি ছোট প্রাথমিক চিকিৎসার বক্স থাকা জরুরি। প্রথমত, পরিষ্কার পানি ও গজ ছোট কাটাছেঁড়ায় সংক্রমণ কমায়। দ্বিতীয়ত, জরুরি মুহূর্তে হাতের কাছে উপকরণ থাকলে কেউ আতঙ্কিত হয় না। আপনার বাড়ির বক্সে কী কী আছে তা আজই কি একবার দেখে নেবেন? ধন্যবাদ।";

const SAMPLE_DRAFT_EN =
  "Good morning everyone. Today I want to share why keeping a simple home first-aid kit saves stress in everyday life. First, clean water and clean bandages prevent minor kitchen cuts from getting infected. Second, keeping everything in one labelled box means nobody panics when a small injury happens. Will you take five minutes tonight to check what is already in your home kit? Thank you.";

export const SpeechCoach: React.FC = () => {
  const { state } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";

  const [subView, setSubView] = useState<"learn" | "plan" | "review">("learn");

  // Setup state
  const [purpose, setPurpose] = useState<SpeechPurpose>("class");
  const [topic, setTopic] = useState(isBn ? "পরিষ্কার প্রাথমিক চিকিৎসা বক্সের গুরুত্ব" : "Why Every Home Needs a Basic First-Aid Kit");
  const [audience, setAudience] = useState(isBn ? "ক্লাসের সহপাঠী ও শিক্ষক" : "Classmates and teachers");
  const [durationMinutes, setDurationMinutes] = useState(2);
  const [confidence, setConfidence] = useState("beginner");
  const [pattern, setPattern] = useState<OrgPatternId>("problem-solution");
  const [draft, setDraft] = useState(isBn ? SAMPLE_DRAFT_BN : SAMPLE_DRAFT_EN);

  const plan = generateSpeechPlan({
    purpose,
    topic,
    audience,
    durationMinutes,
    pattern,
    lang,
  });

  const review = reviewSpeechDraft(draft, lang);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {/* Top header card & sub-tabs */}
      <div className="card" style={{ backgroundColor: "var(--stardust-soft)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <span className="badge badge--gold" style={{ marginBottom: 8 }}>
              {isBn ? "শিক্ষামূলক স্পিচ কোচ (প্রোটোটাইপ)" : "Educational Speech Coach (Prototype)"}
            </span>
            <h2 style={{ marginBottom: 4 }}>
              {isBn ? "বক্তব্য শিক্ষা, পরিকল্পনা ও খসড়া পর্যালোচনা" : "Learn Rhetoric, Plan & Review Your Speech"}
            </h2>
            <p className="muted" style={{ fontSize: "0.92rem", marginBottom: 0 }}>
              {isBn
                ? "ইথোস, পাথোস, লোগোস, রেটোরিক্যাল প্রশ্ন ও কাঠামো শিখুন — তারপর আপনার খসড়া যাচাই করুন।"
                : "Master ethos, pathos, logos, rhetorical questions, and organization — then generate an outline and review your draft."}
            </p>
          </div>
          <Link to="/learn/public-speaking-1" className="btn btn--secondary btn--sm">
            {isBn ? "পাবলিক স্পিকিং পাঠ পড়ুন" : "Open Public Speaking lesson"}
          </Link>
        </div>

        <div className="pill-toggle-group" style={{ marginTop: 16 }}>
          <button
            type="button"
            className={`pill-toggle ${subView === "learn" ? "is-active" : ""}`}
            aria-pressed={subView === "learn"}
            onClick={() => setSubView("learn")}
          >
            {isBn ? "১. যুক্তি, প্রশ্ন ও কাঠামো শিখুন" : "1. Learn Rhetoric & Structure"}
          </button>
          <button
            type="button"
            className={`pill-toggle ${subView === "plan" ? "is-active" : ""}`}
            aria-pressed={subView === "plan"}
            onClick={() => setSubView("plan")}
          >
            {isBn ? "২. বক্তব্যের পরিকল্পনা তৈরি" : "2. Setup & Speech Planner"}
          </button>
          <button
            type="button"
            className={`pill-toggle ${subView === "review" ? "is-active" : ""}`}
            aria-pressed={subView === "review"}
            onClick={() => setSubView("review")}
          >
            {isBn ? "৩. খসড়া পর্যালোচনা ও অনুশীলন" : "3. Draft Review & Practice"}
          </button>
        </div>
      </div>

      {/* 1. Teaching Module */}
      {subView === "learn" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <h3 style={{ marginBottom: 12 }}>
              {isBn ? "প্ররোচনামূলক যোগাযোগ: ইথোস, পাথোস ও লোগোস" : "Persuasive Communication: Ethos, Pathos & Logos"}
            </h3>
            <div className="grid-3">
              {RHETORIC_APPEALS.map((item) => (
                <div key={item.id} className="card">
                  <span className="badge badge--stardust" style={{ marginBottom: 10 }}>
                    {item.id.toUpperCase()}
                  </span>
                  <h4 style={{ marginBottom: 6 }}>{isBn ? item.titleBn : item.titleEn}</h4>
                  <p className="muted" style={{ fontSize: "0.9rem" }}>
                    {isBn ? item.summaryBn : item.summaryEn}
                  </p>
                  <ul className="lesson-list" style={{ fontSize: "0.88rem", marginBottom: 12 }}>
                    {(isBn ? item.howBn : item.howEn).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="lesson-callout lesson-callout--myth" style={{ fontSize: "0.84rem", marginTop: 8 }}>
                    <strong>{isBn ? "সতর্কতা: " : "Ethics & balance: "}</strong>
                    {isBn ? item.guardrailBn : item.guardrailEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rhetorical Questions */}
          <div className="card">
            <h3 style={{ marginBottom: 8 }}>
              {isBn ? "রেটোরিক্যাল প্রশ্ন (Rhetorical Questions)" : "Rhetorical Questions"}
            </h3>
            <div className="grid-2">
              <div>
                <p style={{ fontSize: "0.94rem" }}>
                  {isBn
                    ? "রেটোরিক্যাল প্রশ্ন হলো এমন প্রশ্ন যার উত্তর শ্রোতার কাছ থেকে মৌখিকভাবে আশা করা হয় না — বরং শ্রোতাকে মনে মনে ভাবানোর জন্য জিজ্ঞাসা করা হয়।"
                    : "A rhetorical question is asked to make listeners reflect silently rather than answer out loud. Used sparingly, it pulls attention right before a key point."}
                </p>
                <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 0 }}>
                  {isBn
                    ? "অতিরিক্ত প্রশ্ন করলে শ্রোতা বিভ্রান্ত হতে পারেন — ২-৩ মিনিটের বক্তব্যে ১ থেকে ২টি স্পষ্ট প্রশ্নই যথেষ্ট।"
                    : "Avoid stacking too many questions in a row; 1–2 purposeful questions in a short talk is far clearer."}
                </p>
              </div>
              <div className="lesson-callout" style={{ marginTop: 0 }}>
                <strong style={{ fontSize: "0.88rem", display: "block", marginBottom: 6 }}>
                  {isBn ? "আপনার বিষয়ের জন্য নমুনা রেটোরিক্যাল প্রশ্ন:" : "Sample rhetorical questions for your topic:"}
                </strong>
                <ul className="lesson-list" style={{ marginTop: 0, fontSize: "0.88rem" }}>
                  {plan.rhetoricalQuestions.map((rq) => (
                    <li key={rq}>{rq}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Organizational Patterns */}
          <div>
            <h3 style={{ marginBottom: 12 }}>
              {isBn ? "বক্তব্য সাজানোর কাঠামো (যেকোনো একটি বেছে নিন)" : "Organizational Patterns (Choose what fits your goal)"}
            </h3>
            <div className="grid-3">
              {ORG_PATTERNS.map((pat) => (
                <div key={pat.id} className="card">
                  <h4 style={{ marginBottom: 6 }}>{isBn ? pat.nameBn : pat.nameEn}</h4>
                  <p className="muted" style={{ fontSize: "0.88rem", marginBottom: 10 }}>
                    {isBn ? pat.whenBn : pat.whenEn}
                  </p>
                  <div style={{ fontSize: "0.84rem", padding: "8px 10px", backgroundColor: "var(--surface-subtle)", borderRadius: "var(--radius-sm)" }}>
                    <strong>{isBn ? "উদাহরণ: " : "Example: "}</strong>
                    {isBn ? pat.exampleBn : pat.exampleEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. Setup & AI-Assisted Planner */}
      {subView === "plan" && (
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div className="card">
            <h3 style={{ marginBottom: 14 }}>{isBn ? "বক্তব্যের বিবরণ দিন" : "Speech setup"}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <label>
                <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                  {isBn ? "উদ্দেশ্য" : "Purpose"}
                </span>
                <select className="select" value={purpose} onChange={(e) => setPurpose(e.target.value as SpeechPurpose)}>
                  <option value="class">{isBn ? "ক্লাস প্রেজেন্টেশন" : "Class presentation"}</option>
                  <option value="public">{isBn ? "জনসম্মুখে বক্তব্য" : "Public speech"}</option>
                  <option value="debate">{isBn ? "বিতর্ক" : "Debate"}</option>
                  <option value="interview">{isBn ? "সাক্ষাৎকার" : "Interview"}</option>
                  <option value="pitch">{isBn ? "পিচ / প্রস্তাব" : "Pitch"}</option>
                  <option value="other">{isBn ? "অন্যান্য" : "Other"}</option>
                </select>
              </label>

              <label>
                <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                  {isBn ? "বিষয়" : "Topic"}
                </span>
                <input className="input" value={topic} onChange={(e) => setTopic(e.target.value)} />
              </label>

              <label>
                <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                  {isBn ? "শ্রোতা" : "Audience"}
                </span>
                <input className="input" value={audience} onChange={(e) => setAudience(e.target.value)} />
              </label>

              <div className="grid-2" style={{ gap: 10 }}>
                <label>
                  <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                    {isBn ? "সময়কাল (মিনিট)" : "Duration (min)"}
                  </span>
                  <select className="select" value={durationMinutes} onChange={(e) => setDurationMinutes(Number(e.target.value))}>
                    <option value={1}>1 min</option>
                    <option value={2}>2 min</option>
                    <option value={3}>3 min</option>
                    <option value={5}>5 min</option>
                  </select>
                </label>

                <label>
                  <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                    {isBn ? "অভিজ্ঞতা" : "Confidence"}
                  </span>
                  <select className="select" value={confidence} onChange={(e) => setConfidence(e.target.value)}>
                    <option value="beginner">{isBn ? "নতুন" : "Beginner"}</option>
                    <option value="some">{isBn ? "কিছুটা অভিজ্ঞ" : "Some experience"}</option>
                    <option value="confident">{isBn ? "আত্মবিশ্বাসী" : "Confident"}</option>
                  </select>
                </label>
              </div>

              <label>
                <span style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 5 }}>
                  {isBn ? "কাঠামোর ধরন" : "Organizational pattern"}
                </span>
                <select className="select" value={pattern} onChange={(e) => setPattern(e.target.value as OrgPatternId)}>
                  {ORG_PATTERNS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {isBn ? p.nameBn : p.nameEn}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="card" style={{ backgroundColor: "var(--surface-subtle)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <h3 style={{ margin: 0 }}>{isBn ? "প্রস্তাবিত আউটলাইন (ডেমো)" : "Generated Speech Outline (Demo)"}</h3>
              <SpeechOutputBar text={`${plan.objective} ${plan.thesis} ${plan.conclusion}`} itemId="speech-plan" />
            </div>

            <p style={{ fontSize: "0.92rem" }}>
              <strong>{isBn ? "লক্ষ্য: " : "Objective: "}</strong>
              {plan.objective}
            </p>
            <p className="muted" style={{ fontSize: "0.88rem" }}>
              {plan.patternReason}
            </p>

            <div className="lesson-callout" style={{ marginBottom: 12 }}>
              <strong style={{ fontSize: "0.88rem", display: "block", marginBottom: 6 }}>
                {isBn ? "সময় বিভাজন:" : "Timed Outline:"}
              </strong>
              {plan.timedOutline.map((seg) => (
                <div key={seg.segment} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem" }}>
                  <span>{seg.segment}</span>
                  <strong>{seg.time}</strong>
                </div>
              ))}
            </div>

            <strong style={{ fontSize: "0.88rem" }}>{isBn ? "মূল বক্তব্য ও সংযোগ:" : "Main Points & Rhetoric Tips:"}</strong>
            <ul className="lesson-list" style={{ fontSize: "0.88rem", marginBottom: 12 }}>
              {plan.mainPoints.map((pt) => (
                <li key={pt.heading}>
                  <strong>{pt.heading}:</strong> {pt.transition}{" "}
                  <span className="muted">({pt.appealTip})</span>
                </li>
              ))}
            </ul>

            <p style={{ fontSize: "0.88rem", marginBottom: 8 }}>
              <strong>{isBn ? "তথ্যসূত্র অনুশীলন: " : "Research prompt: "}</strong>
              {plan.researchPrompts[0]}
            </p>
            <p style={{ fontSize: "0.88rem", marginBottom: 0 }}>
              <strong>{isBn ? "উপসংহার: " : "Closing: "}</strong>
              {plan.conclusion}
            </p>
          </div>
        </div>
      )}

      {/* 3. Draft Review & Practice */}
      {subView === "review" && (
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div className="card">
            <h3 style={{ marginBottom: 8 }}>{isBn ? "আপনার খসড়া লিখুন বা বলুন" : "Write or dictate your draft"}</h3>
            <p className="muted" style={{ fontSize: "0.88rem" }}>
              {isBn
                ? "সতর্কতা: এটি আপনার লিখিত খসড়ার কাঠামো ও যুক্তির ভারসাম্য দেখে — কণ্ঠের স্বর, ভঙ্গি বা চোখের যোগাযোগ পরিমাপ করে না।"
                : "Honest scope: Evaluates written draft structure and rhetorical balance — does not measure audio volume, pitch, or body language."}
            </p>

            <div style={{ marginBottom: 8 }}>
              <VoiceInputButton onRecognized={(spoken) => setDraft((prev) => (prev ? `${prev} ${spoken}` : spoken))} />
            </div>

            <textarea
              className="textarea"
              rows={7}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label={isBn ? "বক্তব্যের খসড়া" : "Speech draft"}
            />

            <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setDraft(isBn ? SAMPLE_DRAFT_BN : SAMPLE_DRAFT_EN)}
              >
                {isBn ? "নমুনা খসড়া" : "Load sample"}
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setDraft("")}>
                {isBn ? "মুছুন" : "Clear"}
              </button>
            </div>
          </div>

          <div className="card" style={{ backgroundColor: "var(--surface-subtle)" }}>
            <h3 style={{ marginBottom: 12 }}>{isBn ? "খসড়া পর্যালোচনা (আপনার নিজস্ব কণ্ঠ বজায় রেখে)" : "Draft Review (Preserving Your Voice)"}</h3>

            <div className="grid-3" style={{ gap: 10, marginBottom: 14 }}>
              <div className="card" style={{ padding: 12 }}>
                <div className="muted" style={{ fontSize: "0.78rem" }}>{isBn ? "শব্দ" : "Words"}</div>
                <strong style={{ fontSize: "1.25rem" }}>{review.wordCount}</strong>
              </div>
              <div className="card" style={{ padding: 12 }}>
                <div className="muted" style={{ fontSize: "0.78rem" }}>{isBn ? "সময় (~১৩০/মি)" : "Est. time"}</div>
                <strong style={{ fontSize: "1.25rem" }}>~{review.estimatedSeconds}s</strong>
              </div>
              <div className="card" style={{ padding: 12 }}>
                <div className="muted" style={{ fontSize: "0.78rem" }}>{isBn ? "রেটোরিক্যাল প্রশ্ন" : "Questions"}</div>
                <strong style={{ fontSize: "1.25rem" }}>{review.rhetoricalQuestionCount}</strong>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
              <span className={`badge ${review.appealsDetected.ethos ? "badge--gold" : ""}`}>
                Ethos: {review.appealsDetected.ethos ? "✓" : "—"}
              </span>
              <span className={`badge ${review.appealsDetected.pathos ? "badge--lilac" : ""}`}>
                Pathos: {review.appealsDetected.pathos ? "✓" : "—"}
              </span>
              <span className={`badge ${review.appealsDetected.logos ? "badge--stardust" : ""}`}>
                Logos: {review.appealsDetected.logos ? "✓" : "—"}
              </span>
            </div>

            {review.strengths.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <strong style={{ fontSize: "0.88rem" }}>{isBn ? "শক্তিশালী দিক:" : "What works well:"}</strong>
                <ul className="lesson-list" style={{ fontSize: "0.88rem", marginTop: 4 }}>
                  {review.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <strong style={{ fontSize: "0.88rem" }}>{isBn ? "উন্নয়নের পরামর্শ:" : "Suggested revisions & reasons:"}</strong>
              <ul className="lesson-list" style={{ fontSize: "0.88rem", marginTop: 4 }}>
                {review.revisions.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
