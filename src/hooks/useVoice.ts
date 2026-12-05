import { useCallback, useEffect, useRef, useState } from "react";
import { useVoiceContext } from "../context/VoiceContext";

export type VoiceInputState = "idle" | "listening" | "processing" | "unsupported" | "permission-denied" | "error";
export type VoiceOutputState = "idle" | "playing" | "paused" | "unsupported" | "unavailable" | "error";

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
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const onTranscriptRef = useRef(onTranscript);
  onTranscriptRef.current = onTranscript;

  const stop = useCallback(() => {
    try {
      recRef.current?.stop();
    } catch {
      // ignore stop errors when recognition already ended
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
      setErrorCode(null);
      const rec = new Ctor();
      rec.lang = lang === "bn" ? "bn-BD" : "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recRef.current = rec;
      setStatus("listening");

      rec.onresult = (event) => {
        setStatus("processing");
        const transcript = event.results?.[0]?.[0]?.transcript || "";
        if (transcript) {
          onTranscriptRef.current(transcript);
        }
        setStatus("idle");
      };
      rec.onerror = (event) => {
        setErrorCode(event.error || null);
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
  }, [lang]);

  useEffect(() => {
    return () => {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  return { supported, status, errorCode, start, stop };
}

export function useVoiceOutput() {
  return useVoiceContext();
}
