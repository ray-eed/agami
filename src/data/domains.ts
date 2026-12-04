import { DomainIconKey } from "../components/icons/DomainIcons";

export interface DomainItem {
  id: DomainIconKey;
  nameEn: string;
  nameBn: string;
  descEn: string;
  descBn: string;
  topicsEn: string[];
  topicsBn: string[];
  accent: "stardust" | "gold" | "heavenly" | "lilac" | "midnight";
  featured?: boolean;
}

export const DOMAINS: DomainItem[] = [
  {
    id: "life",
    nameEn: "Life Essentials & Safety",
    nameBn: "জীবনের মৌলিক ও নিরাপত্তা দক্ষতা",
    descEn:
      "Practical everyday readiness — from first aid and fire safety to disaster preparedness, financial habits, and cyber safety.",
    descBn:
      "প্রাথমিক চিকিৎসা, অগ্নি-নিরাপত্তা, দুর্যোগ প্রস্তুতি, আর্থিক সচেতনতা ও সাইবার নিরাপত্তার ব্যবহারিক দক্ষতা।",
    topicsEn: ["First aid", "CPR awareness", "Fire safety", "Financial literacy", "Cyber safety"],
    topicsBn: ["প্রাথমিক চিকিৎসা", "অগ্নি নিরাপত্তা", "আর্থিক সচেতনতা", "সাইবার নিরাপত্তা"],
    accent: "stardust",
    featured: true,
  },
  {
    id: "mental-health",
    nameEn: "Mental Health & Well-being",
    nameBn: "মানসিক স্বাস্থ্য ও সুস্থতা",
    descEn:
      "Educational awareness on stress, emotional regulation, healthy boundaries, sleep habits, supporting a friend, and knowing when to seek trusted help.",
    descBn:
      "মানসিক চাপ, আবেগীয় সচেতনতা, সুস্থ সীমারেখা, ঘুমের রুটিন, বন্ধুকে সহায়তা করা ও কখন পেশাদার সাহায্য নেওয়া উচিত তা বোঝার শিক্ষামূলক পাঠ।",
    topicsEn: ["Stress & burnout", "Emotional awareness", "Boundaries", "Sleep & routines", "Seeking support"],
    topicsBn: ["মানসিক চাপ", "আবেগ সচেতনতা", "সুস্থ সীমারেখা", "ঘুম ও রুটিন", "সহায়তা চাওয়া"],
    accent: "lilac",
    featured: true,
  },
  {
    id: "career",
    nameEn: "Career & Global Readiness",
    nameBn: "ক্যারিয়ার ও বৈশ্বিক প্রস্তুতি",
    descEn:
      "Build confidence for study and work through career exploration, public speaking, professional communication, languages, and ICT.",
    descBn:
      "ক্যারিয়ার অন্বেষণ, পাবলিক স্পিকিং, পেশাদার যোগাযোগ, ভাষা ও আইসিটি দক্ষতার মাধ্যমে কর্মজীবনের প্রস্তুতি।",
    topicsEn: ["Public speaking", "Career discovery", "Communication", "ICT & languages"],
    topicsBn: ["পাবলিক স্পিকিং", "ক্যারিয়ার অন্বেষণ", "পেশাদার যোগাযোগ", "আইসিটি"],
    accent: "gold",
    featured: true,
  },
  {
    id: "society",
    nameEn: "Society, Rights & Awareness",
    nameBn: "সমাজ, অধিকার ও সচেতনতা",
    descEn:
      "Understand fundamental rights, civic responsibilities, digital rights, sustainability, culture, and inclusion.",
    descBn: "মৌলিক অধিকার, নাগরিক দায়িত্ব, ডিজিটাল অধিকার, টেকসই উন্নয়ন ও সাংস্কৃতিক বৈচিত্র্য সম্পর্কে ধারণা।",
    topicsEn: ["Civic responsibility", "Digital rights", "Sustainability", "Diversity"],
    topicsBn: ["নাগরিক দায়িত্ব", "ডিজিটাল অধিকার", "পরিবেশ ও টেকসইতা"],
    accent: "heavenly",
  },
  {
    id: "creativity",
    nameEn: "Creativity & Personal Growth",
    nameBn: "সৃজনশীলতা ও ব্যক্তিগত বিকাশ",
    descEn:
      "Grow your voice and thinking through storytelling, creative writing, critical thinking, confidence, and problem-solving.",
    descBn: "গল্প বলা, সৃজনশীল লেখালেখি, সমালোচনামূলক চিন্তা, আত্মবিশ্বাস ও সমস্যা সমাধানের দক্ষতা।",
    topicsEn: ["Storytelling", "Critical thinking", "Problem-solving", "Confidence"],
    topicsBn: ["গল্প বলা", "সমালোচনামূলক চিন্তা", "সমস্যা সমাধান"],
    accent: "stardust",
  },
  {
    id: "academic",
    nameEn: "Academic & Knowledge Foundations",
    nameBn: "একাডেমিক ও মৌলিক জ্ঞান",
    descEn:
      "Strengthen core thinking in everyday mathematics, science literacy, languages, computer fundamentals, and general knowledge.",
    descBn: "দৈনন্দিন গণিত, বিজ্ঞানমনস্কতা, ভাষা, কম্পিউটারের মৌলিক বিষয় ও সাধারণ জ্ঞানের দৃঢ় ভিত্তি।",
    topicsEn: ["Everyday maths", "Science literacy", "Computer basics", "Languages"],
    topicsBn: ["দৈনন্দিন গণিত", "বিজ্ঞান", "কম্পিউটার মৌলিক"],
    accent: "midnight",
  },
];

export function getDomainById(id: string): DomainItem | undefined {
  return DOMAINS.find((d) => d.id === id);
}
