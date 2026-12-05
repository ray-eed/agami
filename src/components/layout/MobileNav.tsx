import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { NavIcon, NavRouteKey } from "../icons/DomainIcons";

export const MobileNav: React.FC = () => {
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";

  const items: { to: string; label: string; icon: NavRouteKey; end?: boolean }[] = [
    { to: "/", label: isBn ? "হোম" : "Home", icon: "home", end: true },
    { to: "/explore", label: isBn ? "অন্বেষণ" : "Explore", icon: "explore" },
    { to: "/ask", label: isBn ? "জিজ্ঞাসা" : "Ask", icon: "ask" },
    { to: "/my-learning", label: isBn ? "আমার শেখা" : "Learning", icon: "mylearning" },
    { to: "/guide", label: isBn ? "নির্দেশিকা" : "Guide", icon: "guide" },
  ];

  return (
    <nav className="mobile-nav" aria-label={isBn ? "মোবাইল নেভিগেশন" : "Mobile navigation"}>
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
        >
          <NavIcon route={item.icon} size={19} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
