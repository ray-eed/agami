import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { UI_COPY } from "../../data/i18n";
import { AgamiLogo } from "../icons/AgamiLogo";

export const Header: React.FC = () => {
  const { state, setPref } = useApp();
  const { lang, theme } = state.prefs;
  const t = UI_COPY[lang];

  const navItems = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/explore", label: t.nav.explore },
    { to: "/ask", label: t.nav.ask },
    { to: "/my-learning", label: t.nav.mylearning },
    { to: "/profile", label: t.nav.profile },
  ];

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        {t.header.skipToMain}
      </a>
      <div className="container header-inner">
        <NavLink to="/" className="brand-link" aria-label={`${t.brandName} — ${t.tagline}`}>
          <AgamiLogo size={36} />
          <span className="brand-text">
            <span className="brand-name">
              {t.brandName} <span style={{ fontWeight: 400, opacity: 0.72, fontSize: "0.86em" }}>{t.brandNative}</span>
            </span>
            <span className="brand-tagline">{t.tagline}</span>
          </span>
        </NavLink>

        <nav className="main-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-pill-btn"
            onClick={() => setPref("lang", lang === "en" ? "bn" : "en")}
            aria-label={lang === "en" ? "Switch language to Bangla" : "Switch language to English"}
          >
            {t.header.switchLangLabel}
          </button>
          <button
            type="button"
            className="header-pill-btn"
            onClick={() => setPref("theme", theme === "light" ? "dark" : "light")}
            aria-label={`Appearance: ${theme}. Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {theme === "light" ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              )}
            </svg>
            <span>{theme === "light" ? t.header.themeLight : t.header.themeDark}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
