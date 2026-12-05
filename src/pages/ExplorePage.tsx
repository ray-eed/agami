import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { UI_COPY } from "../data/i18n";
import { DOMAINS } from "../data/domains";
import { LESSONS } from "../data/lessons";
import { LEARNING_PATHS } from "../data/learningPaths";
import { Section } from "../components/layout/Section";
import { SearchBar } from "../components/common/SearchBar";
import { DomainGrid } from "../components/explore/DomainGrid";
import { LearningPathCard } from "../components/explore/LearningPathCard";
import { LessonCard } from "../components/explore/LessonCard";

export const ExplorePage: React.FC = () => {
  const { state } = useApp();
  const lang = state.prefs.lang;
  const t = UI_COPY[lang].explore;

  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [domainFilter, setDomainFilter] = useState(searchParams.get("domain") || "");
  const [difficultyFilter, setDifficultyFilter] = useState("");
  const [langFilter, setLangFilter] = useState("");
  const [durationFilter, setDurationFilter] = useState("");
  const [formatFilter, setFormatFilter] = useState("");

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setDomainFilter(searchParams.get("domain") || "");
  }, [searchParams]);

  const updateUrlParams = (nextQ: string, nextDomain: string) => {
    const next = new URLSearchParams();
    if (nextQ) next.set("q", nextQ);
    if (nextDomain) next.set("domain", nextDomain);
    setSearchParams(next, { replace: true });
  };

  const resetAll = () => {
    setQuery("");
    setDomainFilter("");
    setDifficultyFilter("");
    setLangFilter("");
    setDurationFilter("");
    setFormatFilter("");
    setSearchParams({}, { replace: true });
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filteredLessons = LESSONS.filter((lesson) => {
    if (domainFilter && lesson.domain !== domainFilter) return false;
    if (difficultyFilter && lesson.difficulty !== difficultyFilter) return false;
    if (langFilter && lesson.langTag !== langFilter) return false;
    if (durationFilter === "short" && lesson.durationMinutes >= 25) return false;
    if (durationFilter === "medium" && lesson.durationMinutes < 25) return false;
    if (formatFilter && lesson.format !== formatFilter) return false;
    if (normalizedQuery) {
      const haystack = [
        lesson.title,
        lesson.titleBn || "",
        lesson.desc,
        lesson.descBn || "",
        lesson.sections.what,
        lesson.domain,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const hasActiveFilter = Boolean(
    normalizedQuery || domainFilter || difficultyFilter || langFilter || durationFilter || formatFilter
  );

  const suggestions = LESSONS.map((lesson) => ({
    id: lesson.id,
    label: lang === "bn" && lesson.titleBn ? lesson.titleBn : lesson.title,
    meta: lesson.duration,
    query: lang === "bn" && lesson.titleBn ? lesson.titleBn : lesson.title,
  }));

  return (
    <>
      <Section variant="white" compact ariaLabel={t.title}>
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>{UI_COPY[lang].nav.explore}</span>
        </p>
        <h1>{t.title}</h1>
        <p className="muted" style={{ maxWidth: "60ch", marginBottom: 22 }}>
          {t.subtitle}
        </p>

        <div style={{ maxWidth: 620, marginBottom: 20 }}>
          <SearchBar
            initialValue={query}
            placeholder={t.searchPlaceholder}
            suggestions={suggestions}
            onSelectSuggestion={(item) => {
              const nextQ = item.query || item.label;
              setQuery(nextQ);
              updateUrlParams(nextQ, domainFilter);
            }}
            onChange={(val) => {
              setQuery(val);
              updateUrlParams(val, domainFilter);
            }}
            onSubmit={(val) => {
              setQuery(val);
              updateUrlParams(val, domainFilter);
            }}
            ariaLabel={t.searchPlaceholder}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(165px, 1fr))",
            gap: 12,
            alignItems: "end",
          }}
        >
          <label>
            <span style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 5 }}>
              {t.filters.domain}
            </span>
            <select
              className="select"
              value={domainFilter}
              onChange={(e) => {
                setDomainFilter(e.target.value);
                updateUrlParams(query, e.target.value);
              }}
            >
              <option value="">{t.filters.allDomains}</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>
                  {lang === "bn" ? d.nameBn : d.nameEn}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 5 }}>
              {t.filters.difficulty}
            </span>
            <select
              className="select"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
            >
              <option value="">{t.filters.allDifficulties}</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 5 }}>
              {t.filters.language}
            </span>
            <select className="select" value={langFilter} onChange={(e) => setLangFilter(e.target.value)}>
              <option value="">{t.filters.allLanguages}</option>
              <option value="EN/BN">Bangla + English (EN/BN)</option>
              <option value="EN">English (EN)</option>
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 5 }}>
              {t.filters.duration}
            </span>
            <select
              className="select"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
            >
              <option value="">{t.filters.allDurations}</option>
              <option value="short">{t.filters.durShort}</option>
              <option value="medium">{t.filters.durMedium}</option>
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 5 }}>
              {t.filters.format}
            </span>
            <select className="select" value={formatFilter} onChange={(e) => setFormatFilter(e.target.value)}>
              <option value="">{t.filters.allFormats}</option>
              <option value="Interactive Lesson">{t.filters.formatInteractive}</option>
              <option value="Guided Practice">{t.filters.formatPreview}</option>
            </select>
          </label>

          {hasActiveFilter && (
            <button type="button" className="btn btn--secondary btn--sm" onClick={resetAll}>
              {t.filters.reset}
            </button>
          )}
        </div>
      </Section>

      <Section compact ariaLabel={t.lessonsHeading}>
        <div className="section-head">
          <div className="section-head__lead">
            <h2>{t.lessonsHeading}</h2>
            <p>
              {lang === "bn"
                ? `${filteredLessons.length}টি পাঠ পাওয়া গেছে`
                : `Showing ${filteredLessons.length} of ${LESSONS.length} lessons`}
            </p>
          </div>
        </div>

        {filteredLessons.length > 0 ? (
          <div className="grid-3">
            {filteredLessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 style={{ marginBottom: 8 }}>{t.emptyTitle}</h3>
            <p style={{ marginBottom: 16 }}>{t.emptyHint}</p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
              {["Public speaking", "First aid", "Mental health", "Career", "Digital rights"].map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="chip-btn"
                  onClick={() => {
                    setDomainFilter("");
                    setDifficultyFilter("");
                    setLangFilter("");
                    setDurationFilter("");
                    setFormatFilter("");
                    setQuery(suggestion);
                    updateUrlParams(suggestion, "");
                  }}
                >
                  {suggestion}
                </button>
              ))}
              <button type="button" className="btn btn--primary btn--sm" onClick={resetAll}>
                {t.filters.reset}
              </button>
            </div>
          </div>
        )}
      </Section>

      <Section variant="surface" compact ariaLabel={t.pathsHeading}>
        <div className="section-head">
          <h2>{t.pathsHeading}</h2>
        </div>
        <div className="grid-2">
          {LEARNING_PATHS.map((path, idx) => (
            <LearningPathCard key={path.id} path={path} lang={lang} index={idx} />
          ))}
        </div>
      </Section>

      <Section compact ariaLabel={t.domainsHeading}>
        <div className="section-head">
          <h2>{t.domainsHeading}</h2>
        </div>
        <DomainGrid
          lang={lang}
          activeDomain={domainFilter}
          onSelectDomain={(id) => {
            setDomainFilter(id);
            updateUrlParams(query, id);
            window.scrollTo({ top: 0, behavior: state.prefs.reducedMotion ? "auto" : "smooth" });
          }}
        />
      </Section>
    </>
  );
};
