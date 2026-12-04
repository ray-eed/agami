import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { AgamiLogo } from "../icons/AgamiLogo";
import { AccessibilityIcon, NavIcon } from "../icons/DomainIcons";
import { ProfileMenu } from "../account/ProfileMenu";
import { ReadingAccessibilityPanel } from "../accessibility/ReadingAccessibilityPanel";

export const TopHeader: React.FC = () => {
  const { state, setPref } = useApp();
  const { lang, theme } = state.prefs;
  const isBn = lang === "bn";
  const [a11yOpen, setA11yOpen] = useState(false);

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        {isBn ? "মূল বিষয়বস্তুতে যান" : "Skip to main content"}
      </a>

      <div className="header-inner">
        <div className="header-left">
          <NavLink to="/" className="brand-link mobile-brand" aria-label="Agami — Skills for Life">
            <AgamiLogo size={32} />
            <span className="brand-text">
              <span className="brand-name">{isBn ? "আগামী" : "Agami"}</span>
            </span>
          </NavLink>

          <span className="header-page-label">
            {isBn ? "আগামী · জীবনের জন্য দক্ষতা" : "Agami · Skills for Life"}
          </span>
        </div>

        <div className="header-actions">
          {/* Language switcher */}
          <button
            type="button"
            className="header-pill-btn"
            onClick={() => setPref("lang", lang === "bn" ? "en" : "bn")}
            aria-label={isBn ? "Switch language to English" : "ভাষা বাংলায় পরিবর্তন করুন"}
          >
            {isBn ? "English" : "বাংলা"}
          </button>

          {/* Reading & Accessibility quick panel */}
          <div className="popover-anchor">
            <button
              type="button"
              className="header-pill-btn"
              onClick={() => setA11yOpen((v) => !v)}
              aria-expanded={a11yOpen}
              aria-label={isBn ? "পড়া ও অ্যাক্সেসিবিলিটি নিয়ন্ত্রণ" : "Reading and Accessibility controls"}
            >
              <AccessibilityIcon size={16} />
              <span className="desktop-only-label" style={{ display: "inline" }}>
                {isBn ? "পড়া ও সুবিধা" : "Reading"}
              </span>
            </button>
            {a11yOpen && (
              <div className="popover-menu" style={{ minWidth: 320 }}>
                <ReadingAccessibilityPanel compact onClose={() => setA11yOpen(false)} />
              </div>
            )}
          </div>

          {/* Help / User Guide */}
          <Link
            to="/guide"
            className="header-pill-btn"
            aria-label={isBn ? "ব্যবহার নির্দেশিকা" : "User Guide"}
            title={isBn ? "ব্যবহার নির্দেশিকা" : "User Guide"}
          >
            <NavIcon route="guide" size={16} />
          </Link>

          {/* Theme toggle */}
          <button
            type="button"
            className="header-pill-btn"
            onClick={() => setPref("theme", theme === "light" ? "dark" : "light")}
            aria-label={`Appearance: ${theme}`}
            title={theme === "light" ? (isBn ? "ডার্ক মোড" : "Dark mode") : isBn ? "লাইট মোড" : "Light mode"}
          >
            {theme === "light" ? (isBn ? "লাইট" : "Light") : isBn ? "ডার্ক" : "Dark"}
          </button>

          {/* Top-right Profile Avatar */}
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
};
