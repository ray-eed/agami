import { LessonItem } from "./lessons";

export type AskMode = "Ask" | "Explain" | "Practise" | "Guide";

export interface SuggestedPrompt {
  mode: AskMode;
  en: string;
  bn: string;
}

export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    mode: "Ask",
    en: "How do I stay calm in the first 10 seconds of a presentation?",
    bn: "উপস্থাপনার প্রথম ১০ সেকেন্ডে নিজেকে শান্ত রাখব কীভাবে?",
  },
  {
    mode: "Explain",
    en: "Explain why clean water is better than blowing on a minor cut.",
    bn: "ছোট ক্ষতে ফুঁ দেওয়ার বদলে পরিষ্কার পানি কেন ভালো তা সহজভাবে বুঝিয়ে দিন।",
  },
  {
    mode: "Practise",
    en: "Give me a 2-minute practice scenario for speaking clearly.",
    bn: "স্পষ্টভাবে কথা বলার জন্য আমাকে ২ মিনিটের একটি অনুশীলন দিন।",
  },
  {
    mode: "Guide",
    en: "Where should I start if I am unsure about my future career?",
    bn: "ভবিষ্যৎ ক্যারিয়ার নিয়ে অনিশ্চিত থাকলে আমি কোথা থেকে শুরু করব?",
  },
  {
    mode: "Ask",
    en: "How can I manage everyday study stress in a healthy way?",
    bn: "পড়াশোনার দৈনন্দিন মানসিক চাপ সুস্থভাবে সামলাব কীভাবে?",
  },
];

export interface DemoReplyOutput {
  text: string;
  isSafetyNotice?: boolean;
}

export function isDistressQuery(text: string): boolean {
  const q = text.toLowerCase();
  return /suicid|self-harm|self harm|kill myself|end my life|want to die|hopeless|crisis|আত্মহত্যা|মরে যেতে|বাঁচতে চাই না|নিজের ক্ষতি|অসহায়/.test(
    q
  );
}

