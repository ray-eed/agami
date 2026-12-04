import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { AgamiLogo } from "../icons/AgamiLogo";
import { NavIcon, NavRouteKey } from "../icons/DomainIcons";

export const Sidebar: React.FC = () => {
  const { state, setPref } = useApp();
  const { lang, sidebarCollapsed, sidebarPosition } = state.prefs;
  const isBn = lang === "bn";

  const links: { to: string; label: string; icon: NavRouteKey; end?: boolean }[] = [
    { to: "/", label: isBn ? "হোম" : "Home", icon: "home", end: true },
    { to: "/explore", label: isBn ? "এক্সপ্লোর" : "Explore", icon: "explore" },
    { to: "/ask", label: isBn ? "আগামীকে জিজ্ঞাসা" : "Ask Agami", icon: "ask" },
    { to: "/ask?tab=speech", label: isBn ? "স্পিচ কোচ" : "Speech Coach", icon: "speech" },
    { to: "/ask?tab=career", label: isBn ? "ক্যারিয়ার ম্যাচার" : "Career Matcher", icon: "career" },
    { to: "/my-learning", label: isBn ? "আমার শেখা" : "My Learning", icon: "mylearning" },
    { to: "/guide", label: isBn ? "ব্যবহার নির্দেশিকা" : "User Guide", icon: "guide" },
    { to: "/profile", label: isBn ? "প্রোফাইল ও সেটিংস" : "Profile & Settings", icon: "profile" },
  ];

  return (
    <aside
      className={`app-sidebar ${sidebarCollapsed ? "is-collapsed" : ""}`}
      aria-label={isBn ? "প্রধান সাইডবার নেভিগেশন" : "Primary sidebar navigation"}
    >
      <div>
        <div className="sidebar-top">
          <NavLink to="/" className="brand-link" aria-label="Agami — Skills for Life">
            <AgamiLogo size={34} />
            {!sidebarCollapsed && (
              <span className="brand-text">
                <span className="brand-name">
                  {isBn ? "আগামী" : "Agami"}{" "}
                  <span style={{ fontWeight: 400, opacity: 0.72, fontSize: "0.84em" }}>
                    {isBn ? "Agami" : "আগামী"}
                  </span>
                </span>
                <span className="brand-tagline">{isBn ? "জীবনের জন্য দক্ষতা" : "Skills for Life"}</span>
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className="header-pill-btn"
            onClick={() => setPref("sidebarCollapsed", !sidebarCollapsed)}
            aria-label={
              sidebarCollapsed
                ? isBn
                  ? "সাইডবার প্রসারিত করুন"
                  : "Expand sidebar"
                : isBn
                ? "সাইডবার সংকুচিত করুন"
                : "Collapse sidebar"
            }
            title={sidebarCollapsed ? (isBn ? "প্রসারিত করুন" : "Expand") : isBn ? "সংকুচিত করুন" : "Collapse"}
            style={{ padding: "6px 9px" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {sidebarCollapsed ? <path d="M9 6l6 6-6 6" /> : <path d="M15 6l-6 6 6 6" />}
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={sidebarCollapsed ? item.label : undefined}
              className={({ isActive }) => {
                // Avoid marking Ask Agami active when ?tab=speech or ?tab=career is explicitly selected
                const hash = typeof window !== "undefined" ? window.location.hash : "";
                let active = isActive;
                if (item.to === "/ask" && (hash.includes("tab=speech") || hash.includes("tab=career"))) {
                  active = false;
                }
                if (item.to === "/ask?tab=speech") {
                  active = hash.includes("tab=speech");
                }
                if (item.to === "/ask?tab=career") {
                  active = hash.includes("tab=career");
                }
                return `sidebar-link ${active ? "active" : ""}`;
              }}
            >
              <NavIcon route={item.icon} size={19} />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-footer">
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => setPref("sidebarPosition", sidebarPosition === "left" ? "right" : "left")}
          title={isBn ? "সাইডবার বামে বা ডানে নিন" : "Move sidebar left or right"}
          style={{ width: "100%", justifyContent: sidebarCollapsed ? "center" : "flex-start" }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d={sidebarPosition === "left" ? "M9 4v16" : "M15 4v16"} />
          </svg>
          {!sidebarCollapsed && (
            <span style={{ fontSize: "0.82rem" }}>
              {sidebarPosition === "left"
                ? isBn
                  ? "ডানে নিন"
                  : "Dock Right"
                : isBn
                ? "বামে নিন"
                : "Dock Left"}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
};
