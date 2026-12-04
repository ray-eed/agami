import React from "react";
import { useApp } from "../../context/AppContext";
import { useVoiceInput, useVoiceOutput } from "../../hooks/useVoice";
import { MicIcon, VolumeIcon } from "../icons/DomainIcons";

export const VoiceInputButton: React.FC<{ onRecognized: (text: string) => void }> = ({ onRecognized }) => {
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";
  const { supported, status, start, stop } = useVoiceInput(state.prefs.lang, onRecognized);

  const labelMap: Record<typeof status, string> = isBn
    ? {
        idle: "ভয়েস ইনপুট",
        listening: "শুনছি... থামতে ক্লিক করুন",
        processing: "প্রক্রিয়াকরণ হচ্ছে...",
        unsupported: "এই ব্রাউজারে ভয়েস ইনপুট সমর্থিত নয়",
        "permission-denied": "মাইক্রোফোনের অনুমতি পাওয়া যায়নি",
        error: "ভয়েস ইনপুটে ত্রুটি হয়েছে; টাইপ করে ব্যবহার করুন",
      }
    : {
        idle: "Voice input",
        listening: "Listening... click to stop",
        processing: "Processing...",
        unsupported: "Voice input unsupported in this browser",
        "permission-denied": "Microphone permission denied",
        error: "Voice error — please use keyboard input",
      };

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <button
        type="button"
        className={`header-pill-btn ${status === "listening" ? "is-active" : ""}`}
        onClick={status === "listening" ? stop : start}
        disabled={!supported}
        aria-label={labelMap[status]}
        title={labelMap[status]}
        style={{
          borderColor: status === "listening" ? "var(--midnight)" : undefined,
          backgroundColor: status === "listening" ? "var(--lunar-gold-soft)" : undefined,
        }}
      >
        <MicIcon size={16} />
        <span style={{ fontSize: "0.8rem" }}>
          {status === "listening" ? (isBn ? "শুনছি" : "Listening") : isBn ? "ভয়েস" : "Mic"}
        </span>
      </button>
      {status !== "idle" && status !== "listening" && (
        <span className="muted" style={{ fontSize: "0.76rem" }} role="status">
          {labelMap[status]}
        </span>
      )}
    </div>
  );
};

export const SpeechOutputBar: React.FC<{ text: string; itemId: string }> = ({ text, itemId }) => {
  const { state, setPref } = useApp();
  const isBn = state.prefs.lang === "bn";
  const { supported, status, activeId, hasBanglaVoice, isRegionalDialect, play, pause, resume, stop } =
    useVoiceOutput(state.prefs.dialect, state.prefs.speechRate);

  const isThisActive = activeId === itemId;

  if (!supported) {
    return (
      <span className="muted" style={{ fontSize: "0.8rem" }}>
        {isBn ? "অডিও আউটপুট এই ব্রাউজারে উপলব্ধ নয় (পাঠ্য সংস্করণ পড়ুন)" : "Audio playback unavailable in this browser (text provided)"}
      </span>
    );
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
      {!isThisActive || status === "idle" ? (
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => play(text, itemId)}
          aria-label={isBn ? "শুনুন" : "Listen aloud"}
        >
          <VolumeIcon size={15} />
          <span>{isBn ? "শুনুন" : "Listen"}</span>
        </button>
      ) : (
        <>
          {status === "playing" ? (
            <button type="button" className="btn btn--secondary btn--sm" onClick={pause}>
              {isBn ? "বিরতি" : "Pause"}
            </button>
          ) : (
            <button type="button" className="btn btn--primary btn--sm" onClick={resume}>
              {isBn ? "চালান" : "Resume"}
            </button>
          )}
          <button type="button" className="btn btn--ghost btn--sm" onClick={stop}>
            {isBn ? "থামান" : "Stop"}
          </button>
        </>
      )}

      <label style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: "0.8rem" }} className="muted">
        <span>{isBn ? "গতি:" : "Rate:"}</span>
        <select
          className="select"
          style={{ width: "auto", padding: "3px 8px", fontSize: "0.8rem" }}
          value={state.prefs.speechRate}
          onChange={(e) => setPref("speechRate", Number(e.target.value))}
          aria-label={isBn ? "কথার গতি" : "Speech rate"}
        >
          <option value={0.85}>0.85x</option>
          <option value={1}>1.0x</option>
          <option value={1.15}>1.15x</option>
        </select>
      </label>

      {isRegionalDialect && (
        <span className="muted" style={{ fontSize: "0.76rem" }}>
          {isBn
            ? "আঞ্চলিক উচ্চারণ ব্রাউজারে সীমিত; প্রমিত বাংলায় পড়া হচ্ছে।"
            : "Regional dialect voice unavailable in browser; falling back to Standard Bangla."}
        </span>
      )}
      {!isRegionalDialect && isBn && !hasBanglaVoice && (
        <span className="muted" style={{ fontSize: "0.76rem" }}>
          বাংলা ভয়েস এই ডিভাইসে ইনস্টল নেই; ব্রাউজার ডিফল্ট ব্যবহার হচ্ছে।
        </span>
      )}
    </div>
  );
};
