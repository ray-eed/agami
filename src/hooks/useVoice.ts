import { useCallback, useEffect, useRef, useState } from "react";
import { DialectOption } from "../context/AppContext";

export type VoiceInputState = "idle" | "listening" | "processing" | "unsupported" | "permission-denied" | "error";
export type VoiceOutputState = "idle" | "playing" | "paused" | "unsupported";

interface SpeechRecognitionAlternative {
  transcript: string;
}
interface SpeechRecognitionResult {
  0: SpeechRecognitionAlternative;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResult>;
}
interface SpeechRecognitionErrorEventLike {
  error: string;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as Record<string, unknown>;
  const ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  return typeof ctor === "function" ? (ctor as new () => SpeechRecognitionLike) : null;
}

export function useVoiceInput(lang: "bn" | "en", onTranscript: (text: string) => void) {
  const supported = Boolean(getSpeechRecognitionCtor());
  const [status, setStatus] = useState<VoiceInputState>(supported ? "idle" : "unsupported");
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  const stop = useCallback(() => {
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    setStatus(supported ? "idle" : "unsupported");
  }, [supported]);

  const start = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setStatus("unsupported");
      return;
    }
    try {
      const rec = new Ctor();
      rec.lang = lang === "bn" ? "bn-BD" : "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recRef.current = rec;
      setStatus("listening");

      rec.onresult = (event) => {
        setStatus("processing");
        const transcript = event.results?.[0]?.[0]?.transcript || "";
        if (transcript) onTranscript(transcript);
        setStatus("idle");
      };
      rec.onerror = (event) => {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setStatus("permission-denied");
        } else {
          setStatus("error");
        }
      };
      rec.onend = () => {
        setStatus((prev) => (prev === "listening" || prev === "processing" ? "idle" : prev));
      };
      rec.start();
    } catch {
      setStatus("error");
    }
  }, [lang, onTranscript]);

  useEffect(() => {
    return () => {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  return { supported, status, start, stop };
}

export function useVoiceOutput(dialect: DialectOption, rate: number) {
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const [status, setStatus] = useState<VoiceOutputState>(supported ? "idle" : "unsupported");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!supported) return;
    const load = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    load();
    window.speechSynthesis.addEventListener?.("voiceschanged", load);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", load);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const hasBanglaVoice = voices.some((v) => v.lang.toLowerCase().startsWith("bn"));
  const isRegionalDialect = dialect === "dhakaiya" || dialect === "sylheti" || dialect === "chittagonian";

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus("idle");
    setActiveId(null);
  }, [supported]);

  const pause = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setStatus("paused");
  }, [supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.resume();
    setStatus("playing");
  }, [supported]);

  const play = useCallback(
    (text: string, id = "default") => {
      if (!supported) {
        setStatus("unsupported");
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const targetLang = dialect === "en" ? "en" : "bn";
      const match =
        voices.find((v) => v.lang.toLowerCase().startsWith(targetLang)) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("en"));
      if (match) utterance.voice = match;
      utterance.lang = targetLang === "bn" ? "bn-BD" : "en-US";
      utterance.rate = Math.max(0.7, Math.min(1.4, rate));

      utterance.onend = () => {
        setStatus("idle");
        setActiveId(null);
      };
      utterance.onerror = () => {
        setStatus("idle");
        setActiveId(null);
      };

      setActiveId(id);
      setStatus("playing");
      window.speechSynthesis.speak(utterance);
    },
    [supported, dialect, voices, rate]
  );

  return {
    supported,
    status,
    activeId,
    voicesCount: voices.length,
    hasBanglaVoice,
    isRegionalDialect,
    play,
    pause,
    resume,
    stop,
  };
}