export function generateDemoReply(
  mode: AskMode,
  userText: string,
  lesson: LessonItem | undefined,
  lang: "en" | "bn"
): DemoReplyOutput {
  const q = userText.toLowerCase();
  const isBn = lang === "bn";

  if (isDistressQuery(userText)) {
    return {
      isSafetyNotice: true,
      text: isBn
        ? "আপনি বা আপনার পরিচিত কেউ যদি এখন গভীর মানসিক কষ্টে থাকেন বা নিজেকে অনিরাপদ মনে করেন, তবে অনুগ্রহ করে একা থাকবেন না। এখনই কাছের একজন বিশ্বস্ত মানুষ (পরিবারের সদস্য, বন্ধু, শিক্ষক), একজন চিকিৎসক, অথবা আপনার এলাকার যাচাইকৃত জরুরি স্বাস্থ্যসেবায় যোগাযোগ করুন। আগামী একটি শিক্ষামূলক প্রোটোটাইপ মাত্র — এটি জরুরি সেবা বা পেশাদার মানসিক স্বাস্থ্য সহায়তার বিকল্প নয়।"
        : "If you or someone near you is in severe distress or feels unsafe right now, please do not carry this alone. Reach out immediately to a trusted person nearby (a family member, friend, or teacher), a qualified doctor, or verified local emergency/health services in your area. Agami is an educational prototype and cannot provide crisis intervention or clinical care.",
    };
  }

  // Topic-aware honest demonstration logic
  const isFirstAid =
    lesson?.id === "first-aid-1" ||
    q.includes("cut") ||
    q.includes("wound") ||
    q.includes("bleed") ||
    q.includes("first aid") ||
    q.includes("ক্ষত") ||
    q.includes("কাটা") ||
    q.includes("চিকিৎসা");

  const isSpeaking =
    lesson?.id === "public-speaking-1" ||
    q.includes("speak") ||
    q.includes("nervous") ||
    q.includes("presentation") ||
    q.includes("speech") ||
    q.includes("বক্তব্য") ||
    q.includes("উপস্থাপনা");

  const isCareer =
    lesson?.id === "career-discovery-1" ||
    q.includes("career") ||
    q.includes("job") ||
    q.includes("interest") ||
    q.includes("ক্যারিয়ার") ||
    q.includes("পেশা");

  const isMentalHealth =
    lesson?.domain === "mental-health" ||
    q.includes("stress") ||
    q.includes("anxiety") ||
    q.includes("burnout") ||
    q.includes("overwhelm") ||
    q.includes("sleep") ||
    q.includes("মানসিক") ||
    q.includes("চাপ") ||
    q.includes("ঘুম") ||
    q.includes("অস্থির");

  if (mode === "Explain") {
    if (isMentalHealth) {
      return {
        text: isBn
          ? "[ডেমো ব্যাখ্যা] মানসিক চাপকে একটি সতর্কতা ঘণ্টার মতো ভাবতে পারেন: শরীর ও মন জানায় যে কাজের চাপ বা ক্লান্তি বেড়েছে। ধীর শ্বাস নেওয়া, স্ক্রিন বিরতি ও বিশ্বস্ত কারও সাথে কথা বলা সাধারণ চাপ কমাতে সাহায্য করে — তবে দীর্ঘস্থায়ী কষ্টের জন্য চিকিৎসক বা কাউন্সেলরের পরামর্শ নেওয়া সবচেয়ে নিরাপদ।"
          : "[Demo — Explain] Think of everyday stress as an early signal rather than a flaw: it tells you your mind or body needs rest, clarity, or support. Gentle habits help daily tension, while persistent overwhelm is best discussed with a qualified healthcare or counselling professional.",
      };
    }
    if (isFirstAid) {
      return {
        text: isBn
          ? "[ডেমো ব্যাখ্যা] কল্পনা করুন আপনার হাতের ত্বক একটি প্রতিরক্ষা দেয়াল। ছোট ক্ষত হলে দেয়ালে সামান্য ফাঁক তৈরি হয়। ফুঁ দিলে মুখের জীবাণু সরাসরি সেখানে ঢুকে যায়, কিন্তু পরিষ্কার প্রবহমান পানি ধুলা ও জীবাণু ধুয়ে দেয়াস্বরূপ পথ পরিষ্কার করে। গভীর ক্ষত বা বেশি রক্তপাত হলে অবশ্যই চিকিৎসকের কাছে যেতে হবে।"
          : "[Demo — Explain] Think of skin as a protective shield. A minor cut creates a small opening: blowing on it sends bacteria from your mouth into that opening, whereas clean running water gently flushes debris away without irritating tissue. For deep cuts or heavy bleeding, always seek real medical care.",
      };
    }
    if (isSpeaking) {
      return {
        text: isBn
          ? "[ডেমো ব্যাখ্যা] একটি ভালো ৬০ সেকেন্ডের বক্তব্যকে ৩ বগির ট্রেনের মতো ভাবুন: প্রথম বগি হলো শ্রোতার মনোযোগ আকর্ষণ, মাঝের বগিতে মাত্র ২-৩টি মূল কথা, আর শেষ বগি হলো স্পষ্ট উপসংহার। সব তথ্য একসাথে বলার চেষ্টা করলে শ্রোতারা হারিয়ে যান।"
          : "[Demo — Explain] Picture a clear talk like a three-part bridge: Opening (why it matters to listeners), Body (at most 2–3 distinct ideas), and Closing (one takeaway). Trying to pack ten ideas into one minute overwhelms listeners; pausing between points gives them time to absorb.",
      };
    }
    if (isCareer) {
      return {
        text: isBn
          ? "[ডেমো ব্যাখ্যা] ক্যারিয়ার ঠিক করা মানে সারাজীবনের জন্য একটি চুক্তিতে সই করা নয়। এটি বরং কম্পাসের মতো: আগ্রহ আপনাকে দিক দেখায়, দক্ষতা চলার গতি দেয়, আর মূল্যবোধ বোঝায় কেন আপনি ওই পথে হাঁটছেন।"
          : "[Demo — Explain] Career discovery is less like signing a lifetime contract and more like reading a compass: interests show direction, strengths show what feels natural to build on, and values tell you why a path feels worthwhile.",
      };
    }
    return {
      text: isBn
        ? `[ডেমো ব্যাখ্যা] "${userText}" বিষয়টি সহজভাবে বুঝতে হলে একে ছোট ছোট অংশে ভাগ করুন — এটি কী, কেন দৈনন্দিন জীবনে দরকার এবং একটি বাস্তব উদাহরণ। চাইলে মূল পাঠের পাতা থেকে ধাপগুলো দেখে নিতে পারেন।`
        : `[Demo — Explain] A simpler way to look at "${userText}" is through three questions: What problem does it solve? What is one everyday example? And what single small step can you try today?`,
    };
  }

  if (mode === "Practise") {
    if (isMentalHealth) {
      return {
        text: isBn
          ? "[ডেমো অনুশীলন] ৬০ সেকেন্ডের শান্ত অনুশীলন: চোখ কিছুটা শিথিল করে ৪ সেকেন্ড ধরে শ্বাস নিন, ৪ সেকেন্ড ধরে রাখুন এবং ৬ সেকেন্ডে ধীরে ছাড়ুন। এরপর আপনার আজকের সবচেয়ে ছোট একটি করণীয় লিখে রাখুন।"
          : "[Demo — Practise] Try this 60-second grounding pause: inhale calmly for 4 seconds, pause gently, and exhale for 6 seconds. Then write down just one small, manageable next step for today.",
      };
    }
    if (isSpeaking) {
      return {
        text: isBn
          ? "[ডেমো অনুশীলন] ৬০ সেকেন্ডের অনুশীলন: আপনার পছন্দের একটি বিষয় নিন এবং এই ৩টি বাক্য জোরে বলুন — (১) 'আজ আমি যে বিষয়টি বলতে চাই তা হলো...', (২) 'এর দুটি মূল দিক হলো...', (৩) 'সবশেষে মনে রাখার বিষয় হলো...'। এরপর আপনার খসড়া 'স্পিচ কোচ' ট্যাবে পরীক্ষা করে দেখতে পারেন।"
          : "[Demo — Practise] Try this 60-second drill aloud: Pick any skill you know and say: (1) 'The main thing to know about ___ is...', (2) 'Two practical examples are...', (3) 'If you remember one thing, remember...'. You can also paste your draft into the Speech Coach tab.",
      };
    }
    if (isFirstAid) {
      return {
        text: isBn
          ? "[ডেমো অনুশীলন] পরিস্থিতি: রান্নাঘরে কারও আঙুল সামান্য কেটে গেছে। কোনো উপকরণ ধরার আগে সবার প্রথম দুইটি কাজ কী করবেন তা মনে মনে ক্রমানুসারে বলুন (উত্তর: সাবান দিয়ে হাত ধোয়া, তারপর পরিষ্কার কাপড়ে হালকা চাপ দেওয়া)।"
          : "[Demo — Practise] Quick scenario: Someone nicks a finger while chopping vegetables at home. Name the first two actions in order before reaching for a bandage. (Check: 1. Wash hands with soap and water, 2. Apply gentle pressure with a clean cloth.)",
      };
    }
    return {
      text: isBn
        ? "[ডেমো অনুশীলন] বিষয়টি আপনার একজন বন্ধুকে সহজ দুটি বাক্যে বোঝানোর মতো করে লিখে দেখুন। জটিল শব্দ বাদ দিয়ে একটি বাস্তব উদাহরণ যুক্ত করুন।"
        : "[Demo — Practise] Try explaining this idea in two plain sentences as if teaching a neighbour or younger sibling, then add one real-life example.",
    };
  }

  if (mode === "Guide") {
    if (isMentalHealth) {
      return {
        text: isBn
          ? "[ডেমো দিকনির্দেশনা] মানসিক সুস্থতা বিভাগে 'মানসিক চাপ, অস্থিরতা ও আবেগ নিয়ন্ত্রণ বোঝা' এবং 'সুস্থ সীমারেখা ও ঘুমের রুটিন' পাঠ দুটি দেখতে পারেন। প্রয়োজন হলে কোনো বিশ্বস্ত ব্যক্তি বা চিকিৎসকের পরামর্শ নিন।"
          : "[Demo — Guide] Visit the Mental Health & Well-being domain in Explore to read 'Understanding Stress, Overwhelm & Emotional Regulation' and 'Healthy Boundaries, Sleep Routines & Supporting a Friend'.",
      };
    }
    if (isCareer) {
      return {
        text: isBn
          ? "[ডেমো দিকনির্দেশনা] প্রথমে 'ক্যারিয়ার অন্বেষণ: আপনার আগ্রহ ও শক্তির মানচিত্র' পাঠটি পড়ুন, তারপর উপরের 'ক্যারিয়ার কাউন্সেলর' ট্যাবে গিয়ে আপনার আগ্রহ, শক্তি ও মূল্যবোধের ভিত্তিতে সম্ভাব্য পেশাগত পথ ও পরবর্তী পদক্ষেপ দেখে নিন।"
          : "[Demo — Guide] Start with the lesson 'Career Discovery: Mapping Your Interests', complete the 3-lens reflection, and then try the Career Counselor tab above to explore potential pathways, relevant skills, and starter steps.",
      };
    }
    if (isFirstAid) {
      return {
        text: isBn
          ? "[ডেমো দিকনির্দেশনা] নিরাপদ অনুশীলনের জন্য 'প্রাথমিক চিকিৎসা: ছোট কাটাছেঁড়া ও ক্ষতের যত্ন' পাঠটি অনুসরণ করুন এবং শেষে দেওয়া ২ প্রশ্নের কুইজ দিয়ে আপনার বোঝাপড়া যাচাই করুন।"
          : "[Demo — Guide] Open 'First Aid: Treating Minor Cuts and Wounds' in the Life Essentials & Safety domain, walk through the 5-step sequence, and complete the understanding check at the bottom.",
      };
    }
    return {
      text: isBn
        ? "[ডেমো দিকনির্দেশনা] আপনি এক্সপ্লোর পাতায় গিয়ে 'জীবনের মৌলিক ও নিরাপত্তা দক্ষতা', 'মানসিক স্বাস্থ্য ও সুস্থতা' বা অন্য ক্ষেত্রগুলো থেকে আপনার উপযোগী পাঠ খুঁজে নিতে পারেন।"
        : "[Demo — Guide] Visit Explore to browse all six domains — including Mental Health & Well-being — or start with a flagship journey.",
    };
  }

  // Default: Ask mode
  if (isMentalHealth) {
    return {
      text: isBn
        ? "[ডেমো উত্তর — Ask] মানসিক চাপ ও আবেগ নিয়ে সচেতন থাকা খুবই স্বাভাবিক ও গুরুত্বপূর্ণ। সাধারণ শিক্ষামূলক ধারণা পেতে আমাদের মানসিক স্বাস্থ্য পাঠগুলো পড়তে পারেন — তবে মনে রাখবেন, আগামী কোনো চিকিৎসক বা থেরাপিস্ট নয়; দীর্ঘস্থায়ী কষ্টের জন্য যোগ্য পেশাদারের সহায়তা নিন।"
        : "[Demo — Ask] Paying attention to stress and emotional well-being is healthy and normal. Agami offers educational awareness on coping habits and boundaries, but it never diagnoses or replaces a qualified doctor or counsellor.",
    };
  }
  if (isFirstAid) {
    return {
      text: isBn
        ? "[ডেমো উত্তর — Ask] ছোট কাটাছেঁড়ার ক্ষেত্রে পরিষ্কার হাত, পরিষ্কার কাপড়ে সরাসরি চাপ, পরিষ্কার পানি দিয়ে ধোয়া এবং পরিষ্কার ব্যান্ডেজ সবচেয়ে নিরাপদ। মনে রাখবেন: এটি কেবল সাধারণ শিক্ষামূলক তথ্য; গভীর ক্ষত, না থামা রক্তপাত বা সংক্রমণের লক্ষণে অবশ্যই চিকিৎসকের সহায়তা নিন।"
        : "[Demo — Ask] For minor shallow cuts, washing hands first, applying gentle pressure with a clean cloth, rinsing with clean water, and using a clean dressing is standard guidance. Note: This is educational information only — seek qualified medical care for deep wounds, persistent bleeding, or signs of infection.",
    };
  }
  if (isSpeaking) {
    return {
      text: isBn
        ? "[ডেমো উত্তর — Ask] বক্তব্যের প্রথম ১০ সেকেন্ডে স্বাভাবিক শ্বাস নিন, এক মুহূর্ত নীরব থেকে প্রথম বাক্যটি ধীরগতিতে বলুন। সব শব্দ মুখস্থ করার বদলে মূল ৩টি পয়েন্ট মনে রাখলে আত্মবিশ্বাস বাড়ে।"
        : "[Demo — Ask] During the first 10 seconds of a talk, pause for one steady breath, look at one friendly face or point in the room, and deliver your opening sentence slightly slower than your normal pace. Focusing on 2–3 core points rather than memorising every word keeps you steady.",
    };
  }
  if (isCareer) {
    return {
      text: isBn
        ? "[ডেমো উত্তর — Ask] শুরুতে একটিমাত্র চাকরির নাম খোঁজার বদলে ৩টি বিষয় লিখুন: কী করতে ভালো লাগে, কোন কাজে অন্যরা আপনার সাহায্য চায় এবং কেমন প্রভাব রাখতে চান। এরপর 'ক্যারিয়ার অন্বেষণ' পাঠ ও ক্যারিয়ার কাউন্সেলর প্রোটোটাইপ ব্যবহার করুন।"
        : "[Demo — Ask] Instead of forcing a single job title right away, start by listing what pulls your curiosity, what people ask your help with, and what kind of impact matters to you. Then explore ideas in the Career Discovery lesson and Career Counselor tab.",
    };
  }

  return {
    text: isBn
      ? `[ডেমো উত্তর — Ask] "${userText}" সম্পর্কে ভালো প্রশ্ন করেছেন। প্রোটোটাইপ হিসেবে আমি পূর্বলিখিত শিক্ষামূলক নির্দেশনা শেয়ার করতে পারি — চিকিৎসা, আইন বা জরুরি অবস্থায় সর্বদা সংশ্লিষ্ট বিশেষজ্ঞের পরামর্শ নেবেন।`
      : `[Demo — Ask] That is a thoughtful question about "${userText}". In this static prototype, I provide pre-written educational guidance rather than live AI reasoning — and for medical, legal, or emergency decisions, always consult a qualified professional.`,
  };
}

