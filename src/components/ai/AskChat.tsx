import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { AskMode, generateDemoReply, SUGGESTED_PROMPTS } from "../../data/askEngine";
import { UI_COPY } from "../../data/i18n";
import { LessonItem } from "../../data/lessons";
import { ArrowRightIcon, SparkIcon } from "../icons/DomainIcons";
import { SpeechOutputBar, VoiceInputButton } from "../voice/VoiceControls";

interface AskChatProps {
  lesson?: LessonItem;
}

const MODES: AskMode[] = ["Ask", "Explain", "Practise", "Guide"];

export const AskChat: React.FC<AskChatProps> = ({ lesson }) => {
  const { state, setAskMode, appendChatMessages, clearChatHistory } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].ask;

  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: state.prefs.reducedMotion ? "auto" : "smooth" });
  }, [state.chatHistory.length, state.prefs.reducedMotion]);

  const sendMessage = (textToSend: string, modeOverride?: AskMode) => {
    const clean = textToSend.trim();
    if (!clean) return;
    const activeMode = modeOverride || state.askMode;
    if (modeOverride && modeOverride !== state.askMode) {
      setAskMode(modeOverride);
    }

    const reply = generateDemoReply(activeMode, clean, lesson, lang);
    appendChatMessages([
      { id: `${Date.now()}-u`, role: "user", text: clean, mode: activeMode },
      { id: `${Date.now()}-b`, role: "bot", text: reply, mode: activeMode },
    ]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="ask-layout">
      <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>{isBn ? "সহায়তার ধরন" : "Companion mode"}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {MODES.map((m) => {
              const active = state.askMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setAskMode(m)}
                  aria-pressed={active}
                  style={{
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: "var(--radius-sm)",
                    border: active ? "1.5px solid var(--midnight)" : "1px solid var(--border)",
                    backgroundColor: active ? "var(--stardust-soft)" : "var(--surface)",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: "0.94rem" }}>{t.modes[m].label}</div>
                  <div className="muted" style={{ fontSize: "0.82rem" }}>
                    {t.modes[m].desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {lesson && (
          <div className="card" style={{ backgroundColor: "var(--lunar-gold-soft)" }}>
            <span className="badge badge--gold" style={{ marginBottom: 8 }}>
              {isBn ? "বর্তমান পাঠের প্রসঙ্গ" : "Active lesson context"}
            </span>
            <p style={{ fontWeight: 600, marginBottom: 10 }}>
              {isBn && lesson.titleBn ? lesson.titleBn : lesson.title}
            </p>
            <Link to={`/learn/${lesson.id}`} className="btn btn--ghost btn--sm">
              <span>{isBn ? "পাঠে ফিরে যান" : "Return to lesson"}</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        )}

        <div className="card">
          <h3 style={{ marginBottom: 10 }}>{t.suggestedTitle}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {SUGGESTED_PROMPTS.map((item) => (
              <button
                key={item.en}
                type="button"
                className="chip-btn"
                style={{ justifyContent: "flex-start", textAlign: "left", borderRadius: "var(--radius-sm)", padding: "8px 11px" }}
                onClick={() => sendMessage(isBn ? item.bn : item.en, item.mode)}
              >
                <span>
                  <strong>{item.mode}:</strong> {isBn ? item.bn : item.en}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="chat-panel">
        <div
          style={{
            padding: "12px 18px",
            borderBottom: "1px solid var(--border)",
            backgroundColor: "var(--surface)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <SparkIcon size={16} />
            <strong style={{ fontSize: "0.94rem" }}>
              {isBn ? `সক্রিয় মোড: ${state.askMode}` : `Active mode: ${state.askMode}`}
            </strong>
            <span className="badge badge--heavenly">
              {isBn ? "ডেমো প্রোটোটাইপ" : "Prototype Demo"}
            </span>
          </div>

          {state.chatHistory.length > 0 && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={clearChatHistory}>
              {t.clearChat}
            </button>
          )}
        </div>

        <div className="chat-messages" aria-live="polite">
          {state.chatHistory.length === 0 ? (
            <div className="chat-bubble chat-bubble--bot">
              <div>
                {isBn
                  ? "স্বাগতম! আমি আগামী (ডেমো সংস্করণ)। বাম পাশ থেকে Ask, Explain, Practise অথবা Guide বেছে নিন, অথবা টাইপ বা ভয়েসের মাধ্যমে প্রশ্ন করুন।"
                  : "Hi, I'm Agami (Prototype Demo). Choose Ask, Explain, Practise, or Guide on the left, or ask via keyboard or microphone below."}
              </div>
            </div>
          ) : (
            state.chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${msg.role === "user" ? "chat-bubble--user" : "chat-bubble--bot"}`}
              >
                {msg.mode && msg.role === "user" && (
                  <div style={{ fontSize: "0.75rem", opacity: 0.85, marginBottom: 3 }}>{msg.mode}</div>
                )}
                <div>{msg.text}</div>
                {msg.role === "bot" && (
                  <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                    <SpeechOutputBar text={msg.text} itemId={msg.id} />
                  </div>
                )}
              </div>
            ))
          )}
          <div ref={endRef} />
        </div>

        <form className="chat-composer" onSubmit={handleSubmit}>
          <VoiceInputButton onRecognized={(spoken) => setInput((prev) => (prev ? `${prev} ${spoken}` : spoken))} />
          <input
            type="text"
            className="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.inputPlaceholder}
            aria-label={t.inputPlaceholder}
          />
          <button type="submit" className="btn btn--primary btn--sm" style={{ flexShrink: 0 }}>
            {t.send}
          </button>
        </form>
      </div>
    </div>
  );
};
