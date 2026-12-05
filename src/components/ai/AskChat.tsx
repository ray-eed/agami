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
  initialQuery?: string;
}

const MODES: AskMode[] = ["Ask", "Explain", "Practise", "Guide"];

export const AskChat: React.FC<AskChatProps> = ({ lesson, initialQuery }) => {
  const { state, setAskMode, appendChatMessages, clearChatHistory } = useApp();
  const lang = state.prefs.lang;
  const isBn = lang === "bn";
  const t = UI_COPY[lang].ask;

  const [input, setInput] = useState("");
  const [showContext, setShowContext] = useState(Boolean(lesson));
  const endRef = useRef<HTMLDivElement>(null);
  const handledInitialRef = useRef<string>("");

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
      {
        id: `${Date.now()}-b`,
        role: "bot",
        text: reply.text,
        mode: activeMode,
        isSafetyNotice: reply.isSafetyNotice,
      },
    ]);
    setInput("");
  };

  useEffect(() => {
    const q = initialQuery?.trim();
    if (q && handledInitialRef.current !== q) {
      handledInitialRef.current = q;
      sendMessage(q, "Ask");
    }
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="ask-workspace">
      <div className="chat-panel">
        {/* Top bar: active mode pills + collapsible context toggle + reset */}
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid var(--border)",
            backgroundColor: "var(--surface)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div className="pill-toggle-group" role="group" aria-label={isBn ? "সহায়তার ধরন" : "Response mode"}>
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                className={`pill-toggle ${state.askMode === m ? "is-active" : ""}`}
                aria-pressed={state.askMode === m}
                onClick={() => setAskMode(m)}
                style={{ padding: "5px 12px", fontSize: "0.83rem" }}
              >
                {m}
              </button>
            ))}
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setShowContext((v) => !v)}
              aria-expanded={showContext}
            >
              {isBn ? (showContext ? "প্রসঙ্গ লুকান" : "পাঠ ও মোড তথ্য") : showContext ? "Hide context" : "Context & mode"}
            </button>
            {state.chatHistory.length > 0 && (
              <button type="button" className="btn btn--ghost btn--sm" onClick={clearChatHistory}>
                {t.clearChat}
              </button>
            )}
          </div>
        </div>

        {/* Collapsible context & mode details drawer */}
        {showContext && (
          <div className="ask-drawer">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: "0.88rem" }}>
                <strong>{t.modes[state.askMode].label}:</strong> {t.modes[state.askMode].desc}
              </div>
              {lesson && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <span className="badge badge--gold">
                    {isBn ? "পাঠ: " : "Lesson: "}
                    {isBn && lesson.titleBn ? lesson.titleBn : lesson.title}
                  </span>
                  <Link to={`/learn/${lesson.id}`} className="btn btn--ghost btn--sm">
                    <span>{isBn ? "পাঠে ফিরুন" : "Back to lesson"}</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Messages or Calm Landing State */}
        <div className="chat-messages" aria-live="polite">
          {state.chatHistory.length === 0 ? (
            <div style={{ margin: "auto", maxWidth: "56ch", textAlign: "center", paddingBlock: 18 }}>
              <span className="badge badge--lilac" style={{ marginBottom: 12 }}>
                <SparkIcon size={13} />
                <span>{isBn ? "ডেমো প্রোটোটাইপ" : "Prototype Demo"}</span>
              </span>
              <h2 style={{ fontSize: "1.45rem", marginBottom: 8 }}>
                {isBn ? "আজ আপনি কী শিখতে বা নিয়ে কাজ করতে চান?" : "What would you like to learn or work on today?"}
              </h2>
              <p className="muted" style={{ fontSize: "0.92rem", marginBottom: 18 }}>
                {isBn
                  ? "নিচে লিখুন, মাইক্রোফোন ব্যবহার করুন, অথবা একটি নমুনা প্রশ্ন বেছে নিন।"
                  : "Type a question below, use voice input where supported, or start with a prompt."}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
                {SUGGESTED_PROMPTS.slice(0, 4).map((item) => (
                  <button
                    key={item.en}
                    type="button"
                    className="chip-btn"
                    onClick={() => sendMessage(isBn ? item.bn : item.en, item.mode)}
                  >
                    {isBn ? item.bn : item.en}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            state.chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${
                  msg.isSafetyNotice
                    ? "chat-bubble--safety"
                    : msg.role === "user"
                    ? "chat-bubble--user"
                    : "chat-bubble--bot"
                }`}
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

        {/* Composer */}
        <form className="chat-composer" onSubmit={handleSubmit}>
          <VoiceInputButton onRecognized={(spoken) => setInput((prev) => (prev ? `${prev} ${spoken}` : spoken))} />
          <input
            type="text"
            className="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isBn
                ? "আজ আপনি কী শিখতে বা নিয়ে কাজ করতে চান?"
                : "What would you like to learn or work on today?"
            }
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
