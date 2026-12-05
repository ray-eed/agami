import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import {
  generateSpeechPlan,
  localTextDraftAssessmentAdapter,
  ORG_PATTERNS,
  OrgPatternId,
  RHETORIC_APPEALS,
  SpeechAssessmentResult,
  SpeechPurpose,
} from "../../data/speechCoachData";
import { SpeechOutputBar, VoiceInputButton } from "../voice/VoiceControls";

const SAMPLE_DRAFT_BN =
  "সবাইকে শুভেচ্ছা। আজ আমি বলতে চাই কেন প্রতিটি বাড়িতে একটি ছোট প্রাথমিক চিকিৎসার বক্স থাকা জরুরি। প্রথমত, পরিষ্কার পানি ও গজ ছোট কাটাছেঁড়ায় সংক্রমণ কমায়। দ্বিতীয়ত, জরুরি মুহূর্তে হাতের কাছে উপকরণ থাকলে কেউ আতঙ্কিত হয় না। আপনার বাড়ির বক্সে কী কী আছে তা আজই কি একবার দেখে নেবেন? ধন্যবাদ।";

const SAMPLE_DRAFT_EN =
  "Good morning everyone. Today I want to share why keeping a simple home first-aid kit saves stress in everyday life. First, clean water and clean bandages prevent minor kitchen cuts from getting infected. Second, keeping everything in one labelled box means nobody panics when a small injury happens. Will you take five minutes tonight to check what is already in your home kit? Thank you.";

