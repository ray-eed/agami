import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import {
  buildConfidenceAwareRecommendations,
  ConfidenceChoice,
  EXPLORATION_AREAS,
} from "../../data/careerMatcherData";
import { getLessonById } from "../../data/lessons";
import { ArrowRightIcon } from "../icons/DomainIcons";

export const CareerMatcher: React.FC = () => {
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";

  const [areaStatus, setAreaStatus] = useState<Record<string, ConfidenceChoice>>({
    communication: "somewhat",
    "people-care": "confident",
    "numbers-logic": "not-confident",
    "digital-tech": "curious",
    "creative-design": "curious",
  });
  const [careerValue, setCareerValue] = useState("helping");
  const [educationStage, setEducationStage] = useState("HSC / College");

  const recommendations = buildConfidenceAwareRecommendations({
    confidentAreas: Object.entries(areaStatus).filter(([, v]) => v === "confident").map(([k]) => k),
    lessConfidentAreas: Object.entries(areaStatus).filter(([, v]) => v === "not-confident").map(([k]) => k),
    curiousAreas: Object.entries(areaStatus).filter(([, v]) => v === "curious").map(([k]) => k),
    enjoyedActivity: "",
    careerValue,
    educationStage,
    areaStatus,
  });

  const choices: { value: ConfidenceChoice; en: string; bn: string }[] = [
    { value: "confident", en: "Confident", bn: "আত্মবিশ্বাসী" },
    { value: "somewhat", en: "Somewhat confident", bn: "মোটামুটি" },
    { value: "not-confident", en: "Not confident yet", bn: "এখনো আত্মবিশ্বাস কম" },
    { value: "curious", en: "Curious / want to explore", bn: "আগ্রহী / শিখতে চাই" },
    { value: "not-interested", en: "Not interested", bn: "আগ্রহ নেই" },
    { value: "not-sure", en: "Not sure", bn: "নিশ্চিত নই" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className="card" style={{ backgroundColor: "var(--stardust-soft)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <span className="badge badge--gold" style={{ marginBottom: 8 }}>
              {isBn ? "আত্মবিশ্বাস-ভিত্তিক অন্বেষণ (প্রোটোটাইপ)" : "Confidence-Aware Career Explorer (Prototype)"}
            </span>
            <h2 style={{ marginBottom: 4 }}>{isBn ? "ক্যারিয়ার ম্যাচার" : "Career Matcher"}</h2>
            <p className="muted" style={{ fontSize: "0.92rem", marginBottom: 0 }}>
              {isBn
                ? "আত্মবিশ্বাস স্থায়ী যোগ্যতা নয় — যে বিষয়ে এখনো আত্মবিশ্বাস কম, সেটিও শেখার মাধ্যমে অর্জন করা সম্ভব।"
                : "Confidence is not fixed ability. Areas where you feel less confident today are never closed off — they simply show where starter practice helps."}
            </p>
          </div>
          <Link to="/learn/career-discovery-1" className="btn btn--secondary btn--sm">
            {isBn ? "ক্যারিয়ার পাঠ পড়ুন" : "Career Discovery lesson"}
          </Link>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        {/* Left: Confidence & Interest Mapper */}
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>
            {isBn ? "১. কোন ক্ষেত্রে আপনার অনুভূতি কেমন?" : "1. How do you feel about these areas right now?"}
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {EXPLORATION_AREAS.map((area) => (
              <label key={area.id}>
                <span style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: 5 }}>
                  {isBn ? area.labelBn : area.labelEn}
                </span>
                <select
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
              </label>
            ))}

            <label>
              <span style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: 5 }}>
                {isBn ? "২. ভবিষ্যৎ কাজে কোন বিষয়টি আপনার কাছে বেশি গুরুত্বপূর্ণ?" : "2. What matters most to you in future work?"}
              </span>
              <select className="select" value={careerValue} onChange={(e) => setCareerValue(e.target.value)}>
                <option value="helping">{isBn ? "মানুষকে সরাসরি সাহায্য করা" : "Helping people directly"}</option>
                <option value="creativity">{isBn ? "সৃজনশীলতা ও প্রকাশ" : "Creativity & expression"}</option>
                <option value="building">{isBn ? "বাস্তব কিছু নির্মাণ বা ব্যবসা" : "Building tools or business"}</option>
                <option value="research">{isBn ? "গবেষণা ও বিশ্লেষণ" : "Research & problem-solving"}</option>
                <option value="stability">{isBn ? "স্থায়িত্ব ও স্পষ্ট কাঠামো" : "Stability & clear growth"}</option>
              </select>
            </label>

            <label>
              <span style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: 5 }}>
                {isBn ? "৩. বর্তমান শিক্ষা বা জীবনের স্তর" : "3. Current stage"}
              </span>
              <select className="select" value={educationStage} onChange={(e) => setEducationStage(e.target.value)}>
                <option value="SSC">SSC / Secondary</option>
                <option value="HSC / College">HSC / College</option>
                <option value="University / Vocational">University / Vocational</option>
                <option value="Working / Career Shift">Working / Career Shift</option>
              </select>
            </label>
          </div>
        </div>

        {/* Right: Exploratory Recommendations */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {recommendations.map((rec) => (
            <div key={rec.id} className="card" style={{ backgroundColor: "var(--surface-subtle)" }}>
              <span className="badge badge--heavenly" style={{ marginBottom: 8 }}>
                {isBn ? "অন্বেষণযোগ্য ক্ষেত্র" : "Exploratory direction"}
              </span>
              <h3 style={{ marginBottom: 6 }}>{isBn ? rec.areaBn : rec.areaEn}</h3>
              <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 12 }}>
                {isBn ? rec.whyExploreBn : rec.whyExploreEn}
              </p>

              <div className="grid-2" style={{ gap: 10, marginBottom: 12 }}>
                <div>
                  <strong style={{ fontSize: "0.84rem" }}>{isBn ? "প্রয়োজনীয় দক্ষতা:" : "Commonly used skills:"}</strong>
                  <ul className="lesson-list" style={{ fontSize: "0.84rem", marginTop: 4 }}>
                    {(isBn ? rec.skillsUsedBn : rec.skillsUsedEn).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong style={{ fontSize: "0.84rem" }}>{isBn ? "যেগুলো চর্চা করতে পারেন:" : "Skills to build:"}</strong>
                  <ul className="lesson-list" style={{ fontSize: "0.84rem", marginTop: 4 }}>
                    {(isBn ? rec.skillsToBuildBn : rec.skillsToBuildEn).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p style={{ fontSize: "0.86rem", marginBottom: 10 }}>
                <strong>{isBn ? "পরবর্তী ধাপ: " : "Next step: "}</strong>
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

              <details style={{ fontSize: "0.84rem" }}>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  {isBn ? "সিদ্ধান্তের আগে যে প্রশ্নগুলো যাচাই করবেন" : "Questions to investigate before deciding"}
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
      </div>
    </div>
  );
};
