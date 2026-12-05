import React, { useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";
import { detectTextLanguage, useVoiceContext } from "../../context/VoiceContext";
import { useVoiceInput } from "../../hooks/useVoice";
import { MicIcon, VolumeIcon } from "../icons/DomainIcons";

interface VoiceInputButtonProps {
  onRecognized: (text: string) => void;
  inputLang?: "bn" | "en";
}

export const VoiceInputButton: React.FC<VoiceInputButtonProps> = ({ onRecognized, inputLang }) => {
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";
  const recognitionLang = inputLang || state.prefs.lang;
  const { supported, status, errorCode, start, stop } = useVoiceInput(recognitionLang, onTranscriptSafe(onRecognized));

  const labelMap: Record<typeof status, string> = isBn
    ? {
        idle: `ভয়েস ইনপুট (${recognitionLang === "bn" ? "বাংলা" : "English"}) — ক্লিক করে শুরু করুন`,
        listening: "শুনছি... থামতে আবার ক্লিক করুন",
        processing: "কথা টেক্সটে রূপান্তর হচ্ছে...",
        unsupported: "এই ব্রাউজারে স্পিচ-টু-টেক্সট সমর্থিত নয়; কীবোর্ড ব্যবহার করুন",
        "permission-denied": "মাইক্রোফোনের অনুমতি দেওয়া হয়নি; কীবোর্ডে লিখুন",
        error: errorCode === "no-speech" ? "কোনো কথা শোনা যায়নি; আবার চেষ্টা করুন বা টাইপ করুন" : "ভয়েস ইনপুটে সমস্যা হয়েছে; টাইপ করে ব্যবহার করুন",
      }
    : {
        idle: `Voice input (${recognitionLang === "bn" ? "Bangla" : "English"}) — click to start`,
        listening: "Listening... click to stop",
        processing: "Processing speech to text...",
        unsupported: "Voice input unsupported in this browser; please type",
        "permission-denied": "Microphone permission denied; keyboard input stays ready",
        error: errorCode === "no-speech" ? "No speech detected; try again or type" : "Voice input error — please use keyboard input",
      };

  return (
    <div className="voice-input-wrap">
      <button
        type="button"
        className={`header-pill-btn ${status === "listening" ? "is-active" : ""}`}
        onClick={status === "listening" ? stop : start}
        disabled={!supported}
        aria-pressed={status === "listening"}
        aria-label={labelMap[status]}
        title={labelMap[status]}
      >
        <MicIcon size={16} />
        <span>
          {status === "listening"
            ? isBn
              ? "থামান"
              : "Stop mic"
            : status === "processing"
            ? isBn
              ? "প্রক্রিয়াকরণ..."
              : "Processing..."
            : isBn
            ? "ভয়েস ইনপুট"
            : "Voice input"}
        </span>
      </button>
      {status !== "idle" && (
        <span className="voice-status-note" role="status" aria-live="polite">
          {labelMap[status]}
        </span>
      )}
    </div>
  );
};

function onTranscriptSafe(fn: (text: string) => void) {
  return (text: string) => {
    const clean = text.trim();
    if (clean) fn(clean);
  };
}

interface SpeechOutputBarProps {
  text: string;
  itemId: string;
  contentLang?: "bn" | "en";
  label?: string;
  compact?: boolean;
  showVoiceSelector?: boolean;
}

const SPEECH_RATES = [0.75, 0.85, 1, 1.15, 1.25];

export const SpeechOutputBar: React.FC<SpeechOutputBarProps> = ({
  text,
  itemId,
  contentLang,
  label,
  compact = false,
  showVoiceSelector = false,
}) => {
  const { state, setPref } = useApp();
  const isBn = state.prefs.lang === "bn";
  const {
    supported,
    status,
    activeId,
    sentenceIndex,
    sentenceCount,
    statusMessage,
    banglaVoices,
    englishVoices,
    hasBanglaVoice,
    hasEnglishVoice,
    play,
    pause,
    resume,
    stop,
  } = useVoiceContext();

  const resolvedContentLang: "bn" | "en" =
    detectTextLanguage(text) === "bn" ? "bn" : contentLang || "en";

  const isThisActive = activeId === itemId;
  const isPlayingOrPaused = isThisActive && (status === "playing" || status === "paused");
  const isUnavailableForItem = isThisActive && (status === "unavailable" || status === "error");

  // Stop playback only when this active component unmounts
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;
  useEffect(() => {
    return () => {
      if (activeIdRef.current === itemId) {
        stop();
      }
    };
  }, [itemId, stop]);

  if (!supported) {
    return (
      <div className="tts-unavailable" role="status">
        <VolumeIcon size={14} />
        <span>
          {isBn
            ? "এই ব্রাউজারে অডিও পড়া (TTS) সমর্থিত নয় — সম্পূর্ণ লিখিত পাঠ পড়ুন।"
            : "Read-aloud audio is unavailable in this browser — full text remains readable."}
        </span>
      </div>
    );
  }

  const hasCompatibleVoice = resolvedContentLang === "bn" ? hasBanglaVoice : hasEnglishVoice;
  const availableVoices = resolvedContentLang === "bn" ? banglaVoices : englishVoices;
  const currentVoicePref = resolvedContentLang === "bn" ? state.prefs.voiceUriBn : state.prefs.voiceUriEn;

  const defaultListenLabel = label || (isBn ? "শুনুন" : "Listen");

  return (
    <div className="stack-sm" style={{ gap: 6 }}>
      <div
        className={`tts-bar ${compact ? "tts-bar--compact" : ""} ${isPlayingOrPaused ? "is-playing" : ""}`}
        role="region"
        aria-label={isBn ? "অডিও পাঠ নিয়ন্ত্রণ" : "Read aloud controls"}
      >
        {!isPlayingOrPaused ? (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => play(text, itemId, resolvedContentLang)}
            aria-label={`${defaultListenLabel} (${resolvedContentLang === "bn" ? "Bangla" : "English"})`}
          >
            <VolumeIcon size={15} />
            <span>{defaultListenLabel}</span>
          </button>
        ) : (
          <>
            {status === "playing" ? (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={pause}
                aria-label={isBn ? "পড়া সাময়িক থামান" : "Pause reading"}
              >
                {isBn ? "বিরতি" : "Pause"}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={resume}
                aria-label={isBn ? "পড়া আবার শুরু করুন" : "Resume reading"}
              >
                {isBn ? "চালান" : "Resume"}
              </button>
            )}
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={stop}
              aria-label={isBn ? "পড়া বন্ধ করুন" : "Stop reading"}
            >
              {isBn ? "থামান" : "Stop"}
            </button>
          </>
        )}

        <label className="tts-rate-label">
          <span>{isBn ? "গতি:" : "Speed:"}</span>
          <select
            className="tts-select"
            value={state.prefs.speechRate}
            onChange={(e) => setPref("speechRate", Number(e.target.value))}
            aria-label={isBn ? "কথার গতি" : "Speech rate"}
          >
            {SPEECH_RATES.map((rate) => (
              <option key={rate} value={rate}>
                {rate}x
              </option>
            ))}
          </select>
        </label>

        {showVoiceSelector && availableVoices.length > 0 && (
          <label className="tts-rate-label">
            <span>{isBn ? "ভয়েস:" : "Voice:"}</span>
            <select
              className="tts-select"
              value={currentVoicePref}
              onChange={(e) =>
                setPref(resolvedContentLang === "bn" ? "voiceUriBn" : "voiceUriEn", e.target.value)
              }
              aria-label={isBn ? "ভয়েস নির্বাচন" : "Select voice"}
            >
              <option value="auto">{isBn ? "স্বয়ংক্রিয়" : "Auto"}</option>
              {availableVoices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </label>
        )}

        {isPlayingOrPaused && (
          <span className="tts-status" role="status" aria-live="polite">
            {status === "playing" ? (isBn ? "চলছে" : "Playing") : isBn ? "বিরতি" : "Paused"}
            {sentenceCount > 1 ? ` · ${sentenceIndex}/${sentenceCount}` : ""}
          </span>
        )}
      </div>

      {isUnavailableForItem && statusMessage && (
        <div className="tts-unavailable" role="status" aria-live="polite">
          <span>{statusMessage}</span>
        </div>
      )}

      {!isUnavailableForItem && !hasCompatibleVoice && !compact && (
        <div className="tts-unavailable" role="status">
          <span>
            {resolvedContentLang === "bn"
              ? isBn
                ? "এই ডিভাইসে বাংলা (bn-BD) ভয়েস পাওয়া যায়নি; লিখিত পাঠ পড়ুন।"
                : "No Bangla (bn-BD) voice detected on this device; text remains readable."
              : isBn
              ? "এই ডিভাইসে ইংরেজি ভয়েস পাওয়া যায়নি; লিখিত পাঠ পড়ুন।"
              : "No English voice detected on this device; text remains readable."}
          </span>
        </div>
      )}
    </div>
  );
};
