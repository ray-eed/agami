import React from "react";
import { Link } from "react-router-dom";
import { LearningPathItem } from "../../data/learningPaths";
import { Lang } from "../../data/i18n";
import { ArrowRightIcon, DomainIcon } from "../icons/DomainIcons";

interface LearningPathCardProps {
  path: LearningPathItem;
  lang: Lang;
  index: number;
}

export const LearningPathCard: React.FC<LearningPathCardProps> = ({ path, lang, index }) => {
  const isBn = lang === "bn";
  const steps = isBn ? path.stepsBn : path.stepsEn;

  const badgeTone =
    path.accent === "stardust"
      ? "badge--stardust"
      : path.accent === "gold"
      ? "badge--gold"
      : "badge--heavenly";

  return (
    <article
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 18,
      }}
    >
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <span className={`badge ${badgeTone}`}>
            {isBn ? `যাত্রা ০${index + 1}` : `Journey 0${index + 1}`}
          </span>
          <span style={{ color: "var(--midnight)" }}>
            <DomainIcon name={path.domain} size={22} />
          </span>
        </div>

        <h3 style={{ marginTop: 14, marginBottom: 8 }}>{isBn ? path.titleBn : path.titleEn}</h3>
        <p className="muted" style={{ fontSize: "0.94rem", marginBottom: 16 }}>
          {isBn ? path.descBn : path.descEn}
        </p>

        <ol
          style={{
            margin: 0,
            paddingLeft: 18,
            display: "flex",
            flexDirection: "column",
            gap: 6,
            fontSize: "0.88rem",
            color: "var(--text)",
          }}
        >
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
        <Link to={`/learn/${path.lessonId}`} className="btn btn--primary btn--sm">
          <span>{isBn ? "পাঠ শুরু করুন" : "Start lesson"}</span>
          <ArrowRightIcon size={15} />
        </Link>
        {path.companionAction && (
          <Link to={path.companionAction.route} className="btn btn--ghost btn--sm">
            {isBn ? path.companionAction.labelBn : path.companionAction.labelEn}
          </Link>
        )}
      </div>
    </article>
  );
};