export interface SpeechAnalysisResult {
  wordCount: number;
  estimatedSeconds: number;
  sentenceCount: number;
  fillerHits: { word: string; count: number }[];
  hasClearOpening: boolean;
  hasClearClosing: boolean;
  suggestions: string[];
}

const FILLER_WORDS = ["um", "uh", "like", "basically", "actually", "literally", "kind of", "sort of", "you know"];

export function analyzeSpeechDraft(text: string): SpeechAnalysisResult {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/) : [];
  const wordCount = words.length;
  // ~130 words per minute is comfortable conversational speaking pace
  const estimatedSeconds = Math.round((wordCount / 130) * 60);
  const sentences = trimmed
    ? trimmed
        .split(/[.!?।]+/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const lower = trimmed.toLowerCase();
  const fillerHits: { word: string; count: number }[] = [];
  for (const filler of FILLER_WORDS) {
    const escaped = filler.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matches = lower.match(new RegExp(`\\b${escaped}\\b`, "g"));
    if (matches && matches.length > 0) {
      fillerHits.push({ word: filler, count: matches.length });
    }
  }

  const hasClearOpening = sentences.length >= 1 && sentences[0].split(/\s+/).length >= 4;
  const hasClearClosing = sentences.length >= 3;

  const suggestions: string[] = [];
  if (wordCount < 35) {
    suggestions.push("Your draft is quite brief. Aim for roughly 60–130 words for a 30–60 second spoken message.");
  } else if (wordCount > 180) {
    suggestions.push("At ~130 words/minute, this may run longer than 80 seconds. Consider tightening to 2–3 core points.");
  } else {
    suggestions.push("Good length for a focused 30–75 second talk at a calm pace.");
  }

  if (sentences.length < 3) {
    suggestions.push("Try breaking your draft into at least 3 sentences: opening, 1–2 main points, and a closing takeaway.");
  }
  if (fillerHits.length > 0) {
    suggestions.push(
      `Notice filler phrases (${fillerHits.map((f) => `"${f.word}"`).join(", ")}). Replacing them with a brief pause makes delivery clearer.`
    );
  } else if (wordCount > 0) {
    suggestions.push("No common English filler phrases detected in your written draft.");
  }

  return {
    wordCount,
    estimatedSeconds,
    sentenceCount: sentences.length,
    fillerHits,
    hasClearOpening,
    hasClearClosing,
    suggestions,
  };
}

