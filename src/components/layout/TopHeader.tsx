import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { AgamiLogo } from "../icons/AgamiLogo";
import { AccessibilityIcon, NavIcon } from "../icons/DomainIcons";
import { ProfileMenu } from "../account/ProfileMenu";
import { ReadingAccessibilityPanel } from "../accessibility/ReadingAccessibilityPanel";

export const TopHeader: React.FC = () => {
  const { state, setPref } = useApp();
  const { lang, theme } = state.prefs;
  const isBn = lang === "bn";
  const location = useLocation();

  const [a11yOpen, setA11yOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const a11yAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const syncScrollState = () => {
      rafId = 0;
      const scrolled = window.scrollY > 20;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncScrollState);
    };

    syncScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!a11yOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (a11yAnchorRef.current && !a11yAnchorRef.current.contains(e.target as Node)) {
        setA11yOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setA11yOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [a11yOpen]);

  const navLinks = [
    { to: "/", label: isBn ? "হোম" : "Home", end: true },
    { to: "/explore", label: isBn ? "শেখা অন্বেষণ" : "Explore Learning" },
    { to: "/ask", label: isBn ? "আগামিকে জিজ্ঞাসা" : "Ask Agami" },
    { to: "/my-learning", label: isBn ? "আমার শেখা" : "My Learning" },
    { to: "/guide", label: isBn ? "নির্দেশিকা" : "User Guide" },
  ];

  const headerClassName = isScrolled
    ? "site-header site-header--unified is-scrolled"
    : "site-header site-header--unified";

  return (
    <header className={headerClassName}>
      <a href="#main-content" className="skip-link">
        {isBn ? "মূল বিষয়বস্তুতে যান" : "Skip to main content"}
      </a>

      <div className="header-inner">
        <div className="header-left">
          <NavLink to="/" className="brand-link" aria-label="Agami — Skills for Life">
            <AgamiLogo size={34} />
            <span className="brand-text">
              <span className="brand-name">
                {isBn ? "আগামী" : "Agami"}{" "}
                <span className="brand-native-sub">{isBn ? "Agami" : "আগামী"}</span>
              </span>
            </span>
          </NavLink>
        </div>

        <nav className="editorial-nav" aria-label={isBn ? "প্রধান নেভিগেশন" : "Primary navigation"}>
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `editorial-nav-link ${isActive ? "is-active" : ""}`}
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          {/* Language switcher */}
          <button
            type="button"
            className="header-pill-btn"
            onClick={() => setPref("lang", lang === "bn" ? "en" : "bn")}
            aria-label={isBn ? "Switch language to English" : "ভাষা বাংলায় পরিবর্তন করুন"}
          >
            {isBn ? "বাংলা / EN" : "EN / বাংলা"}
          </button>

          {/* Reading & Accessibility quick panel */}
          <div className="popover-anchor" ref={a11yAnchorRef}>
            <button
              type="button"
              className="header-pill-btn"
              onClick={() => setA11yOpen((v) => !v)}
              aria-expanded={a11yOpen}
              aria-label={isBn ? "পড়া ও অ্যাক্সেসিবিলিটি নিয়ন্ত্রণ" : "Reading and Accessibility controls"}
              title={isBn ? "পড়া ও অ্যাক্সেসিবিলিটি" : "Reading & Accessibility"}
            >
              <AccessibilityIcon size={16} />
              <span className="header-a11y-label">
                {isBn ? "পড়া ও সুবিধা" : "Reading"}
              </span>
            </button>
            {a11yOpen && (
              <div className="popover-menu" style={{ minWidth: 300 }}>
                <ReadingAccessibilityPanel compact onClose={() => setA11yOpen(false)} />
              </div>
            )}
          </div>

          {/* Help / User Guide (hidden on mobile where MobileNav has Guide) */}
          <Link
            to="/guide"
            className="header-pill-btn header-guide-btn"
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
            aria-label={
              theme === "light"
                ? isBn
                  ? "থিম: লাইট। ডার্ক মোডে যান"
                  : "Appearance: Light. Switch to Dark mode"
                : isBn
                ? "থিম: ডার্ক। লাইট মোডে যান"
                : "Appearance: Dark. Switch to Light mode"
            }
            title={theme === "light" ? (isBn ? "ডার্ক মোড" : "Dark mode") : isBn ? "লাইট মোড" : "Light mode"}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {theme === "light" ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              )}
            </svg>
            <span className="header-theme-label">
              {theme === "light" ? (isBn ? "লাইট" : "Light") : isBn ? "ডার্ক" : "Dark"}
            </span>
          </button>

          {/* Top-right Profile Avatar */}
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
};
