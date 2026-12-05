import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "./AppContext";

export type VoiceOutputStatus = "idle" | "playing" | "paused" | "unsupported" | "unavailable" | "error";

export interface VoiceContextValue {
  supported: boolean;
  voices: SpeechSynthesisVoice[];
  banglaVoices: SpeechSynthesisVoice[];
  englishVoices: SpeechSynthesisVoice[];
  otherVoices: SpeechSynthesisVoice[];
  hasBanglaVoice: boolean;
  hasEnglishVoice: boolean;
  status: VoiceOutputStatus;
  activeId: string | null;
  activeLang: "bn" | "en" | null;
  sentenceIndex: number;
  sentenceCount: number;
  statusMessage: string | null;
  play: (text: string, id: string, explicitLang?: "bn" | "en") => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  previewVoice: (targetLang: "bn" | "en", overrideVoiceUri?: string) => void;
  canPlayLanguage: (targetLang: "bn" | "en") => boolean;
}

const VoiceContext = createContext<VoiceContextValue | undefined>(undefined);

/** Detect whether text contains Bengali Unicode characters. */
export function detectTextLanguage(text: string): "bn" | "en" {
  return /[\u0980-\u09FF]/.test(text) ? "bn" : "en";
}

/** Split educational text into manageable sentence chunks for reliable browser TTS playback. */
export function splitSpeechSentences(text: string): string[] {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];

  const rawParts = cleaned
    .split(/(?<=[।!?\.])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  for (const part of rawParts) {
    if (part.length <= 200) {
      chunks.push(part);
    } else {
      const subParts = part.split(/(?<=[,;:])\s+/);
      let buffer = "";
      for (const sub of subParts) {
        if ((buffer + " " + sub).trim().length > 200 && buffer) {
          chunks.push(buffer.trim());
          buffer = sub;
        } else {
          buffer = buffer ? `${buffer} ${sub}` : sub;
        }
      }
      if (buffer.trim()) chunks.push(buffer.trim());
    }
  }
  return chunks;
}

