export type ConfidenceChoice =
  | "confident"
  | "somewhat"
  | "not-confident"
  | "curious"
  | "not-interested"
  | "not-sure";

export interface CareerExplorationInput {
  confidentAreas: string[];
  lessConfidentAreas: string[];
  curiousAreas: string[];
  enjoyedActivity: string;
  careerValue: string;
  educationStage: string;
  areaStatus: Record<string, ConfidenceChoice>;
}

export interface CareerAreaOption {
  id: string;
  labelEn: string;
  labelBn: string;
}

export const EXPLORATION_AREAS: CareerAreaOption[] = [
  { id: "communication", labelEn: "Speaking, explaining & writing", labelBn: "কথা বলা, বোঝানো ও লেখা" },
  { id: "people-care", labelEn: "Helping people, health & community", labelBn: "মানুষকে সাহায্য, স্বাস্থ্য ও সমাজসেবা" },
  { id: "numbers-logic", labelEn: "Numbers, budgeting & problem-solving", labelBn: "সংখ্যা, হিসাব ও সমস্যা সমাধান" },
  { id: "digital-tech", labelEn: "Computers, digital tools & media", labelBn: "কম্পিউটার, ডিজিটাল টুল ও মিডিয়া" },
  { id: "creative-design", labelEn: "Visual arts, storytelling & design", labelBn: "চিত্রকলা, গল্প বলা ও ডিজাইন" },
];

export interface CareerRecommendation {
  id: string;
  areaEn: string;
  areaBn: string;
  whyExploreEn: string;
  whyExploreBn: string;
  skillsUsedEn: string[];
  skillsUsedBn: string[];
  skillsToBuildEn: string[];
  skillsToBuildBn: string[];
  lessonIds: string[];
  nextStepEn: string;
  nextStepBn: string;
  questionsToAskEn: string[];
  questionsToAskBn: string[];
}

