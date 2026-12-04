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
    companion: isBn ? "জিজ্ঞাসা ও ব্যাখ্যা" : "Ask & Explain",
    speech: isBn ? "স্পিচ কোচ" : "Speech Coach",
    career: isBn ? "ক্যারিয়ার ম্যাচার" : "Career Matcher",
    "ssc-hsc": isBn ? "SSC/HSC ক্যারিয়ার" : "SSC/HSC Career Explorer",
  };

  return (
    <>
      <Section variant="surface" compact ariaLabel={t.title}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
          <div>
            <span className="badge badge--lilac" style={{ marginBottom: 10 }}>
              {t.eyebrow}
            </span>
            <h1 style={{ marginBottom: 6 }}>{t.title}</h1>
            <p className="muted" style={{ maxWidth: "58ch", marginBottom: 0 }}>
              {t.subtitle}
            </p>
          </div>

          <div className="ask-tool-switcher" role="tablist" aria-label={isBn ? "আগামী এআই টুলসমূহ" : "Ask Agami tools"}>
            {(["companion", "speech", "career", "ssc-hsc"] as AskTab[]).map((tabKey) => (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={activeTab === tabKey}
                className={`ask-tool-btn ${activeTab === tabKey ? "is-active" : ""}`}
                onClick={() => switchTab(tabKey)}
              >
                {tabLabels[tabKey]}
              </button>
            ))}
          </div>
        </div>

        <p className="muted" style={{ fontSize: "0.84rem", marginTop: 14, marginBottom: 0, maxWidth: "78ch" }}>
          {t.disclaimer}
        </p>
      </Section>

      <Section compact ariaLabel="Active AI tool workspace">
        {activeTab === "companion" && <AskChat lesson={lesson} />}
        {activeTab === "speech" && <SpeechCoach />}
        {activeTab === "career" && <CareerMatcher />}
        {activeTab === "ssc-hsc" && <SscHscExplorer />}
      </Section>
    </>
  );
};
