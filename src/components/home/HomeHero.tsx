import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { Lang, UI_COPY } from "../../data/i18n";
import { SearchBar, SearchSuggestionItem } from "../common/SearchBar";
import { StaticSculptureFallback } from "../common/SculpturalAccents";
import { ArrowRightIcon, SparkIcon } from "../icons/DomainIcons";

const SurrealSculptureScene = lazy(() =>
  import("./SurrealSculptureScene").then((m) => ({ default: m.SurrealSculptureScene }))
);

export interface HeroFeaturedPreview {
  title: string;
  eyebrow: string;
  percent: number;
  lessonTo: string;
  askTo: string;
}

interface HomeHeroProps {
  lang: Lang;
  searchSuggestions: SearchSuggestionItem[];
  tourCompleted: boolean;
  featuredPreview?: HeroFeaturedPreview;
  onSearch: (query: string) => void;
  onSelectSuggestion: (item: SearchSuggestionItem) => void;
  onOpenTour: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  lang,
  searchSuggestions,
  tourCompleted,
  featuredPreview,
  onSearch,
  onSelectSuggestion,
  onOpenTour,
}) => {
  const { state } = useApp();
  const isBn = lang === "bn";
  const t = UI_COPY[lang].home;

  const heroRef = useRef<HTMLElement>(null);
  const floatCardRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  const [osReducedMotion, setOsReducedMotion] = useState(false);
  const [isMobileHero, setIsMobileHero] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 960px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setOsReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 960px)");
    setIsMobileHero(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobileHero(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const reducedMotion = state.prefs.reducedMotion || osReducedMotion;

  useEffect(() => {
    if (reducedMotion) {
      pointerRef.current = { x: 0, y: 0 };
      scrollProgressRef.current = 0;
      if (floatCardRef.current) {
        floatCardRef.current.style.transform = "";
      }
      return;
    }

    const onScroll = () => {
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height * 0.85, 1)));
      scrollProgressRef.current = progress;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === "touch" || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };

    if (floatCardRef.current) {
      floatCardRef.current.style.transform = `translate3d(${(-nx * 8).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    if (floatCardRef.current) {
      floatCardRef.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

  const handleScrollExplore = () => {
    const targetId = isMobileHero ? "hero-discovery" : "domains-section";
    const target = document.getElementById(targetId);
    target?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  const preview: HeroFeaturedPreview = featuredPreview || {
    eyebrow: isBn ? "চলমান যাত্রা · Featured Journey" : "Featured Journey · চলমান যাত্রা",
    title: isBn ? "পাবলিক স্পিকিং ও যোগাযোগ" : "Public Speaking & Communication",
    percent: 65,
    lessonTo: "/learn/public-speaking-1",
    askTo: "/ask?tab=speech",
  };

  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - preview.percent / 100);

  const renderTourHint = () =>
    !tourCompleted ? (
      <div className="hero-tour-hint">
        <span>
          {isBn
            ? "প্রথমবার এসেছেন? ১ মিনিটের নির্দেশিকা দেখুন:"
            : "New here? Take a quick 1-minute walkthrough:"}
        </span>
        <button
          type="button"
          className="chip-btn"
          onClick={onOpenTour}
          style={{ borderColor: "var(--lunar-gold)", backgroundColor: "var(--lunar-gold-soft)" }}
        >
          {isBn ? "ট্যুর শুরু করুন" : "Start guided tour"}
        </button>
      </div>
    ) : null;

  const renderSearchAndPrompts = () => (
    <div className="hero-copy-search">
      <div className="hero-search-wrap">
        <SearchBar
          placeholder={t.searchPlaceholder}
          buttonLabel={t.searchBtn}
          onSubmit={onSearch}
          suggestions={searchSuggestions}
          onSelectSuggestion={onSelectSuggestion}
          ariaLabel={t.searchPlaceholder}
        />
      </div>

      <div className="hero-prompts">
        <span className="hero-prompts__label">{t.quickPromptsLabel}</span>
        {t.quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="chip-btn"
            onClick={() => onSearch(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      {!isMobileHero && renderTourHint()}
    </div>
  );

  const renderFeaturedCard = () => (
    <div
      ref={floatCardRef}
      className="hero-floating-card"
      aria-label={isBn ? "নির্বাচিত শেখার যাত্রা" : "Featured learning journey"}
    >
      <div className="hero-floating-card__ring" aria-hidden="true">
        <svg width="54" height="54" viewBox="0 0 54 54">
          <circle
            cx="27"
            cy="27"
            r={ringRadius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="4.5"
          />
          <circle
            cx="27"
            cy="27"
            r={ringRadius}
            fill="none"
            stroke="var(--lunar-gold)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringOffset}
            transform="rotate(-90 27 27)"
          />
        </svg>
        <span className="hero-floating-card__pct">{preview.percent}%</span>
      </div>

      <div className="hero-floating-card__body">
        <span className="hero-floating-card__eyebrow">{preview.eyebrow}</span>
        <Link to={preview.lessonTo} className="hero-floating-card__title">
          {preview.title}
        </Link>
        <div className="hero-floating-card__actions">
          <Link to={preview.askTo} className="hero-floating-card__chip">
            <SparkIcon size={12} />
            <span>{isBn ? "আগামিকে জিজ্ঞেস করুন" : "Ask Agami"}</span>
          </Link>
          <Link to={preview.lessonTo} className="hero-floating-card__go">
            <span>{isBn ? "শুরু করুন" : "Open"}</span>
            <ArrowRightIcon size={12} />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section
        ref={heroRef}
        className="band band--hero hero-hybrid hero-immersive"
        aria-label="Agami hero"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Ambient Ocean of Knowledge Backdrop Atmosphere (depth diffusion + subtle caustics) */}
        <div className="hero-ocean-atmosphere" aria-hidden="true" />
        <div className="hero-ocean-caustics" aria-hidden="true" />

        <div className="container hero-foreground-container">
          <div className="hero-editorial">
            <div className="hero-copy-col">
              <div className="hero-copy-intro">
                <div className="hero-eyebrow-pill">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>{isBn ? "আগামীর জন্য প্রস্তুত?" : "Ready for tomorrow?"}</span>
                  <span className="hero-eyebrow-star" aria-hidden="true">
                    ✦
                  </span>
                </div>

                <h1 className="hero-headline">{isBn ? "জীবনের জন্য দক্ষতা।" : "Skills for Life."}</h1>

                <p className="hero-sub">
                  {isBn
                    ? "জীবন যে দক্ষতাগুলো চায়, সেগুলো শিখুন। নতুন কিছু আবিষ্কার করুন, প্রশ্ন করুন, অনুশীলন করুন এবং নিজের সক্ষমতা বাড়ান।"
                    : t.heroSub}
                </p>

                <div className="hero-actions">
                  <Link to="/explore" className="btn btn--primary btn--lg hero-cta-primary">
                    <span>{isBn ? "শেখা শুরু করুন" : "Start learning"}</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                  <Link to="/ask" className="btn btn--secondary btn--lg hero-cta-secondary">
                    <span>{isBn ? "আগামিকে জিজ্ঞেস করুন" : "Ask Agami"}</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </div>

              {renderSearchAndPrompts()}
            </div>

            <div className="hero-canvas-backdrop">
              <Suspense
                fallback={
                  <div className="hero-sculpture-stage" aria-hidden="true">
                    <StaticSculptureFallback theme={state.prefs.theme} />
                  </div>
                }
              >
                <SurrealSculptureScene
                  theme={state.prefs.theme}
                  reducedMotion={reducedMotion}
                  pointerRef={pointerRef}
                  scrollProgressRef={scrollProgressRef}
                />
              </Suspense>
            </div>

            {/* Soft readable scrim behind left-side typography on desktop and upper copy on mobile */}
            <div className="hero-readability-scrim" aria-hidden="true" />

            {!isMobileHero && (
              <div className="hero-stage-col">{renderFeaturedCard()}</div>
            )}
          </div>
        </div>

        {/* Scroll cue for immediate discovery below initial viewport */}
        <button
          type="button"
          className="hero-scroll-cue"
          onClick={handleScrollExplore}
          aria-label={
            isBn
              ? isMobileHero
                ? "সার্চ ও শেখার পথে যেতে নিচে দেখুন"
                : "নিচে স্ক্রল করে শিক্ষার ক্ষেত্র দেখুন"
              : isMobileHero
              ? "Scroll down to search and featured journey"
              : "Scroll down to explore learning domains"
          }
        >
          <span>{isBn ? "নিচে দেখুন" : "Explore below"}</span>
          <span className="hero-scroll-cue__arrow" aria-hidden="true">
            ↓
          </span>
        </button>

        {/* Subtle right-edge editorial scroll rail */}
        <div className="hero-scroll-rail" aria-hidden="true">
          <span className="hero-scroll-rail__line" />
          <span className="hero-scroll-rail__label">SCROLL · 01/06</span>
          <span className="hero-scroll-rail__line" />
        </div>
      </section>

      {isMobileHero && (
        <section
          id="hero-discovery"
          className="band band--subtle band--compact hero-mobile-discovery"
          aria-label={isBn ? "নির্দেশিকা ও চলমান যাত্রা" : "Guided tour and featured journey"}
        >
          <div className="container hero-mobile-discovery__stack">
            {renderTourHint()}
            {renderFeaturedCard()}
          </div>
        </section>
      )}
    </>
  );
};
