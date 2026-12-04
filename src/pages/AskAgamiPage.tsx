import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { UI_COPY } from "../data/i18n";
import { getLessonById } from "../data/lessons";
import { Section } from "../components/layout/Section";
import { AskChat } from "../components/ai/AskChat";
import { SpeechCoach } from "../components/ai/SpeechCoach";
import { CareerMatcher } from "../components/ai/CareerMatcher";
import { SscHscExplorer } from "../components/ai/SscHscExplorer";

type AskTab = "companion" | "speech" | "career" | "ssc-hsc";

export const AskAgamiPage: React.FC = () => {
  const { state } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].ask;
  const [searchParams, setSearchParams] = useSearchParams();

  const paramTab = searchParams.get("tab") as AskTab | null;
  const [activeTab, setActiveTab] = useState<AskTab>(
    paramTab && ["companion", "speech", "career", "ssc-hsc"].includes(paramTab) ? paramTab : "companion"
  );

  useEffect(() => {
    const nextTab = searchParams.get("tab") as AskTab | null;
    if (nextTab && ["companion", "speech", "career", "ssc-hsc"].includes(nextTab)) {
      setActiveTab(nextTab);
    } else if (!nextTab) {
      setActiveTab("companion");
    }
  }, [searchParams]);

  const lessonId = searchParams.get("lesson") || "";
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  const switchTab = (tab: AskTab) => {
    setActiveTab(tab);
    const next = new URLSearchParams(searchParams);
    next.set("tab", tab);
    setSearchParams(next, { replace: true });
  };

  const tabLabels: Record<AskTab, string> = {
    companion: t.tabs.companion,
    speech: t.tabs.speech,
    career: t.tabs.career,
    "ssc-hsc": isBn ? "SSC/HSC পরবর্তী খাত অন্বেষণ" : "Explore Fields After SSC/HSC",
  };

  return (
    <>
      <Section variant="stardust" compact ariaLabel={t.title}>
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="muted" style={{ maxWidth: "62ch", marginBottom: 16 }}>
          {t.subtitle}
        </p>

        <div
          role="note"
          style={{
            padding: "12px 16px",
            borderRadius: "var(--radius-sm)",
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            fontSize: "0.9rem",
            maxWidth: "74ch",
            marginBottom: 20,
          }}
        >
          {t.disclaimer}
        </div>

        <div className="pill-toggle-group" role="tablist" aria-label="Ask Agami tools">
          {(["companion", "speech", "career", "ssc-hsc"] as AskTab[]).map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={activeTab === tabKey}
              className={`pill-toggle ${activeTab === tabKey ? "is-active" : ""}`}
              onClick={() => switchTab(tabKey)}
            >
              {tabLabels[tabKey]}
            </button>
          ))}
        </div>
      </Section>

      <Section compact ariaLabel="Interactive companion workspace">
        {activeTab === "companion" && <AskChat lesson={lesson} />}
        {activeTab === "speech" && <SpeechCoach />}
        {activeTab === "career" && <CareerMatcher />}
        {activeTab === "ssc-hsc" && <SscHscExplorer />}
      </Section>
    </>
  );
};
