import React from "react";
import { Link } from "react-router-dom";
import { DOMAINS } from "../../data/domains";
import { LESSONS } from "../../data/lessons";
import { Lang } from "../../data/i18n";
import { ArrowRightIcon, DomainIcon } from "../icons/DomainIcons";

interface DomainGridProps {
  lang: Lang;
  onSelectDomain?: (domainId: string) => void;
  activeDomain?: string;
}

export const DomainGrid: React.FC<DomainGridProps> = ({ lang, onSelectDomain, activeDomain }) => {
  const isBn = lang === "bn";

  return (
    <div className="domains-editorial">
      {DOMAINS.map((domain) => {
        const count = LESSONS.filter((l) => l.domain === domain.id).length;
        const topics = isBn ? domain.topicsBn : domain.topicsEn;
        const name = isBn ? domain.nameBn : domain.nameEn;
        const desc = isBn ? domain.descBn : domain.descEn;
        const isActive = activeDomain === domain.id;

        const content = (
          <>
            <div>
              <div className="domain-tile__top">
                <div className="domain-icon-wrap">
                  <DomainIcon name={domain.id} size={24} />
                </div>
                <span className="badge">
                  {count} {isBn ? "টি পাঠ" : count === 1 ? "lesson" : "lessons"}
                </span>
              </div>
              <h3 style={{ marginTop: 14, marginBottom: 8 }}>{name}</h3>
              <p className="muted" style={{ fontSize: "0.94rem", marginBottom: 12 }}>
                {desc}
              </p>
            </div>

            <div>
              <div className="domain-topics">
                {topics.map((topic) => (
                  <span key={topic} className="domain-topic-tag">
                    {topic}
                  </span>
                ))}
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  color: "var(--midnight)",
                }}
              >
                <span>{isBn ? "পাঠ দেখুন" : "Explore domain"}</span>
                <ArrowRightIcon size={15} />
              </div>
            </div>
          </>
        );

        const classNames = `domain-tile domain-tile--${domain.accent} ${
          domain.featured ? "domain-tile--featured" : ""
        }`;

        if (onSelectDomain) {
          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => onSelectDomain(isActive ? "" : domain.id)}
              className={classNames}
              style={{
                textAlign: "left",
                cursor: "pointer",
                borderColor: isActive ? "var(--midnight)" : undefined,
                boxShadow: isActive ? "0 0 0 2px var(--midnight)" : undefined,
              }}
              aria-pressed={isActive}
            >
              {content}
            </button>
          );
        }

        return (
          <Link key={domain.id} to={`/explore?domain=${domain.id}`} className={classNames}>
            {content}
          </Link>
        );
      })}
    </div>
  );
};
