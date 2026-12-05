import { DomainIconKey } from "../components/icons/DomainIcons";

export interface LearningPathItem {
  id: string;
  domain: DomainIconKey;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  stepsEn: string[];
  stepsBn: string[];
  lessonId: string;
  companionAction?: {
    labelEn: string;
    labelBn: string;
    route: string;
  };
  accent: "stardust" | "gold" | "heavenly";
}

export const LEARNING_PATHS: LearningPathItem[] = [
  {
    id: "path-speaking",
    domain: "career",
    titleEn: "Public Speaking & Communication",
    titleBn: "পাবলিক স্পিকিং ও যোগাযোগ",
    descEn: "Structure a clear talk, master ethos/pathos/logos, and practise with Speech Coach.",
    descBn: "স্পষ্ট বক্তব্যের কাঠামো তৈরি করুন, ইথোস/পাথোস/লোগোস শিখুন এবং স্পিচ কোচে অনুশীলন করুন।",
    stepsEn: ["Lesson: Finding Your Voice", "Rhetoric & Organization", "Speech Coach Planner & Review"],
    stepsBn: ["পাঠ: নিজের কণ্ঠ খুঁজে পাওয়া", "যুক্তি ও কাঠামো শিক্ষা", "স্পিচ কোচ পরিকল্পনা ও পর্যালোচনা"],
    lessonId: "public-speaking-1",
    companionAction: {
      labelEn: "Open Speech Coach",
      labelBn: "স্পিচ কোচ খুলুন",
      route: "/ask?tab=speech",
    },
    accent: "stardust",
  },
  {
    id: "path-first-aid",
    domain: "life",
    titleEn: "First Aid & Emergency Response",
    titleBn: "প্রাথমিক চিকিৎসা ও জরুরি প্রস্তুতি",
    descEn: "Master safe 5-step minor wound hygiene, spot warning signs early, and verify understanding.",
    descBn: "৫ ধাপের নিরাপদ ক্ষত পরিচর্যা শিখুন, সংক্রমণের লক্ষণ চিনুন এবং কুইজের মাধ্যমে যাচাই করুন।",
    stepsEn: ["Lesson: Minor Cuts & Wounds", "Household Kit Checklist", "Understanding Check Quiz"],
    stepsBn: ["পাঠ: ছোট কাটাছেঁড়ার যত্ন", "ঘরোয়া বক্স তালিকা", "জ্ঞান যাচাই কুইজ"],
    lessonId: "first-aid-1",
    companionAction: {
      labelEn: "Ask First Aid Questions",
      labelBn: "প্রাথমিক চিকিৎসা নিয়ে প্রশ্ন",
      route: "/ask?lesson=first-aid-1",
    },
    accent: "gold",
  },
  {
    id: "path-career",
    domain: "career",
    titleEn: "Career Discovery & Guidance",
    titleBn: "ক্যারিয়ার অন্বেষণ ও দিকনির্দেশনা",
    descEn: "Explore interests, confidence levels, and academic & career pathways.",
    descBn: "আগ্রহ, আত্মবিশ্বাস এবং একাডেমিক ও ক্যারিয়ারের সম্ভাব্য খাতসমূহ অন্বেষণ করুন।",
    stepsEn: ["Lesson: Mapping Interests", "Career Counselor Exploration", "Academic Explorer"],
    stepsBn: ["পাঠ: আগ্রহের মানচিত্র", "ক্যারিয়ার কাউন্সেলর নির্দেশিকা", "একাডেমিক এক্সপ্লোরার"],
    lessonId: "career-discovery-1",
    companionAction: {
      labelEn: "Try Career Counselor",
      labelBn: "ক্যারিয়ার কাউন্সেলর দেখুন",
      route: "/ask?tab=career",
    },
    accent: "heavenly",
  },
  {
    id: "path-mental-health",
    domain: "mental-health",
    titleEn: "Emotional Well-being & Support Awareness",
    titleBn: "মানসিক সুস্থতা ও সহায়তা সচেতনতা",
    descEn: "Understand stress and overwhelm, practise healthy boundaries, and learn how to seek or offer supportive listening.",
    descBn: "মানসিক চাপ ও অস্থিরতা বুঝুন, সুস্থ সীমারেখা তৈরি করুন এবং কখন বিশ্বস্ত মানুষের সহায়তা নেবেন তা জানুন।",
    stepsEn: ["Lesson: Stress & Emotional Regulation", "Boundaries & Sleep Habits", "Knowing When to Seek Support"],
    stepsBn: ["পাঠ: চাপ ও আবেগ নিয়ন্ত্রণ", "সুস্থ সীমারেখা ও ঘুমের রুটিন", "সহায়তা নেওয়ার উপায়"],
    lessonId: "mental-health-1",
    companionAction: {
      labelEn: "Explore Well-being Lesson 2",
      labelBn: "দ্বিতীয় পাঠ দেখুন",
      route: "/learn/mental-health-2",
    },
    accent: "stardust",
  },
];
