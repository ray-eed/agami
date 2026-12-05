import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { AgamiLogo } from "../icons/AgamiLogo";
import { AccessibilityIcon, ArrowRightIcon, NavIcon, NavRouteKey } from "../icons/DomainIcons";
import { ProfileMenu } from "../account/ProfileMenu";
import { AvatarBadge } from "../account/AvatarPicker";
import { ReadingAccessibilityPanel } from "../accessibility/ReadingAccessibilityPanel";

const ThemeIcon: React.FC<{ theme: "light" | "dark" }> = ({ theme }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    {theme === "light" ? (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ) : (
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    )}
  </svg>
);

export const TopHeader: React.FC = () => {
  const { state, setPref, signInDemo, signOutToGuest } = useApp();
  const { lang, theme } = state.prefs;
  const isBn = lang === "bn";
  const isDemo = state.userMode === "demo";
  const location = useLocation();

  const [a11yOpen, setA11yOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileReadingOpen, setMobileReadingOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const a11yAnchorRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const prevMenuOpenRef = useRef(false);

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

  // Close desktop popover cleanly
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

  // Automatically close mobile drawer on route change or desktop resize
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileReadingOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    if (window.innerWidth > 960) {
      setMobileMenuOpen(false);
      return;
    }
    const onResize = () => {
      if (window.innerWidth > 960) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileMenuOpen]);

  // Lock background scrolling & interactions while mobile drawer is open, plus Escape / focus trap
  useEffect(() => {
    const rootEl = document.getElementById("root");
    const prevOverflow = document.body.style.overflow;

    if (!mobileMenuOpen) {
      if (prevMenuOpenRef.current) {
        menuBtnRef.current?.focus();
      }
      prevMenuOpenRef.current = false;
      return;
    }

    prevMenuOpenRef.current = true;
    document.body.style.overflow = "hidden";
    if (rootEl) {
      rootEl.setAttribute("inert", "");
      rootEl.setAttribute("aria-hidden", "true");
    }

    const focusTimer = window.setTimeout(() => {
      drawerCloseRef.current?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }
      if (e.key === "Tab" && drawerPanelRef.current) {
        const focusables = drawerPanelRef.current.querySelectorAll<HTMLElement>(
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
  }, [mobileMenuOpen]);

  const navLinks: { to: string; label: string; icon: NavRouteKey; end?: boolean }[] = [
    { to: "/", label: isBn ? "হোম" : "Home", icon: "home", end: true },
    { to: "/explore", label: isBn ? "শেখা অন্বেষণ" : "Explore Learning", icon: "explore" },
    { to: "/ask", label: isBn ? "আগামিকে জিজ্ঞাসা" : "Ask Agami", icon: "ask" },
    { to: "/my-learning", label: isBn ? "আমার শেখা" : "My Learning", icon: "mylearning" },
    { to: "/guide", label: isBn ? "নির্দেশিকা" : "User Guide", icon: "guide" },
  ];

  const headerClassName = isScrolled
    ? "site-header site-header--unified is-scrolled"
    : "site-header site-header--unified";

  const themeAriaLabel =
    theme === "light"
      ? isBn
        ? "থিম: লাইট। ডার্ক মোডে যান"
        : "Appearance: Light. Switch to Dark mode"
      : isBn
      ? "থিম: ডার্ক। লাইট মোডে যান"
      : "Appearance: Dark. Switch to Light mode";

  const drawerContent = mobileMenuOpen && typeof document !== "undefined"
    ? createPortal(
        <div
          className="mobile-drawer-layer"
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={isBn ? "ন্যাভিগেশন মেনু" : "Navigation menu"}
        >
          <div
            className="mobile-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="mobile-drawer-panel" ref={drawerPanelRef}>
            <div className="mobile-drawer-head">
              <Link
                to="/"
                className="brand-link"
                aria-label={isBn ? "আগামী — জীবনের জন্য দক্ষতা" : "Agami — Skills for Life"}
                onClick={() => setMobileMenuOpen(false)}
              >
                <AgamiLogo variant="horizontal" className="agami-logo--drawer" />
              </Link>
              <button
                ref={drawerCloseRef}
                type="button"
                className="header-menu-btn mobile-drawer-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={isBn ? "মেনু বন্ধ করুন" : "Close navigation menu"}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="mobile-drawer-nav" aria-label={isBn ? "মোবাইল ন্যাভিগেশন" : "Mobile navigation"}>
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => `mobile-drawer-link ${isActive ? "is-active" : ""}`}
                >
                  <span className="mobile-drawer-link__main">
                    <NavIcon route={item.icon} size={18} />
                    <span>{item.label}</span>
                  </span>
                  <ArrowRightIcon size={15} />
                </NavLink>
              ))}
            </nav>

            <div className="mobile-drawer-section">
              <div className="mobile-drawer-section__label">
                {isBn ? "দ্রুত নিয়ন্ত্রণ" : "Quick controls"}
              </div>
              <div className="mobile-drawer-controls">
                <button
                  type="button"
                  className="mobile-drawer-control-btn"
                  onClick={() => setPref("lang", lang === "bn" ? "en" : "bn")}
                  aria-label={isBn ? "Switch language to English" : "ভাষা বাংলায় পরিবর্তন করুন"}
                >
                  <span>{isBn ? "বাংলা / EN" : "EN / বাংলা"}</span>
                </button>

                <button
                  type="button"
                  className="mobile-drawer-control-btn"
                  onClick={() => setPref("theme", theme === "light" ? "dark" : "light")}
                  aria-label={themeAriaLabel}
                >
                  <ThemeIcon theme={theme} />
                  <span>{theme === "light" ? (isBn ? "লাইট" : "Light") : isBn ? "ডার্ক" : "Dark"}</span>
                </button>

                <Link
                  to="/guide"
                  className="mobile-drawer-control-btn"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <NavIcon route="guide" size={16} />
                  <span>{isBn ? "সহায়তা" : "Help"}</span>
                </Link>
              </div>
            </div>

            <div className="mobile-drawer-section">
              <button
                type="button"
                className="mobile-drawer-disclosure"
                aria-expanded={mobileReadingOpen}
                onClick={() => setMobileReadingOpen((v) => !v)}
              >
                <span className="mobile-drawer-link__main">
                  <AccessibilityIcon size={17} />
                  <span>{isBn ? "পড়া ও অ্যাক্সেসিবিলিটি" : "Reading preferences"}</span>
                </span>
                <span aria-hidden="true">{mobileReadingOpen ? "−" : "+"}</span>
              </button>
              {mobileReadingOpen && (
                <div className="mobile-drawer-reading-body">
                  <ReadingAccessibilityPanel compact />
                </div>
              )}
            </div>

            <div className="mobile-drawer-section mobile-drawer-profile">
              <div className="mobile-drawer-profile__head">
                <AvatarBadge avatarId={isDemo ? state.profile.avatarId : "star"} size={36} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.94rem" }}>
                    {isDemo ? state.profile.displayName : isBn ? "অতিথি শিক্ষার্থী" : "Guest Learner"}
                  </div>
                  <div className="muted" style={{ fontSize: "0.78rem" }}>
                    {isDemo
                      ? isBn
                        ? `ডেমো প্রোফাইল · ${state.profile.educationStage}`
                        : `Demo profile · ${state.profile.educationStage}`
                      : isBn
                      ? "লোকাল স্টোরেজে সংরক্ষিত"
                      : "Saved locally in browser"}
                  </div>
                </div>
              </div>
              <div className="mobile-drawer-profile__actions">
                <Link
                  to="/profile"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {isBn ? "প্রোফাইল ও সেটিংস" : "Profile & Settings"}
                </Link>
                {isDemo ? (
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => signOutToGuest()}
                  >
                    {isBn ? "অতিথি মোড" : "Switch to Guest"}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => signInDemo()}
                  >
                    {isBn ? "ডেমো সাইন-ইন" : "Try Demo Profile"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <header className={headerClassName}>
        <a href="#main-content" className="skip-link">
          {isBn ? "মূল বিষয়বস্তুতে যান" : "Skip to main content"}
        </a>

        <div className="header-inner">
          <div className="header-left">
            <NavLink
              to="/"
              className="brand-link"
              aria-label={isBn ? "আগামী — জীবনের জন্য দক্ষতা" : "Agami — Skills for Life"}
            >
              <AgamiLogo variant="horizontal" />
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
            <button
              type="button"
              className="header-pill-btn"
              onClick={() => setPref("lang", lang === "bn" ? "en" : "bn")}
              aria-label={isBn ? "Switch language to English" : "ভাষা বাংলায় পরিবর্তন করুন"}
            >
              {isBn ? "বাংলা / EN" : "EN / বাংলা"}
            </button>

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

            <Link
              to="/guide"
              className="header-pill-btn header-guide-btn"
              aria-label={isBn ? "ব্যবহার নির্দেশিকা" : "User Guide"}
              title={isBn ? "ব্যবহার নির্দেশিকা" : "User Guide"}
            >
              <NavIcon route="guide" size={16} />
            </Link>

            <button
              type="button"
              className="header-pill-btn"
              onClick={() => setPref("theme", theme === "light" ? "dark" : "light")}
              aria-label={themeAriaLabel}
              title={theme === "light" ? (isBn ? "ডার্ক মোড" : "Dark mode") : isBn ? "লাইট মোড" : "Light mode"}
            >
              <ThemeIcon theme={theme} />
              <span className="header-theme-label">
                {theme === "light" ? (isBn ? "লাইট" : "Light") : isBn ? "ডার্ক" : "Dark"}
              </span>
            </button>

            <ProfileMenu />
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            className="header-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen
                ? isBn
                  ? "ন্যাভিগেশন মেনু বন্ধ করুন"
                  : "Close navigation menu"
                : isBn
                ? "ন্যাভিগেশন মেনু খুলুন"
                : "Open navigation menu"
            }
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>
      {drawerContent}
    </>
  );
};