export function buildConfidenceAwareRecommendations(input: CareerExplorationInput): CareerRecommendation[] {
  const recs: CareerRecommendation[] = [];
  const wantsToGrow = (id: string) =>
    input.areaStatus[id] === "not-confident" || input.areaStatus[id] === "curious";

  if (
    input.areaStatus["people-care"] === "confident" ||
    input.areaStatus["people-care"] === "curious" ||
    input.careerValue === "helping"
  ) {
    recs.push({
      id: "community-health-edu",
      areaEn: "Community Health, Education & Coordination",
      areaBn: "কমিউনিটি স্বাস্থ্য, শিক্ষা ও সমন্বয়",
      whyExploreEn:
        "Connects empathy and direct human impact with practical communication — open to learners from any background.",
      whyExploreBn:
        "মানুষের সাথে কাজ করা, সহমর্মিতা ও বাস্তব যোগাযোগের সমন্বয় — যেকোনো শিক্ষাগত পটভূমি থেকেই অন্বেষণযোগ্য।",
      skillsUsedEn: ["Active listening", "Clear explanation", "Calm safety awareness"],
      skillsUsedBn: ["মনোযোগ দিয়ে শোনা", "সহজভাবে বোঝানো", "নিরাপত্তা সচেতনতা"],
      skillsToBuildEn: wantsToGrow("communication")
        ? ["Structured public speaking", "First-aid basics"]
        : ["Group facilitation", "Community planning"],
      skillsToBuildBn: wantsToGrow("communication")
        ? ["গুছিয়ে পাবলিক স্পিকিং", "প্রাথমিক চিকিৎসার মৌলিক জ্ঞান"]
        : ["দল পরিচালনা", "কমিউনিটি পরিকল্পনা"],
      lessonIds: ["first-aid-1", "public-speaking-1"],
      nextStepEn: "Complete the First Aid lesson, then practise explaining one safety step aloud in 60 seconds.",
      nextStepBn: "প্রাথমিক চিকিৎসা পাঠটি সম্পন্ন করুন এবং একটি ধাপ ৬০ সেকেন্ডে অন্যকে বোঝানোর অনুশীলন করুন।",
      questionsToAskEn: [
        "Do I enjoy supporting people directly in classrooms, clinics, or NGOs?",
        "Which local community organisations can I volunteer or observe for a day?",
      ],
      questionsToAskBn: [
        "আমি কি সরাসরি শ্রেণিকক্ষ, স্বাস্থ্যসেবা বা সামাজিক সংগঠনে মানুষের সাথে কাজ করতে স্বাচ্ছন্দ্য বোধ করি?",
        "কাছাকাছি কোন স্থানীয় প্রতিষ্ঠানে এক দিন পর্যবেক্ষণ বা স্বেচ্ছাসেবা করা যায়?",
      ],
    });
  }

  if (
    input.areaStatus["digital-tech"] === "confident" ||
    input.areaStatus["digital-tech"] === "curious" ||
    input.areaStatus["numbers-logic"] === "curious" ||
    input.careerValue === "research" ||
    input.careerValue === "building"
  ) {
    recs.push({
      id: "digital-ops-data",
      areaEn: "Digital Operations, ICT & Problem-Solving",
      areaBn: "ডিজিটাল অপারেশনস, আইসিটি ও সমস্যা সমাধান",
      whyExploreEn:
        "Even if you feel less confident with maths or tech today, structured practice builds these skills step by step.",
      whyExploreBn:
        "গণিত বা প্রযুক্তিতে এখনই আত্মবিশ্বাস কম থাকলেও, ধাপে ধাপে অনুশীলনের মাধ্যমে এই ক্ষেত্রে দক্ষ হওয়া সম্ভব।",
      skillsUsedEn: ["Step-by-step troubleshooting", "Digital awareness", "Everyday numeracy"],
      skillsUsedBn: ["ধাপে ধাপে সমস্যা সমাধান", "ডিজিটাল সচেতনতা", "দৈনন্দিন হিসাব"],
      skillsToBuildEn: ["Digital privacy & safety", "Practical percentages & budgeting"],
      skillsToBuildBn: ["ডিজিটাল গোপনীয়তা ও অধিকার", "ব্যবহারিক শতকরা ও বাজেট"],
      lessonIds: ["digital-rights-1", "math-foundations-1"],
      nextStepEn: "Explore Digital Rights and Everyday Numbers, then map one starter technical skill.",
      nextStepBn: "ডিজিটাল অধিকার ও দৈনন্দিন গণিত পাঠ দুটি পড়ুন এবং একটি প্রাথমিক কারিগরি দক্ষতা বেছে নিন।",
      questionsToAskEn: [
        "Do I prefer building tools, supporting users, or analysing information?",
        "What beginner-friendly computer skill can I practise 20 minutes a day?",
      ],
      questionsToAskBn: [
        "আমি কি টুল তৈরি করতে, ব্যবহারকারীদের সহায়তা করতে নাকি তথ্য বিশ্লেষণ করতে বেশি পছন্দ করি?",
        "প্রতিদিন ২০ মিনিট করে কোন মৌলিক কম্পিউটার দক্ষতা চর্চা করা যায়?",
      ],
    });
  }

  if (
    input.areaStatus["creative-design"] === "confident" ||
    input.areaStatus["creative-design"] === "curious" ||
    input.careerValue === "creativity"
  ) {
    recs.push({
      id: "creative-comms",
      areaEn: "Storytelling, Design & Public Communication",
      areaBn: "গল্প বলা, ডিজাইন ও যোগাযোগ মাধ্যম",
      whyExploreEn:
        "Blends creative expression with clear audience communication — valuable across media, education, and entrepreneurship.",
      whyExploreBn:
        "সৃজনশীল প্রকাশ ও স্পষ্ট যোগাযোগের সমন্বয় — যা মিডিয়া, শিক্ষা ও উদ্যোক্তা জীবনে কার্যকর।",
      skillsUsedEn: ["Narrative structure", "Audience empathy", "Visual/written clarity"],
      skillsUsedBn: ["গল্পের কাঠামো", "শ্রোতাকে বোঝা", "স্পষ্ট লেখা ও উপস্থাপনা"],
      skillsToBuildEn: ["Short story crafting", "Persuasive speaking (Ethos/Pathos/Logos)"],
      skillsToBuildBn: ["ছোট গল্প তৈরি", "যুক্তিপূর্ণ ও আকর্ষণীয় বক্তব্য"],
      lessonIds: ["creative-writing-1", "public-speaking-1"],
      nextStepEn: "Write a 4-sentence story in the Storytelling lesson and test it in Speech Coach.",
      nextStepBn: "গল্প বলা পাঠে ৪ বাক্যের একটি গল্প লিখুন এবং স্পিচ কোচে পরীক্ষা করুন।",
      questionsToAskEn: [
        "Do I enjoy writing, visual design, audio/video, or presenting ideas?",
        "What small portfolio piece could I create this month?",
      ],
      questionsToAskBn: [
        "আমি কি লেখা, ভিজ্যুয়াল ডিজাইন, অডিও/ভিডিও নাকি উপস্থাপনা করতে বেশি ভালোবাসি?",
        "এই মাসে ছোট কোন সৃজনশীল নমুনা (Portfolio) তৈরি করা যায়?",
      ],
    });
  }

  // Ensure at least 2 diverse exploratory paths
  if (recs.length === 0) {
    recs.push({
      id: "broad-discovery",
      areaEn: "Guided Multi-Interest Exploration",
      areaBn: "বহুমুখী আগ্রহ অন্বেষণ পথ",
      whyExploreEn:
        "Being unsure is completely normal. Sampling two contrasting skills helps you discover what feels engaging.",
      whyExploreBn:
        "এখনো নিশ্চিত না হওয়া একদমই স্বাভাবিক। দুটি ভিন্ন ধরনের দক্ষতা চর্চা করলে নিজের পছন্দ বোঝা সহজ হয়।",
      skillsUsedEn: ["Self-reflection", "Curiosity", "Communication"],
      skillsUsedBn: ["আত্ম-প্রতিফলন", "কৌতূহল", "যোগাযোগ"],
      skillsToBuildEn: ["3-lens career mapping", "Everyday communication"],
      skillsToBuildBn: ["৩-দৃষ্টিকোণ ক্যারিয়ার মানচিত্র", "দৈনন্দিন যোগাযোগ"],
      lessonIds: ["career-discovery-1", "public-speaking-1"],
      nextStepEn: "Start with Career Discovery: Mapping Your Interests and complete the 3-lens reflection.",
      nextStepBn: "ক্যারিয়ার অন্বেষণ পাঠটি দিয়ে শুরু করুন এবং ৩-দৃষ্টিকোণ অনুশীলনটি সম্পন্ন করুন।",
      questionsToAskEn: [
        "Which school or everyday tasks feel energising rather than draining?",
        "Who in my family or community works in a role I would like to ask about?",
      ],
      questionsToAskBn: [
        "কোন কাজগুলো করলে ক্লান্তির বদলে আগ্রহ বাড়ে?",
        "পরিচিত কার কাছ থেকে তাঁর কাজের অভিজ্ঞতা সম্পর্কে জেনে নেওয়া যায়?",
      ],
    });
  }

  return recs.slice(0, 3);
}