export interface CareerSuggestion {
  area: string;
  whyFit: string;
  starterSkills: string[];
  recommendedLessonId: string;
}

export function matchCareerDirections(
  interest: string,
  strength: string,
  value: string
): CareerSuggestion[] {
  const results: CareerSuggestion[] = [];

  if (interest === "tech" || strength === "problem-solving") {
    results.push({
      area: "ICT Support, Software & Digital Operations",
      whyFit: "Matches curiosity about technology and structured problem-solving.",
      starterSkills: ["Computer & network fundamentals", "Clear troubleshooting communication", "Everyday cybersecurity"],
      recommendedLessonId: "digital-rights-1",
    });
  }
  if (interest === "people" || value === "helping" || strength === "communication") {
    results.push({
      area: "Community Health, Education & Coordination",
      whyFit: "Aligns with working directly with people, clear communication, and service impact.",
      starterSkills: ["Structured public speaking", "First-aid & safety awareness", "Active listening & planning"],
      recommendedLessonId: "public-speaking-1",
    });
  }
  if (interest === "creative" || strength === "storytelling") {
    results.push({
      area: "Content Creation, Design & Communications",
      whyFit: "Builds on narrative clarity, visual or written expression, and audience empathy.",
      starterSkills: ["Story structure & editing", "Presentation clarity", "Digital rights & attribution"],
      recommendedLessonId: "creative-writing-1",
    });
  }
  if (interest === "practical" || value === "building") {
    results.push({
      area: "Technical Trades, Operations & Small Enterprise",
      whyFit: "Connects hands-on building or organising with tangible everyday outcomes.",
      starterSkills: ["Practical budgeting & pricing", "Workplace safety basics", "Customer communication"],
      recommendedLessonId: "math-foundations-1",
    });
  }

  if (results.length === 0) {
    results.push({
      area: "Project Coordination & Applied Communication",
      whyFit: "A versatile starting direction combining planning, everyday numeracy, and teamwork.",
      starterSkills: ["Structured speaking", "Everyday budgeting", "Career reflection"],
      recommendedLessonId: "career-discovery-1",
    });
  }

  return results.slice(0, 2);
}
