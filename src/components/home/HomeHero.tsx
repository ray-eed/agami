import React from "react";
import { Link } from "react-router-dom";
import { Lang, UI_COPY } from "../../data/i18n";
import { Section } from "../layout/Section";
import { SearchBar, SearchSuggestionItem } from "../common/SearchBar";
import { HeroEditorialIllustration } from "../icons/Illustrations";
import { ArrowRightIcon, SparkIcon } from "../icons/DomainIcons";

interface HomeHeroProps {
  lang: Lang;
  searchSuggestions: SearchSuggestionItem[];
  tourCompleted: boolean;
  onSearch: (query: string) => void;
  onSelectSuggestion: (item: SearchSuggestionItem) => void;
  onOpenTour: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  lang,
  searchSuggestions,
  tourCompleted,
  onSearch,
  onSelectSuggestion,
  onOpenTour,
}) => {
  const isBn = lang === "bn";
  const t = UI_COPY[lang].home;

  return (
    <Section variant="hero" ariaLabel="Agami hero">
      <div className="hero-editorial">
        <div>
          <div className="hero-identity-row">
            <span className="badge badge--midnight">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{isBn ? "আগামী (Agami)" : "Agami (আগামী)"}</span>
            </span>
            <span className="badge badge--gold">
              {isBn ? "জীবনের জন্য দক্ষতা" : "Skills for Life"}
            </span>
          </div>

          <h1 className="hero-headline">{t.heroHeadline}</h1>
          <p className="hero-sub">{t.heroSub}</p>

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

          <div className="hero-actions">
            <Link to="/explore" className="btn btn--primary btn--lg">
              <span>{t.exploreCta}</span>
              <ArrowRightIcon size={16} />
            </Link>
            <Link to="/ask" className="btn btn--lilac btn--lg">
              <SparkIcon size={16} />
              <span>{t.askCta}</span>
            </Link>
            <Link to="/ask?tab=ssc-hsc" className="text-link">
              <span>{isBn ? "SSC/HSC খাত" : "SSC/HSC Paths"}</span>
              <ArrowRightIcon size={14} />
            </Link>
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

          {!tourCompleted && (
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
          )}
        </div>

        <div className="hero-art">
          <div className="hero-art-panel">
            <HeroEditorialIllustration lang={lang} />
            <div className="hero-art-caption">
              <span>{isBn ? "৬টি ক্ষেত্র · ৮টি পাঠ · ৪টি যাত্রা" : "6 Domains · 8 Lessons · 4 Journeys"}</span>
              <span>{isBn ? "সাইন-আপ ছাড়াই উন্মুক্ত" : "Open without sign-up"}</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
