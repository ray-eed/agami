import React, { createContext, useContext, useEffect, useState } from "react";
import { DomainIconKey } from "../components/icons/DomainIcons";
import { AskMode } from "../data/askEngine";
import { Lang } from "../data/i18n";

export type DialectOption = "standard-bn" | "en" | "dhakaiya" | "sylheti" | "chittagonian";
export type SpeechLangPref = "auto" | "bn" | "en";

export interface UserPreferences {
  lang: Lang;
  theme: "light" | "dark";
  sidebarPosition: "left" | "right";
  sidebarCollapsed: boolean;
  appZoom: number;
  textSize: number;
  lineHeight: number;
  contrast: "normal" | "high";
  highlightLinks: boolean;
  reducedMotion: boolean;
  captionsEnabled: boolean;
  dialect: DialectOption;
  speechLangPref: SpeechLangPref;
  voiceUriBn: string;
  voiceUriEn: string;
  speechRate: number;
}

export interface DemoProfile {
  displayName: string;
  avatarId: string;
  ageRange: string;
  educationStage: string;
  sscHscGroup: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  mode?: AskMode;
  isSafetyNotice?: boolean;
}

export interface PracticeEntry {
  note: string;
  checked: number[];
  completedAt?: string;
}

export interface PersistedState {
  prefs: UserPreferences;
  userMode: "guest" | "demo";
  profile: DemoProfile;
  tourCompleted: boolean;
  tourOpen: boolean;
  startedLessons: string[];
  sectionReads: Record<string, string[]>;
  completedLessons: string[];
  savedLessons: string[];
  quizResults: Record<string, Record<number, boolean>>;
  practiceEntries: Record<string, PracticeEntry>;
  focusDomains: DomainIconKey[];
  learningGoal: string;
  askMode: AskMode;
  chatHistory: ChatMessage[];
}

const STORAGE_KEY = "agami_v3_celestial_state";

export const DEFAULT_PREFS: UserPreferences = {
  lang: "en", // English default
  theme: "dark", // Dark mode by default
  sidebarPosition: "left",
  sidebarCollapsed: false,
  appZoom: 1,
  textSize: 1,
  lineHeight: 1.65,
  contrast: "normal",
  highlightLinks: false,
  reducedMotion: false,
  captionsEnabled: true,
  dialect: "standard-bn",
  speechLangPref: "auto",
  voiceUriBn: "auto",
  voiceUriEn: "auto",
  speechRate: 1,
};

export const DEFAULT_PROFILE: DemoProfile = {
  displayName: "তানভীর / Demo Learner",
  avatarId: "star",
  ageRange: "18–24",
  educationStage: "HSC / College",
  sscHscGroup: "Science",
};

