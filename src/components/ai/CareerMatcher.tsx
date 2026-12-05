import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import {
  buildConfidenceAwareRecommendations,
  ConfidenceChoice,
  EXPLORATION_AREAS,
} from "../../data/careerMatcherData";
import { getLessonById } from "../../data/lessons";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons/DomainIcons";

export const CareerMatcher: React.FC = () => {
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [areaStatus, setAreaStatus] = useState<Record<string, ConfidenceChoice>>({
    communication: "somewhat",
    "people-care": "confident",
    "numbers-logic": "not-confident",
    "digital-tech": "curious",
    "creative-design": "curious",
  });
  const [enjoyedActivity, setEnjoyedActivity] = useState("helping");
  const [careerValue, setCareerValue] = useState("helping");
  const [educationStage, setEducationStage] = useState("HSC / College");

  const recommendations = buildConfidenceAwareRecommendations({
    confidentAreas: Object.entries(areaStatus).filter(([, v]) => v === "confident").map(([k]) => k),
    lessConfidentAreas: Object.entries(areaStatus).filter(([, v]) => v === "not-confident").map(([k]) => k),
    curiousAreas: Object.entries(areaStatus).filter(([, v]) => v === "curious").map(([k]) => k),
    enjoyedActivity,
    careerValue,
    educationStage,
    areaStatus,
  });

  const choices: { value: ConfidenceChoice; en: string; bn: string }[] = [
    { value: "confident", en: "Confident", bn: "আত্মবিশ্বাসী" },
    { value: "somewhat", en: "Somewhat confident", bn: "মোটামুটি" },
    { value: "not-confident", en: "Not confident yet / want to improve", bn: "আত্মবিশ্বাস কম / শিখতে চাই" },
    { value: "curious", en: "Curious / want to explore", bn: "আগ্রহী / অন্বেষণ করতে চাই" },
    { value: "not-interested", en: "Not interested", bn: "আগ্রহ নেই" },
    { value: "not-sure", en: "Not sure / skip", bn: "নিশ্চিত নই / এড়িয়ে যান" },
  ];

  return (
    <div style={{ maxWidth: 880, marginInline: "auto", display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Step indicator */}
      <div className="card" style={{ backgroundColor: "var(--stardust-soft)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <span className="badge badge--gold" style={{ marginBottom: 8 }}>
              {isBn ? "ধাপে ধাপে নির্দেশিকা (প্রোটোটাইপ)" : "Step-by-step Guidance (Prototype)"}
            </span>
            <h2 style={{ marginBottom: 4 }}>{isBn ? "ক্যারিয়ার কাউন্সেলর" : "Career Counselor"}</h2>
            <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 0 }}>
              {isBn
                ? "আপনার আগ্রহ, শক্তি, একাডেমিক ও পেশাগত দিক এবং পরবর্তী ব্যবহারিক পদক্ষেপগুলো অন্বেষণ করুন। এটি একটি নির্দেশনামূলক প্রোটোটাইপ — আত্মবিশ্বাস কম থাকা মানে কোনো পথ বন্ধ হওয়া নয়।"
                : "Explore your interests, strengths, academic or career pathways, and realistic next steps at your own pace. Prototype guidance — lower confidence today never excludes you from a field."}
            </p>
          </div>
          <div className="pill-toggle-group">
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                type="button"
                className={`pill-toggle ${step === num ? "is-active" : ""}`}
                onClick={() => setStep(num as 1 | 2 | 3 | 4)}
                style={{ padding: "6px 12px", fontSize: "0.82rem" }}
              >
                {num === 4 ? (isBn ? "ফলাফল" : "Results") : `${isBn ? "ধাপ" : "Step"} ${num}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step 1: Confidence & Curiosity */}
      {step === 1 && (
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>
            {isBn
              ? "ধাপ ১: কোন ক্ষেত্রগুলোতে আপনার আগ্রহ বা আত্মবিশ্বাস কেমন?"
              : "Step 1: How do you feel about these areas right now?"}
          </h3>
          <div className="stack-sm">
            {EXPLORATION_AREAS.map((area) => (
              <div key={area.id} className="career-area-row">
                <label htmlFor={`career-area-${area.id}`} style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                  {isBn ? area.labelBn : area.labelEn}
                </label>
                <select
                  id={`career-area-${area.id}`}
                  className="select"
                  value={areaStatus[area.id]}
                  onChange={(e) =>
                    setAreaStatus((prev) => ({ ...prev, [area.id]: e.target.value as ConfidenceChoice }))
                  }
                >
                  {choices.map((c) => (
                    <option key={c.value} value={c.value}>
                      {isBn ? c.bn : c.en}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 18 }}>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStep(2)}>
              {isBn ? "এড়িয়ে যান" : "Skip"}
            </button>
            <button type="button" className="btn btn--primary btn--sm" onClick={() => setStep(2)}>
              <span>{isBn ? "পরবর্তী ধাপ" : "Next step"}</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Activities & Values */}
      {step === 2 && (
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>
            {isBn ? "ধাপ ২: কোন ধরনের কাজ ও মূল্যবোধ আপনার পছন্দ?" : "Step 2: Which activities & values matter to you?"}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <label>
              <span style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: 6 }}>
                {isBn ? "কোন ধরনের কাজ করতে আনন্দ পান?" : "What kinds of activities do you enjoy?"}
              </span>
              <select className="select" value={enjoyedActivity} onChange={(e) => setEnjoyedActivity(e.target.value)}>
                <option value="helping">{isBn ? "মানুষকে সাহায্য ও শেখানো" : "People-focused & helping"}</option>
                <option value="analytical">{isBn ? "বিশ্লেষণ ও সমস্যা সমাধান" : "Analytical & problem-solving"}</option>
                <option value="creative">{isBn ? "সৃজনশীল লেখা ও ডিজাইন" : "Creative & storytelling"}</option>
                <option value="practical">{isBn ? "হাতে-কলমে বা কারিগরি কাজ" : "Practical, technical & organizing"}</option>
              </select>
            </label>

            <label>
              <span style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: 6 }}>
                {isBn ? "ভবিষ্যৎ কাজে কী সবচেয়ে গুরুত্বপূর্ণ?" : "What matters most in a future career?"}
              </span>
              <select className="select" value={careerValue} onChange={(e) => setCareerValue(e.target.value)}>
                <option value="helping">{isBn ? "মানুষের উপকার করা" : "Helping people directly"}</option>
                <option value="creativity">{isBn ? "সৃজনশীল স্বাধীনতা" : "Creativity & expression"}</option>
                <option value="building">{isBn ? "বাস্তব কিছু গড়ে তোলা / ব্যবসা" : "Building tools or business"}</option>
                <option value="research">{isBn ? "গবেষণা ও গভীর জ্ঞান" : "Research & problem-solving"}</option>
                <option value="stability">{isBn ? "স্থায়িত্ব ও স্পষ্ট অগ্রগতি" : "Stability & steady growth"}</option>
              </select>
            </label>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 18 }}>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStep(1)}>
              <ArrowLeftIcon size={14} />
              <span>{isBn ? "পূর্ববর্তী" : "Back"}</span>
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStep(3)}>
                {isBn ? "এড়িয়ে যান" : "Skip"}
              </button>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => setStep(3)}>
                <span>{isBn ? "পরবর্তী ধাপ" : "Next step"}</span>
                <ArrowRightIcon size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Stage */}
      {step === 3 && (
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>
            {isBn ? "ধাপ ৩: বর্তমান শিক্ষা বা জীবনের পর্যায় (ঐচ্ছিক)" : "Step 3: Current education or life stage (optional)"}
          </h3>
          <label>
            <span style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: 6 }}>
              {isBn ? "বর্তমান পর্যায়" : "Current stage"}
            </span>
            <select className="select" value={educationStage} onChange={(e) => setEducationStage(e.target.value)}>
              <option value="Prefer not to say">{isBn ? "উল্লেখ করতে চাই না" : "Prefer not to say"}</option>
              <option value="SSC">SSC / Secondary</option>
              <option value="HSC / College">HSC / College</option>
              <option value="University / Vocational">University / Vocational</option>
              <option value="Working / Career Shift">Working / Career Shift</option>
            </select>
          </label>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 18 }}>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStep(2)}>
              <ArrowLeftIcon size={14} />
              <span>{isBn ? "পূর্ববর্তী" : "Back"}</span>
            </button>
            <button type="button" className="btn btn--primary btn--sm" onClick={() => setStep(4)}>
              <span>{isBn ? "প্রস্তাবনা দেখুন" : "See exploratory suggestions"}</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Exploratory Results */}
      {step === 4 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <h3 style={{ margin: 0 }}>
              {isBn ? "আপনার জন্য অন্বেষণযোগ্য ক্ষেত্রসমূহ" : "Exploratory Career Areas for You"}
            </h3>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStep(1)}>
              {isBn ? "উত্তর পরিবর্তন করুন" : "Adjust answers"}
            </button>
          </div>

          {recommendations.map((rec) => (
            <div key={rec.id} className="card">
              <span className="badge badge--heavenly" style={{ marginBottom: 8 }}>
                {isBn ? "সম্ভাব্য অন্বেষণ" : "Worth exploring"}
              </span>
              <h3 style={{ marginBottom: 6 }}>{isBn ? rec.areaBn : rec.areaEn}</h3>
              <p className="muted" style={{ fontSize: "0.92rem", marginBottom: 12 }}>
                {isBn ? rec.whyExploreBn : rec.whyExploreEn}
              </p>

              <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
                <div>
                  <strong style={{ fontSize: "0.85rem" }}>{isBn ? "ব্যবহৃত দক্ষতা:" : "Commonly used skills:"}</strong>
                  <ul className="lesson-list" style={{ fontSize: "0.86rem", marginTop: 4 }}>
                    {(isBn ? rec.skillsUsedBn : rec.skillsUsedEn).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong style={{ fontSize: "0.85rem" }}>{isBn ? "পরবর্তী যে দক্ষতা গড়তে পারেন:" : "Skills to develop next:"}</strong>
                  <ul className="lesson-list" style={{ fontSize: "0.86rem", marginTop: 4 }}>
                    {(isBn ? rec.skillsToBuildBn : rec.skillsToBuildEn).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p style={{ fontSize: "0.88rem", marginBottom: 12 }}>
                <strong>{isBn ? "পরবর্তী পদক্ষেপ: " : "Suggested next step: "}</strong>
                {isBn ? rec.nextStepBn : rec.nextStepEn}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                {rec.lessonIds.map((lid) => {
                  const lesson = getLessonById(lid);
                  if (!lesson) return null;
                  return (
                    <Link key={lid} to={`/learn/${lid}`} className="btn btn--primary btn--sm">
                      <span>{isBn && lesson.titleBn ? lesson.titleBn : lesson.title}</span>
                      <ArrowRightIcon size={14} />
                    </Link>
                  );
                })}
              </div>

              <details style={{ fontSize: "0.85rem" }}>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  {isBn ? "সিদ্ধান্তের আগে যে প্রশ্নগুলো যাচাই করবেন" : "Questions to investigate"}
                </summary>
                <ul className="lesson-list" style={{ marginTop: 6 }}>
                  {(isBn ? rec.questionsToAskBn : rec.questionsToAskEn).map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
