import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { UI_COPY } from "../data/i18n";
import { DOMAINS } from "../data/domains";
import { LESSONS } from "../data/lessons";
import { LEARNING_PATHS } from "../data/learningPaths";
import { Section } from "../components/layout/Section";
import { SearchBar } from "../components/common/SearchBar";
import { CornerSculptureHalo } from "../components/common/SculpturalAccents";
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
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState({
    domain: "",
    difficulty: "",
    language: "",
    duration: "",
    format: "",
  });

  const filterTriggerRef = useRef<HTMLButtonElement>(null);
  const sheetPanelRef = useRef<HTMLDivElement>(null);
  const sheetCloseRef = useRef<HTMLButtonElement>(null);
  const prevSheetOpenRef = useRef(false);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setDomainFilter(searchParams.get("domain") || "");
  }, [searchParams]);

  useEffect(() => {
    if (!filterSheetOpen) return;
    if (window.innerWidth > 960) {
      setFilterSheetOpen(false);
      return;
    }
    const onResize = () => {
      if (window.innerWidth > 960) setFilterSheetOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [filterSheetOpen]);

  useEffect(() => {
    const rootEl = document.getElementById("root");
    const prevOverflow = document.body.style.overflow;

    if (!filterSheetOpen) {
      if (prevSheetOpenRef.current) {
        filterTriggerRef.current?.focus();
      }
      prevSheetOpenRef.current = false;
      return;
    }

    prevSheetOpenRef.current = true;
    document.body.style.overflow = "hidden";
    if (rootEl) {
      rootEl.setAttribute("inert", "");
      rootEl.setAttribute("aria-hidden", "true");
    }

    const focusTimer = window.setTimeout(() => {
      sheetCloseRef.current?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFilterSheetOpen(false);
        return;
      }
      if (e.key === "Tab" && sheetPanelRef.current) {
        const focusables = sheetPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (rootEl) {
        rootEl.removeAttribute("inert");
        rootEl.removeAttribute("aria-hidden");
      }
    };
  }, [filterSheetOpen]);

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
    setDraftFilters({
      domain: "",
      difficulty: "",
      language: "",
      duration: "",
      format: "",
    });
    setSearchParams({}, { replace: true });
  };

  const openFilterSheet = () => {
    setDraftFilters({
      domain: domainFilter,
      difficulty: difficultyFilter,
      language: langFilter,
      duration: durationFilter,
      format: formatFilter,
    });
    setFilterSheetOpen(true);
  };

  const applyFilterSheet = () => {
    setDomainFilter(draftFilters.domain);
    setDifficultyFilter(draftFilters.difficulty);
    setLangFilter(draftFilters.language);
    setDurationFilter(draftFilters.duration);
    setFormatFilter(draftFilters.format);
    updateUrlParams(query, draftFilters.domain);
    setFilterSheetOpen(false);
  };

  const resetSheetFilters = () => {
    const empty = {
      domain: "",
      difficulty: "",
      language: "",
      duration: "",
      format: "",
    };
    setDraftFilters(empty);
    setDomainFilter("");
    setDifficultyFilter("");
    setLangFilter("");
    setDurationFilter("");
    setFormatFilter("");
    updateUrlParams(query, "");
  };

  const activeFilterCount = [
    domainFilter,
    difficultyFilter,
    langFilter,
    durationFilter,
    formatFilter,
  ].filter(Boolean).length;

  const renderFilterSelects = (
    values: { domain: string; difficulty: string; language: string; duration: string; format: string },
    handlers: {
      onDomainChange: (v: string) => void;
      onDifficultyChange: (v: string) => void;
      onLanguageChange: (v: string) => void;
      onDurationChange: (v: string) => void;
      onFormatChange: (v: string) => void;
    }
  ) => (
    <>
      <label>
        <span className="field-label">{t.filters.domain}</span>
        <select
          className="select"
          value={values.domain}
          onChange={(e) => handlers.onDomainChange(e.target.value)}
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
        <span className="field-label">{t.filters.difficulty}</span>
        <select
          className="select"
          value={values.difficulty}
          onChange={(e) => handlers.onDifficultyChange(e.target.value)}
        >
          <option value="">{t.filters.allDifficulties}</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
        </select>
      </label>

      <label>
        <span className="field-label">{t.filters.language}</span>
        <select
          className="select"
          value={values.language}
          onChange={(e) => handlers.onLanguageChange(e.target.value)}
        >
          <option value="">{t.filters.allLanguages}</option>
          <option value="EN/BN">Bangla + English (EN/BN)</option>
          <option value="EN">English (EN)</option>
        </select>
      </label>

      <label>
        <span className="field-label">{t.filters.duration}</span>
        <select
          className="select"
          value={values.duration}
          onChange={(e) => handlers.onDurationChange(e.target.value)}
        >
          <option value="">{t.filters.allDurations}</option>
          <option value="short">{t.filters.durShort}</option>
          <option value="medium">{t.filters.durMedium}</option>
        </select>
      </label>

      <label>
        <span className="field-label">{t.filters.format}</span>
        <select
          className="select"
          value={values.format}
          onChange={(e) => handlers.onFormatChange(e.target.value)}
        >
          <option value="">{t.filters.allFormats}</option>
          <option value="Interactive Lesson">{t.filters.formatInteractive}</option>
          <option value="Guided Practice">{t.filters.formatPreview}</option>
        </select>
      </label>
    </>
  );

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
      <Section variant="white" compact className="workspace-hero-shell" ariaLabel={t.title}>
        <CornerSculptureHalo variant="cream" />
        <div className="workspace-hero-shell__content">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{UI_COPY[lang].nav.explore}</span>
          </p>
          <h1>{t.title}</h1>
          <p className="muted workspace-lead" style={{ maxWidth: "56ch", marginBottom: 22 }}>
            {t.subtitle}
          </p>
        </div>

        <div className="explore-search-controls">
          <div className="explore-search-field">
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

          <div className="explore-mobile-filter-bar">
            <button
              ref={filterTriggerRef}
              type="button"
              className={`btn btn--secondary btn--sm explore-filters-btn ${activeFilterCount > 0 ? "is-active" : ""}`}
              onClick={openFilterSheet}
              aria-expanded={filterSheetOpen}
              aria-controls="explore-filter-sheet"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              <span>{t.filters.trigger}</span>
              {activeFilterCount > 0 && (
                <span className="explore-filters-count" aria-label={`${activeFilterCount}`}>
                  {activeFilterCount}
                </span>
              )}
            </button>

            {hasActiveFilter && (
              <button
                type="button"
                className="btn btn--ghost btn--sm explore-mobile-reset-btn"
                onClick={resetAll}
              >
                {t.filters.reset}
              </button>
            )}
          </div>
        </div>

        <div className="filter-bar-grid">
          {renderFilterSelects(
            {
              domain: domainFilter,
              difficulty: difficultyFilter,
              language: langFilter,
              duration: durationFilter,
              format: formatFilter,
            },
            {
              onDomainChange: (v) => {
                setDomainFilter(v);
                updateUrlParams(query, v);
              },
              onDifficultyChange: setDifficultyFilter,
              onLanguageChange: setLangFilter,
              onDurationChange: setDurationFilter,
              onFormatChange: setFormatFilter,
            }
          )}

          {hasActiveFilter && (
            <button type="button" className="btn btn--secondary btn--sm" onClick={resetAll}>
              {t.filters.reset}
            </button>
          )}
        </div>
      </Section>

      {filterSheetOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="explore-sheet-layer">
            <div
              className="explore-sheet-backdrop"
              onClick={() => setFilterSheetOpen(false)}
              aria-hidden="true"
            />
            <div
              id="explore-filter-sheet"
              ref={sheetPanelRef}
              className="explore-sheet-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="explore-filter-sheet-title"
            >
              <div className="explore-sheet-handle" aria-hidden="true" />
              <div className="explore-sheet-head">
                <h2 id="explore-filter-sheet-title" className="explore-sheet-title">
                  {t.filters.sheetTitle}
                </h2>
                <button
                  ref={sheetCloseRef}
                  type="button"
                  className="explore-sheet-close"
                  onClick={() => setFilterSheetOpen(false)}
                  aria-label={t.filters.close}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <div className="explore-sheet-fields">
                {renderFilterSelects(draftFilters, {
                  onDomainChange: (v) => setDraftFilters((prev) => ({ ...prev, domain: v })),
                  onDifficultyChange: (v) => setDraftFilters((prev) => ({ ...prev, difficulty: v })),
                  onLanguageChange: (v) => setDraftFilters((prev) => ({ ...prev, language: v })),
                  onDurationChange: (v) => setDraftFilters((prev) => ({ ...prev, duration: v })),
                  onFormatChange: (v) => setDraftFilters((prev) => ({ ...prev, format: v })),
                })}
              </div>

              <div className="explore-sheet-actions">
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={resetSheetFilters}
                >
                  {t.filters.resetAction}
                </button>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={applyFilterSheet}
                >
                  {t.filters.apply}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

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