export const VoiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useApp();
  const { speechRate, voiceUriBn, voiceUriEn, lang: uiLang } = state.prefs;

  const supported = typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [status, setStatus] = useState<VoiceOutputStatus>(supported ? "idle" : "unsupported");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<"bn" | "en" | null>(null);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [sentenceCount, setSentenceCount] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const sessionRef = useRef(0);
  const chunksRef = useRef<string[]>([]);
  const activeLangRef = useRef<"bn" | "en">("en");
  const activeVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const rateRef = useRef(speechRate);
  rateRef.current = speechRate;

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
    // Fallback timers for browsers/engines where voices populate asynchronously after mount
    const t1 = window.setTimeout(loadVoices, 350);
    const t2 = window.setTimeout(loadVoices, 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.speechSynthesis.removeEventListener?.("voiceschanged", loadVoices);
      sessionRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const banglaVoices = useMemo(() => {
    const filtered = voices.filter((v) => v.lang.toLowerCase().startsWith("bn"));
    return [...filtered].sort((a, b) => {
      const aScore = (a.lang.toLowerCase() === "bn-bd" ? 4 : 0) + (!a.name.includes("+") ? 2 : 0) + (a.default ? 1 : 0);
      const bScore = (b.lang.toLowerCase() === "bn-bd" ? 4 : 0) + (!b.name.includes("+") ? 2 : 0) + (b.default ? 1 : 0);
      return bScore - aScore;
    }).slice(0, 40);
  }, [voices]);

  const englishVoices = useMemo(() => {
    const filtered = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
    return [...filtered].sort((a, b) => {
      const al = a.lang.toLowerCase();
      const bl = b.lang.toLowerCase();
      const aScore = (al === "en-us" || al === "en-gb" ? 4 : 0) + (!a.name.includes("+") ? 2 : 0) + (a.default ? 1 : 0);
      const bScore = (bl === "en-us" || bl === "en-gb" ? 4 : 0) + (!b.name.includes("+") ? 2 : 0) + (b.default ? 1 : 0);
      return bScore - aScore;
    }).slice(0, 40);
  }, [voices]);
  const otherVoices = useMemo(
    () =>
      voices.filter((v) => {
        const l = v.lang.toLowerCase();
        return !l.startsWith("bn") && !l.startsWith("en");
      }),
    [voices]
  );

  const hasBanglaVoice = banglaVoices.length > 0;
  const hasEnglishVoice = englishVoices.length > 0;

  const resolveVoice = useCallback(
    (targetLang: "bn" | "en", overrideUri?: string): SpeechSynthesisVoice | null => {
      const chosenUri = overrideUri ?? (targetLang === "bn" ? voiceUriBn : voiceUriEn);
      if (targetLang === "bn") {
        if (banglaVoices.length === 0) return null;
        if (chosenUri && chosenUri !== "auto") {
          const exact = banglaVoices.find((v) => v.voiceURI === chosenUri);
          if (exact) return exact;
        }
        return (
          banglaVoices.find((v) => v.lang.toLowerCase() === "bn-bd") ||
          banglaVoices.find((v) => v.lang.toLowerCase().startsWith("bn")) ||
          null
        );
      }

      if (englishVoices.length === 0) return null;
      if (chosenUri && chosenUri !== "auto") {
        const exact = englishVoices.find((v) => v.voiceURI === chosenUri);
        if (exact) return exact;
      }
      return (
        englishVoices.find((v) => v.lang.toLowerCase() === "en-us") ||
        englishVoices.find((v) => v.lang.toLowerCase() === "en-gb") ||
        englishVoices[0] ||
        null
      );
    },
    [banglaVoices, englishVoices, voiceUriBn, voiceUriEn]
  );

  const canPlayLanguage = useCallback(
    (targetLang: "bn" | "en") => {
      if (!supported) return false;
      if (targetLang === "bn") return hasBanglaVoice;
      return hasEnglishVoice;
    },
    [supported, hasBanglaVoice, hasEnglishVoice]
  );

  const stop = useCallback(() => {
    sessionRef.current += 1;
    chunksRef.current = [];
    if (supported) {
      window.speechSynthesis.cancel();
    }
    setStatus(supported ? "idle" : "unsupported");
    setActiveId(null);
    setActiveLang(null);
    setSentenceIndex(0);
    setSentenceCount(0);
    setStatusMessage(null);
  }, [supported]);

  const speakChunk = useCallback(
    (idx: number, sessionId: number) => {
      if (!supported || sessionRef.current !== sessionId) return;
      const chunks = chunksRef.current;
      if (idx >= chunks.length) {
        setStatus("idle");
        setActiveId(null);
        setActiveLang(null);
        setSentenceIndex(0);
        setSentenceCount(0);
        setStatusMessage(null);
        return;
      }

      const text = chunks[idx];
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = activeVoiceRef.current;
      const targetLang = activeLangRef.current;
      if (voice) utterance.voice = voice;
      utterance.lang = targetLang === "bn" ? voice?.lang || "bn-BD" : voice?.lang || "en-US";
      utterance.rate = Math.max(0.75, Math.min(1.25, rateRef.current));

      setSentenceIndex(idx + 1);

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return;
        speakChunk(idx + 1, sessionId);
      };

      utterance.onerror = (ev) => {
        if (sessionRef.current !== sessionId) return;
        if (ev.error === "canceled" || ev.error === "interrupted") return;
        setStatus("error");
        setStatusMessage(
          uiLang === "bn"
            ? "অডিও প্লেব্যাক চালু করা যায়নি; নিচের লিখিত পাঠ পড়ুন।"
            : "Audio playback could not complete; full text remains readable below."
        );
      };

      window.speechSynthesis.speak(utterance);
    },
    [supported, uiLang]
  );

  const startPlayback = useCallback(
    (text: string, id: string, targetLang: "bn" | "en", overrideVoiceUri?: string) => {
      if (!supported) {
        setStatus("unsupported");
        setActiveId(id);
        setActiveLang(targetLang);
        setStatusMessage(
          uiLang === "bn"
            ? "এই ব্রাউজারে টেক্সট-টু-স্পিচ সমর্থিত নয়; লিখিত পাঠ পড়ুন।"
            : "Text-to-speech is unsupported in this browser; full text is available."
        );
        return;
      }

      const chunks = splitSpeechSentences(text);
      if (chunks.length === 0) {
        stop();
        return;
      }

      // Refresh voices just in case browser loaded them lazily
      const currentVoices = window.speechSynthesis.getVoices();
      if (currentVoices.length !== voices.length) {
        setVoices(currentVoices);
      }

      const matchedVoice = resolveVoice(targetLang, overrideVoiceUri);

      // Strictly refuse to read Bangla text with an English or incompatible voice
      if (!matchedVoice) {
        sessionRef.current += 1;
        window.speechSynthesis.cancel();
        setStatus("unavailable");
        setActiveId(id);
        setActiveLang(targetLang);
        setSentenceIndex(0);
        setSentenceCount(0);
        setStatusMessage(
          targetLang === "bn"
            ? uiLang === "bn"
              ? "এই ডিভাইস বা ব্রাউজারে বাংলা (bn-BD) ভয়েস ইনস্টল নেই; তাই ভুল ইংরেজি উচ্চারণে পড়া হয়নি। লিখিত পাঠ নিচে রয়েছে।"
              : "No compatible Bangla (bn-BD) voice is available on this device or browser. Bangla text will not be read with an English voice; readable text remains available."
            : uiLang === "bn"
            ? "এই ডিভাইস বা ব্রাউজারে কোনো ইংরেজি ভয়েস পাওয়া যায়নি; লিখিত পাঠ পড়ুন।"
            : "No compatible English voice is available on this device or browser; readable text remains available."
        );
        return;
      }

      sessionRef.current += 1;
      const sessionId = sessionRef.current;
      window.speechSynthesis.cancel();

      chunksRef.current = chunks;
      activeLangRef.current = targetLang;
      activeVoiceRef.current = matchedVoice;

      setActiveId(id);
      setActiveLang(targetLang);
      setSentenceCount(chunks.length);
      setSentenceIndex(1);
      setStatus("playing");
      setStatusMessage(null);

      speakChunk(0, sessionId);
    },
    [supported, voices.length, resolveVoice, stop, speakChunk, uiLang]
  );

  const play = useCallback(
    (text: string, id: string, explicitLang?: "bn" | "en") => {
      const detected = detectTextLanguage(text);
      // Always honor actual script if Bangla characters are present
      const targetLang: "bn" | "en" = detected === "bn" ? "bn" : explicitLang || "en";
      startPlayback(text, id, targetLang);
    },
    [startPlayback]
  );

  const previewVoice = useCallback(
    (targetLang: "bn" | "en", overrideVoiceUri?: string) => {
      const sampleText =
        targetLang === "bn"
          ? "আগামীতে স্বাগতম। জীবন যে দক্ষতা চায়, তা শিখুন সহজভাবে।"
          : "Welcome to Agami. Learn the practical skills life asks of you.";
      startPlayback(sampleText, `voice-preview-${targetLang}`, targetLang, overrideVoiceUri);
    },
    [startPlayback]
  );

  const pause = useCallback(() => {
    if (!supported || status !== "playing") return;
    window.speechSynthesis.pause();
    setStatus("paused");
  }, [supported, status]);

  const resume = useCallback(() => {
    if (!supported || status !== "paused") return;
    window.speechSynthesis.resume();
    setStatus("playing");
  }, [supported, status]);

  const value: VoiceContextValue = {
    supported,
    voices,
    banglaVoices,
    englishVoices,
    otherVoices,
    hasBanglaVoice,
    hasEnglishVoice,
    status,
    activeId,
    activeLang,
    sentenceIndex,
    sentenceCount,
    statusMessage,
    play,
    pause,
    resume,
    stop,
    previewVoice,
    canPlayLanguage,
  };

  return <VoiceContext.Provider value={value}>{children}</VoiceContext.Provider>;
};

export function useVoiceContext(): VoiceContextValue {
  const ctx = useContext(VoiceContext);
  if (!ctx) throw new Error("useVoiceContext must be used inside VoiceProvider");
  return ctx;
}
