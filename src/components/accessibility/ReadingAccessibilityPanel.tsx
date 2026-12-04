import React from "react";
import { useApp } from "../../context/AppContext";

interface PanelProps {
  compact?: boolean;
  onClose?: () => void;
}

export const ReadingAccessibilityPanel: React.FC<PanelProps> = ({ compact = false, onClose }) => {
  const { state, setPref, resetReadingPrefs } = useApp();
  const { appZoom, textSize, lineHeight, contrast, highlightLinks, reducedMotion, lang } = state.prefs;
  const isBn = lang === "bn";

  const zoomPercent = Math.round(appZoom * 100);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <strong style={{ fontSize: compact ? "0.96rem" : "1.1rem" }}>
          {isBn ? "পড়া ও অ্যাক্সেসিবিলিটি" : "Reading & Accessibility"}
        </strong>
        {onClose && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={onClose} aria-label={isBn ? "বন্ধ করুন" : "Close"}>
            ✕
          </button>
        )}
      </div>

      {/* 1, 2, 3: App Zoom */}
      <div className="settings-row" style={{ paddingBlock: 10 }}>
        <div>
          <strong style={{ fontSize: "0.88rem" }}>{isBn ? "অ্যাপ জুম" : "App zoom"}</strong>
          <div className="muted" style={{ fontSize: "0.8rem" }}>
            {zoomPercent}%
          </div>
        </div>
        <div className="pill-toggle-group">
          <button
            type="button"
            className="pill-toggle"
            onClick={() => setPref("appZoom", Math.max(0.85, Number((appZoom - 0.1).toFixed(2))))}
            aria-label={isBn ? "জুম কমান" : "Zoom out"}
            disabled={appZoom <= 0.85}
          >
            −
          </button>
          <button
            type="button"
            className="pill-toggle"
            onClick={() => setPref("appZoom", 1)}
            aria-label={isBn ? "জুম রিসেট" : "Reset zoom"}
          >
            {isBn ? "রিসেট" : "Reset"}
          </button>
          <button
            type="button"
            className="pill-toggle"
            onClick={() => setPref("appZoom", Math.min(1.25, Number((appZoom + 0.1).toFixed(2))))}
            aria-label={isBn ? "জুম বাড়ান" : "Zoom in"}
            disabled={appZoom >= 1.25}
          >
            +
          </button>
        </div>
      </div>

      {/* 4: Text Size */}
      <div className="settings-row" style={{ paddingBlock: 10 }}>
        <strong style={{ fontSize: "0.88rem" }}>{isBn ? "লেখার আকার" : "Text size"}</strong>
        <div className="pill-toggle-group">
          {[
            { val: 0.95, label: "A-" },
            { val: 1, label: "A" },
            { val: 1.125, label: "A+" },
            { val: 1.25, label: "A++" },
          ].map((opt) => (
            <button
              key={opt.val}
              type="button"
              className={`pill-toggle ${textSize === opt.val ? "is-active" : ""}`}
              aria-pressed={textSize === opt.val}
              onClick={() => setPref("textSize", opt.val)}
              style={{ padding: "5px 10px", fontSize: "0.82rem" }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5: Line height */}
      <div className="settings-row" style={{ paddingBlock: 10 }}>
        <strong style={{ fontSize: "0.88rem" }}>{isBn ? "লাইনের দূরত্ব" : "Line height"}</strong>
        <div className="pill-toggle-group">
          {[
            { val: 1.45, label: isBn ? "ঘন" : "Compact" },
            { val: 1.65, label: isBn ? "স্বাভাবিক" : "Normal" },
            { val: 1.9, label: isBn ? "প্রশস্ত" : "Relaxed" },
          ].map((opt) => (
            <button
              key={opt.val}
              type="button"
              className={`pill-toggle ${lineHeight === opt.val ? "is-active" : ""}`}
              aria-pressed={lineHeight === opt.val}
              onClick={() => setPref("lineHeight", opt.val)}
              style={{ padding: "5px 10px", fontSize: "0.82rem" }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6: High contrast */}
      <div className="settings-row" style={{ paddingBlock: 10 }}>
        <strong style={{ fontSize: "0.88rem" }}>{isBn ? "হাই কন্ট্রাস্ট" : "High contrast"}</strong>
        <button
          type="button"
          className={`pill-toggle ${contrast === "high" ? "is-active" : ""}`}
          aria-pressed={contrast === "high"}
          onClick={() => setPref("contrast", contrast === "high" ? "normal" : "high")}
          style={{ padding: "5px 12px", fontSize: "0.82rem" }}
        >
          {contrast === "high" ? (isBn ? "চালু" : "On") : isBn ? "বন্ধ" : "Off"}
        </button>
      </div>

      {/* 7: Highlight links */}
      <div className="settings-row" style={{ paddingBlock: 10 }}>
        <strong style={{ fontSize: "0.88rem" }}>{isBn ? "লিংক হাইলাইট" : "Highlight links"}</strong>
        <button
          type="button"
          className={`pill-toggle ${highlightLinks ? "is-active" : ""}`}
          aria-pressed={highlightLinks}
          onClick={() => setPref("highlightLinks", !highlightLinks)}
          style={{ padding: "5px 12px", fontSize: "0.82rem" }}
        >
          {highlightLinks ? (isBn ? "চালু" : "On") : isBn ? "বন্ধ" : "Off"}
        </button>
      </div>

      {/* 8: Reduced motion */}
      <div className="settings-row" style={{ paddingBlock: 10 }}>
        <strong style={{ fontSize: "0.88rem" }}>{isBn ? "অ্যানিমেশন কমান" : "Reduce motion"}</strong>
        <button
          type="button"
          className={`pill-toggle ${reducedMotion ? "is-active" : ""}`}
          aria-pressed={reducedMotion}
          onClick={() => setPref("reducedMotion", !reducedMotion)}
          style={{ padding: "5px 12px", fontSize: "0.82rem" }}
        >
          {reducedMotion ? (isBn ? "চালু" : "On") : isBn ? "বন্ধ" : "Off"}
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 12 }}>
        <span className="muted" style={{ fontSize: "0.78rem" }}>
          {isBn ? "কীবোর্ড ফোকাস সর্বদা সক্রিয়" : "Keyboard focus outlines active"}
        </span>
        <button type="button" className="btn btn--ghost btn--sm" onClick={resetReadingPrefs}>
          {isBn ? "সব রিসেট" : "Reset all"}
        </button>
      </div>
    </div>
  );
};
