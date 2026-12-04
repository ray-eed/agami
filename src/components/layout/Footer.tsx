import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { UI_COPY } from "../../data/i18n";
import { AgamiLogo } from "../icons/AgamiLogo";

export const Footer: React.FC = () => {
  const { state } = useApp();
  const lang = state.prefs.lang;
  const t = UI_COPY[lang];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="brand-link" style={{ marginBottom: 12 }}>
              <AgamiLogo size={32} />
              <span className="brand-text">
                <span className="brand-name">{t.brandName}</span>
                <span className="brand-tagline">{t.tagline}</span>
              </span>
            </Link>
            <p className="muted" style={{ fontSize: "0.92rem", maxWidth: "34ch", marginTop: 10 }}>
              {t.supportingLine}
            </p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.learnHeading}</h4>
            <ul className="footer-links">
              <li>
                <Link to="/explore">{t.nav.explore}</Link>
              </li>
              <li>
                <Link to="/learn/public-speaking-1">
                  {lang === "bn" ? "পাবলিক স্পিকিং" : "Public Speaking"}
                </Link>
              </li>
              <li>
                <Link to="/learn/first-aid-1">
                  {lang === "bn" ? "প্রাথমিক চিকিৎসা" : "First Aid & Safety"}
                </Link>
              </li>
              <li>
                <Link to="/learn/career-discovery-1">
                  {lang === "bn" ? "ক্যারিয়ার অন্বেষণ" : "Career Discovery"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.aboutHeading}</h4>
            <ul className="footer-links">
              <li>
                <Link to="/ask">{t.nav.ask}</Link>
              </li>
              <li>
                <Link to="/guide">{lang === "bn" ? "ব্যবহার নির্দেশিকা" : "User Guide"}</Link>
              </li>
              <li>
                <Link to="/my-learning">{t.nav.mylearning}</Link>
              </li>
              <li>
                <Link to="/info/about">{lang === "bn" ? "আগামী সম্পর্কে" : "About Agami"}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.supportHeading}</h4>
            <ul className="footer-links">
              <li>
                <Link to="/profile">{t.nav.profile}</Link>
              </li>
              <li>
                <Link to="/info/accessibility">
                  {lang === "bn" ? "অ্যাক্সেসিবিলিটি বিবৃতি" : "Accessibility Statement"}
                </Link>
              </li>
              <li>
                <Link to="/info/privacy">
                  {lang === "bn" ? "গোপনীয়তা ও প্রোটোটাইপ নীতি" : "Privacy & Prototype Notice"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copy}</span>
          <span>বাংলা (bn-BD) / English · Celestial Radiance</span>
        </div>
      </div>
    </footer>
  );
};