const DEFAULT_STATE: PersistedState = {
  prefs: DEFAULT_PREFS,
  userMode: "guest",
  profile: DEFAULT_PROFILE,
  tourCompleted: false,
  tourOpen: false,
  startedLessons: [],
  sectionReads: {},
  completedLessons: [],
  savedLessons: [],
  quizResults: {},
  practiceEntries: {},
  focusDomains: ["life", "career"],
  learningGoal: "",
  askMode: "Ask",
  chatHistory: [],
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      prefs: {
        ...DEFAULT_PREFS,
        ...(parsed.prefs || {}),
        theme: parsed.prefs?.theme === "light" ? "light" : "dark",
        lang: parsed.prefs?.lang === "bn" ? "bn" : "en",
        speechLangPref:
          parsed.prefs?.speechLangPref === "bn" || parsed.prefs?.speechLangPref === "en"
            ? parsed.prefs.speechLangPref
            : "auto",
        voiceUriBn: typeof parsed.prefs?.voiceUriBn === "string" ? parsed.prefs.voiceUriBn : "auto",
        voiceUriEn: typeof parsed.prefs?.voiceUriEn === "string" ? parsed.prefs.voiceUriEn : "auto",
        speechRate:
          typeof parsed.prefs?.speechRate === "number" && parsed.prefs.speechRate >= 0.7 && parsed.prefs.speechRate <= 1.35
            ? parsed.prefs.speechRate
            : 1,
      },
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile || {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface AppContextValue {
  state: PersistedState;
  setPref: <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => void;
  resetReadingPrefs: () => void;
  signInDemo: (customProfile?: Partial<DemoProfile>) => void;
  signOutToGuest: () => void;
  updateProfile: (patch: Partial<DemoProfile>) => void;
  clearDemoProfile: () => void;
  setTourOpen: (open: boolean) => void;
  completeTour: () => void;
  markLessonStarted: (lessonId: string) => void;
  toggleSectionRead: (lessonId: string, sectionKey: string) => void;
  markLessonComplete: (lessonId: string) => void;
  toggleSaveLesson: (lessonId: string) => void;
  recordQuizAnswer: (lessonId: string, questionIndex: number, isCorrect: boolean) => void;
  resetLessonQuiz: (lessonId: string) => void;
  savePracticeEntry: (lessonId: string, entry: PracticeEntry) => void;
  toggleFocusDomain: (domain: DomainIconKey) => void;
  setLearningGoal: (goal: string) => void;
  setAskMode: (mode: AskMode) => void;
  appendChatMessages: (messages: ChatMessage[]) => void;
  clearChatHistory: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", state.prefs.theme);
    root.setAttribute("data-contrast", state.prefs.contrast);
    root.setAttribute("data-highlight-links", String(state.prefs.highlightLinks));
    root.setAttribute("data-reduced-motion", String(state.prefs.reducedMotion));
    root.style.setProperty("--app-zoom", String(state.prefs.appZoom));
    root.style.setProperty("--ts", String(state.prefs.textSize));
    root.style.setProperty("--lh", String(state.prefs.lineHeight));
    root.lang = state.prefs.lang === "bn" ? "bn-BD" : "en";
    const themeColorMeta = document.getElementById("agami-theme-color");
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", state.prefs.theme === "light" ? "#F5F3E7" : "#151C2A");
    }
  }, [state.prefs]);

  const setPref = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    setState((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, [key]: value },
    }));
  };

  const resetReadingPrefs = () => {
    setState((prev) => ({
      ...prev,
      prefs: {
        ...prev.prefs,
        appZoom: 1,
        textSize: 1,
        lineHeight: 1.65,
        contrast: "normal",
        highlightLinks: false,
        reducedMotion: false,
      },
    }));
  };

  const signInDemo = (customProfile?: Partial<DemoProfile>) => {
    setState((prev) => ({
      ...prev,
      userMode: "demo",
      profile: { ...prev.profile, ...(customProfile || {}) },
    }));
  };

  const signOutToGuest = () => {
    setState((prev) => ({ ...prev, userMode: "guest" }));
  };

  const updateProfile = (patch: Partial<DemoProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const clearDemoProfile = () => {
    setState((prev) => ({
      ...prev,
      userMode: "guest",
      profile: DEFAULT_PROFILE,
    }));
  };

  const setTourOpen = (open: boolean) => {
    setState((prev) => ({ ...prev, tourOpen: open }));
  };

  const completeTour = () => {
    setState((prev) => ({ ...prev, tourOpen: false, tourCompleted: true }));
  };

  const markLessonStarted = (lessonId: string) => {
    setState((prev) => {
      if (prev.startedLessons.includes(lessonId)) return prev;
      return { ...prev, startedLessons: [...prev.startedLessons, lessonId] };
    });
  };

  const toggleSectionRead = (lessonId: string, sectionKey: string) => {
    setState((prev) => {
      const current = prev.sectionReads[lessonId] || [];
      const next = current.includes(sectionKey)
        ? current.filter((k) => k !== sectionKey)
        : [...current, sectionKey];
      const started = prev.startedLessons.includes(lessonId)
        ? prev.startedLessons
        : [...prev.startedLessons, lessonId];
      return {
        ...prev,
        startedLessons: started,
        sectionReads: { ...prev.sectionReads, [lessonId]: next },
      };
    });
  };

  const markLessonComplete = (lessonId: string) => {
    setState((prev) => ({
      ...prev,
      startedLessons: prev.startedLessons.includes(lessonId)
        ? prev.startedLessons
        : [...prev.startedLessons, lessonId],
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId],
    }));
  };

  const toggleSaveLesson = (lessonId: string) => {
    setState((prev) => {
      const exists = prev.savedLessons.includes(lessonId);
      return {
        ...prev,
        savedLessons: exists
          ? prev.savedLessons.filter((id) => id !== lessonId)
          : [...prev.savedLessons, lessonId],
      };
    });
  };

  const recordQuizAnswer = (lessonId: string, questionIndex: number, isCorrect: boolean) => {
    setState((prev) => {
      const prevLessonQuiz = prev.quizResults[lessonId] || {};
      const started = prev.startedLessons.includes(lessonId)
        ? prev.startedLessons
        : [...prev.startedLessons, lessonId];
      const currentReads = prev.sectionReads[lessonId] || [];
      const nextReads = currentReads.includes("test") ? currentReads : [...currentReads, "test"];
      return {
        ...prev,
        startedLessons: started,
        sectionReads: { ...prev.sectionReads, [lessonId]: nextReads },
        quizResults: {
          ...prev.quizResults,
          [lessonId]: { ...prevLessonQuiz, [questionIndex]: isCorrect },
        },
      };
    });
  };

  const resetLessonQuiz = (lessonId: string) => {
    setState((prev) => {
      const nextResults = { ...prev.quizResults };
      delete nextResults[lessonId];
      return { ...prev, quizResults: nextResults };
    });
  };

  const savePracticeEntry = (lessonId: string, entry: PracticeEntry) => {
    setState((prev) => {
      const started = prev.startedLessons.includes(lessonId)
        ? prev.startedLessons
        : [...prev.startedLessons, lessonId];
      const currentReads = prev.sectionReads[lessonId] || [];
      const nextReads = currentReads.includes("practice") ? currentReads : [...currentReads, "practice"];
      return {
        ...prev,
        startedLessons: started,
        sectionReads: { ...prev.sectionReads, [lessonId]: nextReads },
        practiceEntries: { ...prev.practiceEntries, [lessonId]: entry },
      };
    });
  };

  const toggleFocusDomain = (domain: DomainIconKey) => {
    setState((prev) => {
      const exists = prev.focusDomains.includes(domain);
      return {
        ...prev,
        focusDomains: exists
          ? prev.focusDomains.filter((d) => d !== domain)
          : [...prev.focusDomains, domain],
      };
    });
  };

  const setLearningGoal = (goal: string) => {
    setState((prev) => ({ ...prev, learningGoal: goal }));
  };

  const setAskMode = (mode: AskMode) => {
    setState((prev) => ({ ...prev, askMode: mode }));
  };

  const appendChatMessages = (messages: ChatMessage[]) => {
    setState((prev) => ({ ...prev, chatHistory: [...prev.chatHistory, ...messages] }));
  };

  const clearChatHistory = () => {
    setState((prev) => ({ ...prev, chatHistory: [] }));
  };

  return (
    <AppContext.Provider
      value={{
        state,
        setPref,
        resetReadingPrefs,
        signInDemo,
        signOutToGuest,
        updateProfile,
        clearDemoProfile,
        setTourOpen,
        completeTour,
        markLessonStarted,
        toggleSectionRead,
        markLessonComplete,
        toggleSaveLesson,
        recordQuizAnswer,
        resetLessonQuiz,
        savePracticeEntry,
        toggleFocusDomain,
        setLearningGoal,
        setAskMode,
        appendChatMessages,
        clearChatHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
