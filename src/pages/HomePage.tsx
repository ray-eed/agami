import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { UI_COPY } from "../data/i18n";
import { LEARNING_PATHS } from "../data/learningPaths";
import { Section } from "../components/layout/Section";
import { SearchBar } from "../components/common/SearchBar";
import { DomainGrid } from "../components/explore/DomainGrid";
import { LearningPathCard } from "../components/explore/LearningPathCard";
import { HeroEditorialIllustration } from "../components/icons/Illustrations";
import { ArrowRightIcon, SparkIcon } from "../components/icons/DomainIcons";

export const HomePage: React.FC = () => {
  const { state, setTourOpen } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].home;
  const navigate = useNavigate();

  const handleSearch = (q: string) => {
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : "/explore");
  };

  return (
    <>
      {/* Optional non-blocking welcome banner for first-time tour */}
      {!state.tourCompleted && (
        <div
          style={{
            backgroundColor: "var(--lunar-gold-soft)",
            borderBottom: "1px solid var(--border)",
            padding: "10px var(--gutter)",
          }}
        >
          <div
            className="container"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              paddingInline: 0,
            }}
          >
            <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>
              {isBn
                ? "আগামীতে নতুন? সংক্ষিপ্ত নির্দেশনামূলক ট্যুর দেখে নিতে পারেন।"
                : "New to Agami? Take a quick guided tour of the workspace."}
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => setTourOpen(true)}>
                {isBn ? "ট্যুর শুরু করুন" : "Start guided tour"}
              </button>
              <Link to="/guide" className="btn btn--ghost btn--sm">
                {isBn ? "ব্যবহার নির্দেশিকা" : "User Guide"}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Hero with Search, Dual CTAs, and Celestial Visual */}
      <Section variant="stardust" ariaLabel="Agami hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="hero-headline">{t.heroHeadline}</h1>
            <p className="hero-sub">{t.heroSub}</p>

            <div className="hero-search-wrap">
              <SearchBar
                placeholder={t.searchPlaceholder}
                buttonLabel={t.searchBtn}
                onSubmit={handleSearch}
                ariaLabel={t.searchPlaceholder}
              />
            </div>

            <div className="hero-actions">
              <Link to="/explore" className="btn btn--primary">
                <span>{t.exploreCta}</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/ask" className="btn btn--secondary">
                <SparkIcon size={16} />
                <span>{t.askCta}</span>
              </Link>
              <Link to="/ask?tab=ssc-hsc" className="btn btn--gold">
                <span>{isBn ? "SSC/HSC পরবর্তী খাত" : "SSC/HSC Career Fields"}</span>
              </Link>
            </div>

            <div className="hero-prompts">
              <span className="hero-prompts__label">{t.quickPromptsLabel}</span>
              {t.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="chip-btn"
                  onClick={() => handleSearch(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-visual-card">
            <HeroEditorialIllustration lang={lang} />
          </div>
        </div>
      </Section>

      {/* Five visually distinct learning domains */}
      <Section ariaLabel={t.domainsTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">{t.domainsEyebrow}</p>
            <h2>{t.domainsTitle}</h2>
            <p>{t.domainsLead}</p>
          </div>
          <Link to="/explore" className="btn btn--ghost">
            <span>{t.viewAllDomains}</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        <DomainGrid lang={lang} />
      </Section>

      {/* Three prominent flagship learning journeys */}
      <Section variant="surface" ariaLabel={t.flagshipTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">{t.flagshipEyebrow}</p>
            <h2>{t.flagshipTitle}</h2>
            <p>{t.flagshipLead}</p>
          </div>
        </div>

        <div className="grid-2">
          {LEARNING_PATHS.map((path, idx) => (
            <LearningPathCard key={path.id} path={path} lang={lang} index={idx} />
          ))}
        </div>
      </Section>

      {/* Discover -> Learn -> Question -> Practise -> Grow */}
      <Section ariaLabel={t.cycleTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">{t.cycleEyebrow}</p>
            <h2>{t.cycleTitle}</h2>
            <p>{t.cycleLead}</p>
          </div>
        </div>

        <div className="cycle-grid">
          {t.cycleSteps.map((step, i) => (
            <div key={step.title} className="cycle-step">
              <div className="cycle-step__head">
                <span className="cycle-step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="muted" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
                  0{i + 1}
                </span>
              </div>
              <h3 style={{ margin: 0 }}>{step.title}</h3>
              <p className="muted" style={{ fontSize: "0.9rem", margin: 0 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Inclusive learning section */}
      <Section variant="gold-soft" ariaLabel={t.inclusiveTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">{t.inclusiveEyebrow}</p>
            <h2>{t.inclusiveTitle}</h2>
          </div>
          <Link to="/profile" className="btn btn--secondary btn--sm">
            {isBn ? "পড়া ও অ্যাক্সেসিবিলিটি সেটিংস" : "Reading & Accessibility settings"}
          </Link>
        </div>

        <div className="grid-3">
          {t.inclusivePoints.map((pt) => (
            <div key={pt.title} className="card">
              <h3 style={{ marginBottom: 8 }}>{pt.title}</h3>
              <p className="muted" style={{ fontSize: "0.94rem", margin: 0 }}>
                {pt.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Impact & SDG alignment */}
      <Section variant="surface" ariaLabel={t.sdgTitle}>
        <div className="section-head">
          <div className="section-head__lead">
            <p className="eyebrow">{t.sdgEyebrow}</p>
            <h2>{t.sdgTitle}</h2>
            <p>{t.sdgLead}</p>
          </div>
        </div>

        <div className="grid-4">
          {t.sdgItems.map((item, idx) => {
            const badgeClass =
              idx === 0
                ? "badge--stardust"
                : idx === 1
                ? "badge--gold"
                : idx === 2
                ? "badge--lilac"
                : "badge--heavenly";
            return (
              <div key={item.code} className="card">
                <span className={`badge ${badgeClass}`} style={{ marginBottom: 12 }}>
                  {item.code}
                </span>
                <h3 style={{ marginBottom: 6 }}>{item.title}</h3>
                <p className="muted" style={{ fontSize: "0.9rem", margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
};