const PRACTICE_PROMPTS = [
  {
    id: "first-aid",
    labelBn: "বাড়িতে প্রাথমিক চিকিৎসা বক্স",
    labelEn: "Home First-Aid Kit (Sample)",
    draftBn: SAMPLE_DRAFT_BN,
    draftEn: SAMPLE_DRAFT_EN,
  },
  {
    id: "introduce-skill",
    labelBn: "২ মিনিটে নিজের শেখা একটি দক্ষতা",
    labelEn: "Introduce a Practical Skill (2-min prompt)",
    draftBn:
      "নমস্কার ও শুভেচ্ছা। আজ আমি ২ মিনিটে বলতে চাই কীভাবে দৈনন্দিন বাজেট মানসিক চাপ কমায়। প্রথমত, সপ্তাহের খরচ লিখে রাখলে অপ্রয়োজনীয় ব্যয় চোখে পড়ে। দ্বিতীয়ত, পরিবারের সবাই মিলে ছোট লক্ষ্য ঠিক করলে সঞ্চয় সহজ হয়। আপনি কি এই সপ্তাহে মাত্র ৩ দিনের খরচ লিখে পরীক্ষা করে দেখবেন? ধন্যবাদ।",
    draftEn:
      "Hello everyone. Today I want to explain why writing down three daily expenses reduces financial stress. First, seeing small recurring costs helps us choose what actually matters. Second, sharing a simple weekly plan with family avoids last-minute surprises. Would you try tracking just three days this week? Thank you.",
  },
];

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

  // Practice & draft review state (supports both Bangla and English practice independent of UI lang)
  const [practiceLang, setPracticeLang] = useState<"bn" | "en">(lang);
  const [draft, setDraft] = useState(lang === "bn" ? SAMPLE_DRAFT_BN : SAMPLE_DRAFT_EN);
  const [assessment, setAssessment] = useState<SpeechAssessmentResult | null>(null);

  const plan = generateSpeechPlan({
    purpose,
    topic,
    audience,
    durationMinutes,
    pattern,
    lang,
  });

  useEffect(() => {
    let active = true;
    localTextDraftAssessmentAdapter
      .assess({ transcript: draft, lang: practiceLang })
      .then((res) => {
        if (active) setAssessment(res);
      });
    return () => {
      active = false;
    };
  }, [draft, practiceLang]);

  const review = assessment?.draftReview;

  const feedbackSpeechText = review
    ? [
        ...review.strengths,
        ...review.revisions,
      ].join(". ")
    : "";

  const planSpeechText = [
    plan.objective,
    plan.thesis,
    ...plan.mainPoints.map((pt) => `${pt.heading}. ${pt.transition}`),
    plan.conclusion,
  ].join(" ");

  return (
    <div className="stack-lg">
      {/* Top header card & sub-tabs */}
      <div className="card" style={{ backgroundColor: "var(--stardust-soft)" }}>
        <div className="cluster--between">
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
            {isBn ? "৩. খসড়া পর্যালোচনা ও ভয়েস অনুশীলন" : "3. Draft Review & Voice Practice"}
          </button>
        </div>
      </div>

      {/* 1. Teaching Module */}
      {subView === "learn" && (
        <div className="stack-lg">
          <div>
            <div className="cluster--between" style={{ marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>
                {isBn ? "প্ররোচনামূলক যোগাযোগ: ইথোস, পাথোস ও লোগোস" : "Persuasive Communication: Ethos, Pathos & Logos"}
              </h3>
              <SpeechOutputBar
                text={RHETORIC_APPEALS.map(
                  (a) => `${isBn ? a.titleBn : a.titleEn}. ${isBn ? a.summaryBn : a.summaryEn}. ${(isBn ? a.howBn : a.howEn).join(". ")}`
                ).join(" ")}
                itemId="speech-teach-rhetoric-all"
                contentLang={lang}
                label={isBn ? "সবগুলো শুনুন" : "Listen to all"}
                compact
              />
            </div>

            <div className="grid-3">
              {RHETORIC_APPEALS.map((item) => {
                const appealTitle = isBn ? item.titleBn : item.titleEn;
                const appealSummary = isBn ? item.summaryBn : item.summaryEn;
                const appealHow = isBn ? item.howBn : item.howEn;
                const appealGuard = isBn ? item.guardrailBn : item.guardrailEn;
                return (
                  <div key={item.id} className="card stack-sm">
                    <div className="cluster--between">
                      <span className="badge badge--stardust">{item.id.toUpperCase()}</span>
                      <SpeechOutputBar
                        text={`${appealTitle}. ${appealSummary}. ${appealHow.join(". ")}. ${appealGuard}`}
                        itemId={`speech-appeal-${item.id}`}
                        contentLang={lang}
                        compact
                      />
                    </div>
                    <h4 style={{ marginBottom: 2 }}>{appealTitle}</h4>
                    <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 4 }}>
                      {appealSummary}
                    </p>
                    <ul className="lesson-list" style={{ fontSize: "0.88rem", marginTop: 0 }}>
                      {appealHow.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <div className="lesson-callout lesson-callout--myth" style={{ fontSize: "0.84rem", marginTop: "auto" }}>
                      <strong>{isBn ? "সতর্কতা: " : "Ethics & balance: "}</strong>
                      {appealGuard}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rhetorical Questions */}
          <div className="card">
            <div className="cluster--between" style={{ marginBottom: 10 }}>
              <h3 style={{ margin: 0 }}>
                {isBn ? "রেটোরিক্যাল প্রশ্ন (Rhetorical Questions)" : "Rhetorical Questions"}
              </h3>
              <SpeechOutputBar
                text={
                  isBn
                    ? `রেটোরিক্যাল প্রশ্ন হলো এমন প্রশ্ন যার উত্তর শ্রোতার কাছ থেকে মৌখিকভাবে আশা করা হয় না — বরং শ্রোতাকে মনে মনে ভাবানোর জন্য জিজ্ঞাসা করা হয়। নমুনা প্রশ্ন: ${plan.rhetoricalQuestions.join(" ")}`
                    : `A rhetorical question is asked to make listeners reflect silently rather than answer out loud. Used sparingly, it pulls attention right before a key point. Sample questions: ${plan.rhetoricalQuestions.join(" ")}`
                }
                itemId="speech-teach-rhetorical-q"
                contentLang={lang}
                compact
              />
            </div>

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
            <div className="cluster--between" style={{ marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>
                {isBn ? "বক্তব্য সাজানোর কাঠামো (যেকোনো একটি বেছে নিন)" : "Organizational Patterns (Choose what fits your goal)"}
              </h3>
              <SpeechOutputBar
                text={ORG_PATTERNS.map(
                  (p) => `${isBn ? p.nameBn : p.nameEn}. ${isBn ? p.whenBn : p.whenEn}`
                ).join(" ")}
                itemId="speech-teach-patterns"
                contentLang={lang}
                label={isBn ? "কাঠামোগুলো শুনুন" : "Listen to patterns"}
                compact
              />
            </div>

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

      {/* 2. Setup & Planner */}
      {subView === "plan" && (
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div className="card">
            <h3 style={{ marginBottom: 14 }}>{isBn ? "বক্তব্যের বিবরণ দিন" : "Speech setup"}</h3>
            <div className="stack-sm" style={{ gap: 12 }}>
              <label>
                <span className="field-label">{isBn ? "উদ্দেশ্য" : "Purpose"}</span>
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
                <span className="field-label">{isBn ? "বিষয়" : "Topic"}</span>
                <input className="input" value={topic} onChange={(e) => setTopic(e.target.value)} />
              </label>

              <label>
                <span className="field-label">{isBn ? "শ্রোতা" : "Audience"}</span>
                <input className="input" value={audience} onChange={(e) => setAudience(e.target.value)} />
              </label>

              <div className="grid-2" style={{ gap: 10 }}>
                <label>
                  <span className="field-label">{isBn ? "সময়কাল (মিনিট)" : "Duration (min)"}</span>
                  <select className="select" value={durationMinutes} onChange={(e) => setDurationMinutes(Number(e.target.value))}>
                    <option value={1}>1 min</option>
                    <option value={2}>2 min</option>
                    <option value={3}>3 min</option>
                    <option value={5}>5 min</option>
                  </select>
                </label>

                <label>
                  <span className="field-label">{isBn ? "অভিজ্ঞতা" : "Confidence"}</span>
                  <select className="select" value={confidence} onChange={(e) => setConfidence(e.target.value)}>
                    <option value="beginner">{isBn ? "নতুন" : "Beginner"}</option>
                    <option value="some">{isBn ? "কিছুটা অভিজ্ঞ" : "Some experience"}</option>
                    <option value="confident">{isBn ? "আত্মবিশ্বাসী" : "Confident"}</option>
                  </select>
                </label>
              </div>

              <label>
                <span className="field-label">{isBn ? "কাঠামোর ধরন" : "Organizational pattern"}</span>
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
            <div className="cluster--between" style={{ marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>{isBn ? "প্রস্তাবিত আউটলাইন (ডেমো)" : "Generated Speech Outline (Demo)"}</h3>
            </div>

            <div style={{ marginBottom: 14 }}>
              <SpeechOutputBar
                text={planSpeechText}
                itemId="speech-plan"
                contentLang={lang}
                label={isBn ? "আউটলাইন শুনুন" : "Listen to outline"}
                showVoiceSelector
              />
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

      {/* 3. Draft Review & Honest Voice Practice */}
      {subView === "review" && (
        <div className="stack-md">
          {/* Honest capability distinction notice */}
          <div className="card" style={{ backgroundColor: "var(--lunar-gold-soft)", borderColor: "var(--lunar-gold)" }}>
            <div className="cluster--between" style={{ marginBottom: 6 }}>
              <strong>
                {isBn ? "স্পিচ কোচের তিনটি আলাদা ধাপ (স্বচ্ছ প্রোটোটাইপ তথ্য)" : "Three Distinct Capabilities (Honest Scope)"}
              </strong>
              <span className="badge badge--gold">
                {isBn ? "টেক্সট-ভিত্তিক প্রোটোটাইপ পর্যালোচনা" : "Text-Based Prototype Feedback"}
              </span>
            </div>
            <p style={{ fontSize: "0.88rem", margin: 0 }}>
              {isBn
                ? "১) টেক্সট-টু-স্পিচ: নমুনা বা পরামর্শ শুনে নিন। ২) স্পিচ-টু-টেক্সট: মাইক্রোফোন ব্যবহার করে আপনার কথা খসড়া হিসেবে লিখুন ও সম্পাদনা করুন। ৩) খসড়া পর্যালোচনা: এটি লিখিত খসড়ার কাঠামো ও যুক্তি বিশ্লেষণ করে — কোনো কাঁচা অডিও, উচ্চারণ, স্বরভঙ্গি বা বাচনভঙ্গি মূল্যায়ন করে না।"
                : "1) Text-to-Speech lets you listen to a sample or feedback. 2) Speech-to-Text captures your spoken words into an editable transcript. 3) Draft Review evaluates written structure and rhetorical balance using local rules — it does not record raw audio or assess pronunciation, accent, pitch, or vocal delivery."}
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: "start" }}>
            <div className="card stack-sm">
              <div className="cluster--between">
                <h3 style={{ margin: 0 }}>{isBn ? "খসড়া লিখুন বা মুখে বলে ট্রান্সক্রাইব করুন" : "Write or dictate your draft"}</h3>
                <div className="pill-toggle-group" role="group" aria-label={isBn ? "অনুশীলনের ভাষা" : "Practice language"}>
                  <button
                    type="button"
                    className={`pill-toggle ${practiceLang === "bn" ? "is-active" : ""}`}
                    aria-pressed={practiceLang === "bn"}
                    onClick={() => {
                      setPracticeLang("bn");
                      setDraft(SAMPLE_DRAFT_BN);
                    }}
                    style={{ padding: "4px 10px", fontSize: "0.8rem" }}
                  >
                    বাংলা
                  </button>
                  <button
                    type="button"
                    className={`pill-toggle ${practiceLang === "en" ? "is-active" : ""}`}
                    aria-pressed={practiceLang === "en"}
                    onClick={() => {
                      setPracticeLang("en");
                      setDraft(SAMPLE_DRAFT_EN);
                    }}
                    style={{ padding: "4px 10px", fontSize: "0.8rem" }}
                  >
                    English
                  </button>
                </div>
              </div>

              {/* Distinct Section A: Record/Dictate Your Own Voice */}
              <div style={{ padding: "10px 12px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}>
                  {isBn ? "আপনার নিজের কথায় ট্রান্সক্রিপ্ট যোগ করুন (Speech-to-Text):" : "Dictate your own speaking practice (editable transcript):"}
                </div>
                <VoiceInputButton
                  inputLang={practiceLang}
                  onRecognized={(spoken) => setDraft((prev) => (prev ? `${prev} ${spoken}` : spoken))}
                />
              </div>

              <textarea
                className="textarea"
                rows={7}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label={isBn ? "বক্তব্যের খসড়া বা ট্রান্সক্রিপ্ট" : "Speech draft or editable transcript"}
              />

              {/* Distinct Section B: Listen to Sample */}
              <div style={{ padding: "10px 12px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--stardust-soft)", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}>
                  {isBn ? "খসড়াটি পড়ে শোনাতে শুনুন (Text-to-Speech):" : "Listen to this draft read aloud (Text-to-Speech):"}
                </div>
                <SpeechOutputBar
                  text={draft}
                  itemId={`speech-draft-${practiceLang}`}
                  contentLang={practiceLang}
                  label={isBn ? "নমুনা / খসড়া শুনুন" : "Listen to draft"}
                  compact
                />
              </div>

              <div className="cluster">
                {PRACTICE_PROMPTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setDraft(practiceLang === "bn" ? p.draftBn : p.draftEn)}
                  >
                    {isBn ? p.labelBn : p.labelEn}
                  </button>
                ))}
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setDraft("")}>
                  {isBn ? "মুছুন" : "Clear"}
                </button>
              </div>
            </div>

            <div className="card stack-sm" style={{ backgroundColor: "var(--surface-subtle)" }}>
              <div className="cluster--between">
                <h3 style={{ margin: 0 }}>
                  {isBn ? "টেক্সট-ভিত্তিক খসড়া পর্যালোচনা (প্রোটোটাইপ)" : "Text-Based Draft Review (Prototype)"}
                </h3>
              </div>

              {assessment && (
                <p className="muted" style={{ fontSize: "0.82rem", margin: 0 }}>
                  {assessment.scopeNote}
                </p>
              )}

              {review && (
                <>
                  <div className="grid-3" style={{ gap: 10 }}>
                    <div className="card" style={{ padding: 12 }}>
                      <div className="muted" style={{ fontSize: "0.78rem" }}>{isBn ? "শব্দ" : "Words"}</div>
                      <strong style={{ fontSize: "1.25rem" }}>{review.wordCount}</strong>
                    </div>
                    <div className="card" style={{ padding: 12 }}>
                      <div className="muted" style={{ fontSize: "0.78rem" }}>{isBn ? "আনুমানিক সময়" : "Est. pace"}</div>
                      <strong style={{ fontSize: "1.25rem" }}>~{review.estimatedSeconds}s</strong>
                    </div>
                    <div className="card" style={{ padding: 12 }}>
                      <div className="muted" style={{ fontSize: "0.78rem" }}>{isBn ? "রেটোরিক্যাল প্রশ্ন" : "Questions"}</div>
                      <strong style={{ fontSize: "1.25rem" }}>{review.rhetoricalQuestionCount}</strong>
                    </div>
                  </div>

                  <div className="cluster" style={{ gap: 6 }}>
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

                  {feedbackSpeechText && (
                    <SpeechOutputBar
                      text={feedbackSpeechText}
                      itemId="speech-review-feedback"
                      contentLang={practiceLang}
                      label={isBn ? "পরামর্শ শুনুন" : "Listen to feedback"}
                      compact
                    />
                  )}

                  {review.strengths.length > 0 && (
                    <div>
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
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
