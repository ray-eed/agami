import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { getDomainById } from "../../data/domains";
import { LessonItem } from "../../data/lessons";
import { BookmarkIcon, CheckCircleIcon, ClockIcon, DomainIcon } from "../icons/DomainIcons";

interface LessonCardProps {
  lesson: LessonItem;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson }) => {
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";
  const domain = getDomainById(lesson.domain);

  const isCompleted = state.completedLessons.includes(lesson.id);
  const isStarted = state.startedLessons.includes(lesson.id) && !isCompleted;
  const isSaved = state.savedLessons.includes(lesson.id);

  const title = isBn && lesson.titleBn ? lesson.titleBn : lesson.title;
  const desc = isBn && lesson.descBn ? lesson.descBn : lesson.desc;
  const domainName = domain ? (isBn ? domain.nameBn : domain.nameEn) : "";

  return (
    <Link to={`/learn/${lesson.id}`} className="card card--interactive lesson-card">
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span className="badge badge--midnight">
            <DomainIcon name={lesson.domain} size={14} />
            <span>{domainName}</span>
          </span>
          {lesson.flagship && (
            <span className="badge badge--lilac">{isBn ? "মূল পাঠ" : "Flagship"}</span>
          )}
          {isCompleted && (
            <span className="badge badge--gold">
              <CheckCircleIcon size={13} />
              <span>{isBn ? "সম্পন্ন" : "Completed"}</span>
            </span>
          )}
          {isStarted && (
            <span className="badge badge--stardust">{isBn ? "চলমান" : "In progress"}</span>
          )}
          {isSaved && (
            <span className="badge" aria-label={isBn ? "সংরক্ষিত" : "Saved"}>
              <BookmarkIcon size={13} filled />
            </span>
          )}
        </div>

        <h3 style={{ marginBottom: 8 }}>{title}</h3>
        <p className="muted" style={{ fontSize: "0.93rem", marginBottom: 0 }}>
          {desc}
        </p>
      </div>

      <div className="lesson-card__meta">
        <span className="lesson-card__meta-item">
          <ClockIcon size={14} />
          <span>{lesson.duration}</span>
        </span>
        <span className="lesson-card__meta-item">• {lesson.difficulty}</span>
        <span className="lesson-card__meta-item">• {lesson.langTag}</span>
        <span className="lesson-card__meta-item">• {lesson.format}</span>
      </div>
    </Link>
  );
};
