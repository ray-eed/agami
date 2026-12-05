import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { getLessonById } from "../../data/lessons";
import { ACADEMIC_SECTORS, AcademicGroup, AcademicStage } from "../../data/sscHscData";
import { ArrowRightIcon } from "../icons/DomainIcons";

export const AcademicExplorer: React.FC = () => {
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";

  const [stage, setStage] = useState<AcademicStage>("studying");
  const [group, setGroup] = useState<AcademicGroup>("science");
  const [creativeInterest, setCreativeInterest] = useState(true);
  const [showAllSectors, setShowAllSectors] = useState(true);

  const visibleSectors = ACADEMIC_SECTORS.filter((sector) => {
    if (showAllSectors) return true;
    if (creativeInterest && sector.creativeLink) return true;
    return sector.overlappingGroups.includes(group);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className="card" style={{ backgroundColor: "var(--stardust-soft)" }}>
        <span className="badge badge--gold" style={{ marginBottom: 8 }}>
          {isBn ? "একাডেমিক অন্বেষণ · পথ ও বিষয় নির্দেশিকা" : "Academic Explorer · Study & Career Pathways"}
        </span>
        <h2 style={{ marginBottom: 6 }}>
          {isBn
            ? "একাডেমিক ক্ষেত্র, বিষয় ও সম্ভাব্য উচ্চশিক্ষা-পরবর্তী পথ"
            : "Explore Academic Areas, Subjects & Career Connections"}
        </h2>
        <p className="muted" style={{ fontSize: "0.93rem", maxWidth: "74ch", marginBottom: 14 }}>
          {isBn
            ? "বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক হলো প্রচলিত একাডেমিক পটভূমি; আর সৃজনশীলতা (ডিজাইন, লেখালেখি, মিডিয়া, চলচ্চিত্র) হলো যেকোনো পটভূমির সাথেই যুক্তযোগ্য আগ্রহের ক্ষেত্র।"
            : "Explore how academic backgrounds—Science, Business Studies/Commerce, Humanities/Arts, and cross-disciplinary Creative pathways—connect to related subjects, practical skills, and career directions."}
        </p>

        <div
          role="note"
          style={{
            padding: "10px 14px",
            borderRadius: "var(--radius-sm)",
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            fontSize: "0.86rem",
          }}
        >
          <strong>{isBn ? "গুরুত্বপূর্ণ তথ্য: " : "Accuracy note: "}</strong>
          {isBn
            ? "বিশ্ববিদ্যালয় বা প্রতিষ্ঠানের ভর্তির যোগ্যতা, আসন ও বিষয়ভিত্তিক শর্ত প্রতি বছর পরিবর্তিত হয়। চূড়ান্ত সিদ্ধান্তের আগে সংশ্লিষ্ট প্রতিষ্ঠানের অফিসিয়াল সার্কুলার যাচাই করুন।"
            : "Admission prerequisites vary by institution, program, and year. This explorer supports broad academic and career discovery — always verify current eligibility rules directly with the relevant university or board."}
        </div>
      </div>

      {/* Questions panel */}
      <div className="card">
        <div className="grid-3" style={{ gap: 16 }}>
          <label>
            <span style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, marginBottom: 6 }}>
              {isBn ? "১. আপনার বর্তমান একাডেমিক ধাপ" : "1. Current academic stage"}
            </span>
            <select className="select" value={stage} onChange={(e) => setStage(e.target.value as AcademicStage)}>
              <option value="exploring">{isBn ? "আগ্রহ ও বিষয় অন্বেষণ করছি" : "Exploring study interests"}</option>
              <option value="studying">{isBn ? "বর্তমানে অধ্যয়নরত" : "Currently studying"}</option>
              <option value="transitioning">{isBn ? "পরবর্তী ধাপের জন্য প্রস্তুতি নিচ্ছি" : "Preparing for next study or career step"}</option>
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, marginBottom: 6 }}>
              {isBn ? "২. আপনার একাডেমিক পটভূমি / ক্ষেত্র" : "2. Academic background / interest"}
            </span>
            <select className="select" value={group} onChange={(e) => setGroup(e.target.value as AcademicGroup)}>
              <option value="science">{isBn ? "বিজ্ঞান (Science)" : "Science"}</option>
              <option value="business">{isBn ? "ব্যবসায় শিক্ষা (Business Studies / Commerce)" : "Business Studies / Commerce"}</option>
              <option value="humanities">{isBn ? "মানবিক (Humanities / Arts)" : "Humanities / Arts"}</option>
              <option value="other">{isBn ? "অন্যান্য / সমমান (কারিগরি / মাদ্রাসা)" : "Technical / Vocational / Equivalent"}</option>
              <option value="unsure">{isBn ? "এখনো নিশ্চিত নই" : "Exploring all options"}</option>
            </select>
          </label>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 8 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: "0.88rem", fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={creativeInterest}
                onChange={(e) => setCreativeInterest(e.target.checked)}
                style={{ width: 17, height: 17, accentColor: "var(--midnight)" }}
              />
              <span>{isBn ? "সৃজনশীল আগ্রহ (ডিজাইন/মিডিয়া/লেখা) অন্তর্ভুক্ত করুন" : "Include creative interest pathways"}</span>
            </label>

            <div className="pill-toggle-group">
              <button
                type="button"
                className={`pill-toggle ${showAllSectors ? "is-active" : ""}`}
                onClick={() => setShowAllSectors(true)}
                style={{ padding: "6px 12px", fontSize: "0.82rem" }}
              >
                {isBn ? "সকল ১০টি খাত দেখুন" : "Show all 10 sectors"}
              </button>
              <button
                type="button"
                className={`pill-toggle ${!showAllSectors ? "is-active" : ""}`}
                onClick={() => setShowAllSectors(false)}
                style={{ padding: "6px 12px", fontSize: "0.82rem" }}
              >
                {isBn ? "বিভাগের সাথে প্রাসঙ্গিক খাত" : "Highlight matching group"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Browsable sector cards */}
      <div className="grid-2">
        {visibleSectors.map((sector) => {
          const matchesGroup = sector.overlappingGroups.includes(group);
          return (
            <article key={sector.id} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                  {matchesGroup && (
                    <span className="badge badge--gold">
                      {isBn ? "আপনার বিভাগের সাথে প্রাসঙ্গিক" : "Overlaps with your group"}
                    </span>
                  )}
                  {sector.creativeLink && (
                    <span className="badge badge--lilac">
                      {isBn ? "সৃজনশীল পথ" : "Creative pathway"}
                    </span>
                  )}
                </div>

                <h3 style={{ marginBottom: 6 }}>{isBn ? sector.nameBn : sector.nameEn}</h3>
                <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 10 }}>
                  {isBn ? sector.whatPeopleDoBn : sector.whatPeopleDoEn}
                </p>

                <p style={{ fontSize: "0.85rem", marginBottom: 8 }}>
                  <strong>{isBn ? "সম্ভাব্য পেশা: " : "Example roles: "}</strong>
                  {(isBn ? sector.rolesBn : sector.rolesEn).join(" · ")}
                </p>

                <p style={{ fontSize: "0.85rem", marginBottom: 8 }}>
                  <strong>{isBn ? "প্রয়োজনীয় দক্ষতা: " : "Typical skills: "}</strong>
                  {(isBn ? sector.skillsBn : sector.skillsEn).join(", ")}
                </p>

                <p className="muted" style={{ fontSize: "0.83rem", marginBottom: 0 }}>
                  <strong>{isBn ? "বিষয় সংযোগ: " : "Subject context: "}</strong>
                  {isBn ? sector.subjectsBn : sector.subjectsEn}
                </p>
              </div>

              <div style={{ paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                <p style={{ fontSize: "0.84rem", marginBottom: 10 }}>
                  <strong>{isBn ? "গবেষণার পরবর্তী ধাপ: " : "Next research step: "}</strong>
                  {isBn ? sector.nextStepsBn : sector.nextStepsEn}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {sector.lessonIds.map((lid) => {
                    const lesson = getLessonById(lid);
                    if (!lesson) return null;
                    return (
                      <Link key={lid} to={`/learn/${lid}`} className="btn btn--secondary btn--sm">
                        <span>{isBn && lesson.titleBn ? lesson.titleBn : lesson.title}</span>
                        <ArrowRightIcon size={13} />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const SscHscExplorer = AcademicExplorer;
