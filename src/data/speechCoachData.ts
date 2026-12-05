export type SpeechPurpose = "class" | "public" | "debate" | "interview" | "pitch" | "other";
export type OrgPatternId = "chronological" | "topical" | "problem-solution" | "cause-effect" | "compare-contrast";

export interface RhetoricAppeal {
  id: "ethos" | "pathos" | "logos";
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  howEn: string[];
  howBn: string[];
  guardrailEn: string;
  guardrailBn: string;
}

export const RHETORIC_APPEALS: RhetoricAppeal[] = [
  {
    id: "ethos",
    titleEn: "Ethos — Credibility & Trust",
    titleBn: "ইথোস — বিশ্বাসযোগ্যতা ও আস্থা",
    summaryEn: "Helps listeners see why your perspective is careful, honest, and worth hearing.",
    summaryBn: "শ্রোতাদের বুঝতে সাহায্য করে কেন আপনার কথা মনোযোগ ও আস্থার যোগ্য।",
    howEn: [
      "Share genuine context: what you studied, observed, or practised firsthand.",
      "Cite reliable sources accurately and acknowledge limits or counter-views fairly.",
    ],
    howBn: [
      "নিজের প্রকৃত অভিজ্ঞতা, পড়াশোনা বা পর্যবেক্ষণ সৎভাবে উল্লেখ করুন।",
      "নির্ভরযোগ্য তথ্যসূত্র ব্যবহার করুন এবং ভিন্ন মতামতকেও সম্মানজনকভাবে বিবেচনা করুন।",
    ],
    guardrailEn: "Never invent credentials, titles, personal stories, or fake sources.",
    guardrailBn: "কখনোই ভুয়া পদবি, বানানো অভিজ্ঞতা বা মিথ্যা তথ্যসূত্র তৈরি করবেন না।",
  },
  {
    id: "pathos",
    titleEn: "Pathos — Ethical Emotional Connection",
    titleBn: "পাথোস — মানবিক ও আবেগীয় সংযোগ",
    summaryEn: "Connects facts to real human experience so the audience cares why it matters.",
    summaryBn: "তথ্যকে বাস্তব মানুষের অভিজ্ঞতার সাথে যুক্ত করে যেন শ্রোতারা বিষয়টির গুরুত্ব অনুভব করেন।",
    howEn: [
      "Use a brief, relatable everyday story or concrete human impact.",
      "Choose vivid, respectful language rather than abstract jargon.",
    ],
    howBn: [
      "সংক্ষিপ্ত, বাস্তবসম্মত একটি গল্প বা দৈনন্দিন উদাহরণ ব্যবহার করুন।",
      "জটিল পরিভাষার বদলে সহজ ও আন্তরিক ভাষা বেছে নিন।",
    ],
    guardrailEn: "Aim for empathy and relevance — avoid fearmongering or emotional manipulation.",
    guardrailBn: "সহমর্মিতা ও প্রাসঙ্গিকতায় জোর দিন; ভয় দেখানো বা আবেগ নিয়ে খেলা করা থেকে বিরত থাকুন।",
  },
  {
    id: "logos",
    titleEn: "Logos — Logic & Evidence",
    titleBn: "লোগোস — যুক্তি ও প্রমাণ",
    summaryEn: "Builds a clear claim supported by facts, examples, and step-by-step reasoning.",
    summaryBn: "তথ্য, উদাহরণ ও ধারাবাহিক যুক্তির মাধ্যমে একটি স্পষ্ট বক্তব্য দাঁড় করায়।",
    howEn: [
      "State a clear claim, provide verifiable evidence, and explain how the evidence supports the claim.",
      "Check for unsupported jumps or vague 'everyone knows' statements.",
    ],
    howBn: [
      "একটি স্পষ্ট দাবি রাখুন, প্রাসঙ্গিক প্রমাণ দিন এবং প্রমাণটি কীভাবে দাবিকে সমর্থন করে তা ব্যাখ্যা করুন।",
      "প্রমাণহীন দাবি বা 'সবাই জানে' জাতীয় অস্পষ্ট কথা এড়িয়ে চলুন।",
    ],
    guardrailEn: "Balance ethos, pathos, and logos across your talk rather than forcing all three into every sentence.",
    guardrailBn: "প্রতিটি বাক্যে সব উপাদান জোর করে না ঢুকিয়ে পুরো বক্তব্যে ভারসাম্য রাখুন।",
  },
];

export interface OrgPatternInfo {
  id: OrgPatternId;
  nameEn: string;
  nameBn: string;
  whenEn: string;
  whenBn: string;
  exampleEn: string;
  exampleBn: string;
}

export const ORG_PATTERNS: OrgPatternInfo[] = [
  {
    id: "problem-solution",
    nameEn: "Problem → Cause → Solution",
    nameBn: "সমস্যা → কারণ → সমাধান",
    whenEn: "Best when proposing an action, community improvement, or pitch.",
    whenBn: "কোনো সমস্যা তুলে ধরে বাস্তব সমাধান বা প্রস্তাব দেওয়ার জন্য উপযোগী।",
    exampleEn: "Plastic waste in campus → single-use habits → shared refill stations.",
    exampleBn: "ক্যাম্পাসে প্লাস্টিক বর্জ্য → একবার ব্যবহারের অভ্যাস → রিফিল স্টেশন চালু।",
  },
  {
    id: "topical",
    nameEn: "Topical (2–3 Distinct Themes)",
    nameBn: "বিষয়ভিত্তিক (২-৩টি মূল দিক)",
    whenEn: "Ideal for informative class presentations or explaining parts of a skill.",
    whenBn: "তথ্যমূলক ক্লাস প্রেজেন্টেশন বা একটি দক্ষতার কয়েকটি দিক বোঝাতে ভালো।",
    exampleEn: "Public speaking: 1) Structure, 2) Clarity, 3) Calm delivery.",
    exampleBn: "পাবলিক স্পিকিং: ১) কাঠামো, ২) স্পষ্টতা, ৩) শান্ত উপস্থাপনা।",
  },
  {
    id: "chronological",
    nameEn: "Chronological / Sequence",
    nameBn: "ধারাবাহিক / সময়ের ক্রম",
    whenEn: "Useful for step-by-step instructions, journeys, or historical context.",
    whenBn: "ধাপে ধাপে নির্দেশনা, অভিজ্ঞতার গল্প বা সময়ের ধারাবাহিকতা বোঝাতে উপযোগী।",
    exampleEn: "First aid steps: Wash hands → Press gently → Rinse → Bandage → Monitor.",
    exampleBn: "প্রাথমিক চিকিৎসা: হাত ধোয়া → চাপ দেওয়া → ধোয়া → ব্যান্ডেজ → পর্যবেক্ষণ।",
  },
  {
    id: "cause-effect",
    nameEn: "Cause & Effect",
    nameBn: "কারণ ও ফলাফল",
    whenEn: "Strong when explaining why a trend or outcome happens.",
    whenBn: "কেন কোনো ঘটনা ঘটছে এবং তার প্রভাব কী তা বিশ্লেষণের জন্য কার্যকর।",
    exampleEn: "Poor sleep habits → lower focus in class and slower recall.",
    exampleBn: "অনিয়মিত ঘুম → ক্লাসে মনোযোগ কমে যাওয়া ও মনে রাখার সমস্যা।",
  },
  {
    id: "compare-contrast",
    nameEn: "Compare & Contrast",
    nameBn: "তুলনা ও পার্থক্য",
    whenEn: "Helpful when weighing two options, study paths, or tools fairly.",
    whenBn: "দুটি বিকল্প, অধ্যয়নের ক্ষেত্র বা পদ্ধতির সুবিধা-অসুবিধা তুলনা করতে সহায়ক।",
    exampleEn: "Memorising a script word-for-word vs. speaking from 3 key points.",
    exampleBn: "পুরো বক্তব্য মুখস্থ করা বনাম মূল ৩টি পয়েন্ট দেখে বলা।",
  },
];

export interface SpeechPlanInput {
  purpose: SpeechPurpose;
  topic: string;
  audience: string;
  durationMinutes: number;
  pattern: OrgPatternId;
  lang: "bn" | "en";
}

export interface SpeechPlanOutput {
  objective: string;
  patternReason: string;
  hooks: string[];
  thesis: string;
  mainPoints: { heading: string; transition: string; appealTip: string }[];
  rhetoricalQuestions: string[];
  researchPrompts: string[];
  conclusion: string;
  timedOutline: { segment: string; time: string }[];
}

export function generateSpeechPlan(input: SpeechPlanInput): SpeechPlanOutput {
  const isBn = input.lang === "bn";
  const topic = input.topic.trim() || (isBn ? "দৈনন্দিন জীবনে ডিজিটাল নিরাপত্তা" : "Everyday Digital Safety");
  const audience = input.audience.trim() || (isBn ? "সহপাঠী ও শিক্ষক" : "Classmates and teachers");
  const totalSec = Math.max(60, input.durationMinutes * 60);
  const openSec = Math.round(totalSec * 0.15);
  const bodySec = Math.round(totalSec * 0.7);
  const closeSec = totalSec - openSec - bodySec;

  const patternObj = ORG_PATTERNS.find((p) => p.id === input.pattern) || ORG_PATTERNS[0];

  if (isBn) {
    return {
      objective: `${audience}-কে "${topic}" বিষয়ে স্পষ্ট ধারণা দেওয়া এবং একটি বাস্তব পদক্ষেপ নিতে উদ্বুদ্ধ করা।`,
      patternReason: `নির্বাচিত কাঠামো (${patternObj.nameBn}): ${patternObj.whenBn}`,
      hooks: [
        `প্রশ্নভিত্তিক শুরু: "${topic}" নিয়ে আমাদের সবচেয়ে বড় ভুল ধারণা কোনটি বলে আপনি মনে করেন?`,
        `বাস্তব দৃশ্যপট: কল্পনা করুন, আগামীকালই ${audience}-এর কাউকে "${topic}" সম্পর্কে সিদ্ধান্ত নিতে হবে।`,
      ],
      thesis: `আজ আমি "${topic}"-এর মূল বিষয়গুলো সহজভাবে তুলে ধরব, যেন আপনারা বাস্তব জীবনে আত্মবিশ্বাসের সাথে তা কাজে লাগাতে পারেন।`,
      mainPoints: [
        {
          heading: `১. প্রেক্ষাপট ও গুরুত্ব (${topic})`,
          transition: "শুরুতেই দেখা যাক কেন এই বিষয়টি আমাদের সবার জন্য জরুরি...",
          appealTip: "ইথোস + লোগোস: আপনি কেন বিষয়টি নিয়ে বলছেন এবং একটি নির্ভরযোগ্য তথ্য বা পর্যবেক্ষণ দিন।",
        },
        {
          heading: "২. মূল ধারণা ও বাস্তব উদাহরণ",
          transition: "এবার একটি দৈনন্দিন উদাহরণের মাধ্যমে বিষয়টি পরিষ্কার করা যাক...",
          appealTip: "পাথোস: শ্রোতাদের জীবনের সাথে মিলে এমন একটি ছোট বাস্তব ঘটনা বলুন।",
        },
        {
          heading: "৩. করণীয় ও পরবর্তী পদক্ষেপ",
          transition: "সবশেষে প্রশ্ন হলো — আজ থেকেই আমরা কী করতে পারি?",
          appealTip: "লোগোস: একটি স্পষ্ট ও সহজ পদক্ষেপ প্রস্তাব করুন।",
        },
      ],
      rhetoricalQuestions: [
        `"${topic}"-কে আমরা কি শুধু তত্ত্ব হিসেবে দেখব, নাকি দৈনন্দিন অভ্যাসে পরিণত করব?`,
        `ছোট একটি সচেতন পদক্ষেপ যদি বড় ঝুঁকি কমায়, তবে আমরা আজই কেন শুরু করব না?`,
      ],
      researchPrompts: [
        `বিশ্বস্ত সূত্র (যেমন WHO, UNESCO, বা জাতীয় শিক্ষা/তথ্য পোর্টাল) থেকে "${topic}" সংক্রান্ত অন্তত একটি যাচাইযোগ্য তথ্য সংগ্রহ করুন।`,
        `${audience}-এর বয়স ও বাস্তবতার সাথে মানানসই একটি স্থানীয় উদাহরণ বেছে নিন।`,
      ],
      conclusion: `সারসংক্ষেপে, "${topic}" কোনো দূরের বিষয় নয় — আজকের ছোট একটি সচেতন পদক্ষেপই আগামীকাল বড় পরিবর্তন আনতে পারে। ধন্যবাদ।`,
      timedOutline: [
        { segment: "সূচনা ও হুক (Hook + Thesis)", time: `~${openSec} সেকেন্ড` },
        { segment: "মূল ৩টি পয়েন্ট ও উদাহরণ", time: `~${bodySec} সেকেন্ড` },
        { segment: "উপসংহার ও আহ্বান (Call to Action)", time: `~${closeSec} সেকেন্ড` },
      ],
    };
  }

  return {
    objective: `Help ${audience} understand "${topic}" clearly and leave with one practical takeaway.`,
    patternReason: `Selected pattern (${patternObj.nameEn}): ${patternObj.whenEn}`,
    hooks: [
      `Question hook: "What is one everyday assumption about ${topic} that we rarely stop to check?"`,
      `Everyday scene: "Imagine someone in this room needing to apply ${topic} tomorrow morning — what would help most?"`,
    ],
    thesis: `Today we will look at why ${topic} matters, how it works in practice, and one step you can use right away.`,
    mainPoints: [
      {
        heading: `1. Why ${topic} matters now`,
        transition: "To start, let's look at why this shows up in everyday life...",
        appealTip: "Ethos + Logos: State your genuine context and one verifiable observation or fact.",
      },
      {
        heading: "2. How it works in a real situation",
        transition: "Let's make this concrete with an everyday example...",
        appealTip: "Pathos: Share a brief, relatable human moment without exaggeration.",
      },
      {
        heading: "3. Practical action for listeners",
        transition: "So what can we actually do differently starting this week?",
        appealTip: "Logos: End the body with one realistic, clear action.",
      },
    ],
    rhetoricalQuestions: [
      `If one small habit around ${topic} prevents avoidable stress later, why wait to try it?`,
      `What changes when we treat ${topic} as a practical skill rather than just theory?`,
    ],
    researchPrompts: [
      `Verify at least one statistic or guideline on "${topic}" from a reliable public source before presenting.`,
      `Pick one example tailored directly to ${audience}.`,
    ],
    conclusion: `To close, ${topic} works best when kept simple and practiced consistently. Start with one small step today. Thank you.`,
    timedOutline: [
      { segment: "Opening hook & central message", time: `~${openSec}s` },
      { segment: "Body (3 main points & transitions)", time: `~${bodySec}s` },
      { segment: "Closing & takeaway", time: `~${closeSec}s` },
    ],
  };
}

export interface DraftReviewResult {
  wordCount: number;
  estimatedSeconds: number;
  sentenceCount: number;
  rhetoricalQuestionCount: number;
  hasOpening: boolean;
  hasClosing: boolean;
  appealsDetected: { ethos: boolean; pathos: boolean; logos: boolean };
  strengths: string[];
  revisions: string[];
}

export function reviewSpeechDraft(text: string, lang: "bn" | "en"): DraftReviewResult {
  const isBn = lang === "bn";
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/) : [];
  const wordCount = words.length;
  const estimatedSeconds = Math.round((wordCount / 130) * 60);
  const sentences = trimmed
    ? trimmed
        .split(/[.!?।]+/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const rhetoricalQuestionCount = (trimmed.match(/\?/g) || []).length;

  const lower = trimmed.toLowerCase();
  const hasEthos =
    /i noticed|i learned|source|research|according to|experience|আমি দেখেছি|অভিজ্ঞতা|গবেষণা|সূত্র/.test(lower);
  const hasPathos =
    /imagine|feel|family|friend|story|community|কল্পনা|অনুভব|পরিবার|গল্প|মানুষ/.test(lower);
  const hasLogos =
    /first|second|because|therefore|percent|evidence|step|প্রথম|দ্বিতীয়|কারণ|ফলে|ধাপ|প্রমাণ/.test(lower);

  const hasOpening = sentences.length >= 1 && sentences[0].split(/\s+/).length >= 4;
  const hasClosing = sentences.length >= 3;

  const strengths: string[] = [];
  const revisions: string[] = [];

  if (wordCount === 0) {
    revisions.push(
      isBn
        ? "আপনার বক্তব্যের খসড়া বা মূল পয়েন্ট লিখুন যাতে কাঠামো ও ভারসাম্য পর্যালোচনা করা যায়।"
        : "Paste a draft or outline to receive structural and rhetorical feedback."
    );
    return {
      wordCount,
      estimatedSeconds,
      sentenceCount: 0,
      rhetoricalQuestionCount: 0,
      hasOpening: false,
      hasClosing: false,
      appealsDetected: { ethos: false, pathos: false, logos: false },
      strengths,
      revisions,
    };
  }

  if (hasOpening) {
    strengths.push(isBn ? "একটি স্পষ্ট শুরুর বাক্য রয়েছে।" : "Clear opening sentence present.");
  } else {
    revisions.push(
      isBn
        ? "শুরুতে একটি পূর্ণ বাক্য যোগ করুন যা শ্রোতার মনোযোগ ধরে রাখে।"
        : "Add a complete opening sentence that tells listeners why this matters to them."
    );
  }

  if (hasClosing) {
    strengths.push(
      isBn
        ? `${sentences.length}টি বাক্যে বক্তব্যের প্রবাহ তৈরি হয়েছে।`
        : `Multi-part flow detected across ${sentences.length} sentences.`
    );
  } else {
    revisions.push(
      isBn
        ? "সূচনা, ২-৩টি মূল পয়েন্ট ও স্পষ্ট উপসংহার আলাদা করে অন্তত ৩-৪টি বাক্যে সাজান।"
        : "Expand into at least 3–4 sentences so opening, main points, and closing are distinct."
    );
  }

  if (!hasLogos) {
    revisions.push(
      isBn
        ? "লোগোস (যুক্তি): 'কারণ', 'উদাহরণস্বরূপ', বা 'প্রথম/দ্বিতীয়' সংযোগকারী শব্দ ব্যবহার করে যুক্তি স্পষ্ট করুন।"
        : "Logos: Add a clear reason, step, or verifiable example using transition words like 'First' or 'Because'."
    );
  } else {
    strengths.push(isBn ? "যুক্তি বা ধারাবাহিক সংযোগ (Logos) পাওয়া গেছে।" : "Logical structure or transitions (Logos) detected.");
  }

  if (!hasPathos) {
    revisions.push(
      isBn
        ? "পাথোস (সংযোগ): শ্রোতার দৈনন্দিন জীবনের সাথে মিলে এমন একটি ছোট দৃশ্যপট বা উদাহরণ যোগ করতে পারেন।"
        : "Pathos: Consider adding one brief everyday scenario so listeners feel why this matters."
    );
  }

  if (!hasEthos) {
    revisions.push(
      isBn
        ? "ইথোস (বিশ্বাসযোগ্যতা): আপনার তথ্য বা অভিজ্ঞতার একটি নির্ভরযোগ্য উৎস উল্লেখ করলে আস্থা বাড়বে।"
        : "Ethos: Mentioning a genuine source or real observation builds speaker credibility."
    );
  }

  if (rhetoricalQuestionCount > 3) {
    revisions.push(
      isBn
        ? `আপনার খসড়ায় ${rhetoricalQuestionCount}টি প্রশ্ন রয়েছে — ১-২টি শক্তিশালী রেটোরিক্যাল প্রশ্ন রেখে বাকিগুলো সরাসরি বক্তব্যে রূপ দিন।`
        : `You have ${rhetoricalQuestionCount} questions — keeping 1–2 well-placed rhetorical questions avoids confusing listeners.`
    );
  }

  return {
    wordCount,
    estimatedSeconds,
    sentenceCount: sentences.length,
    rhetoricalQuestionCount,
    hasOpening,
    hasClosing,
    appealsDetected: { ethos: hasEthos, pathos: hasPathos, logos: hasLogos },
    strengths,
    revisions,
  };
}

/**
 * Clean adapter boundary separating text-based prototype draft review
 * from any future authorized audio pronunciation/delivery assessment service.
 */
export interface SpeechAssessmentRequest {
  transcript: string;
  lang: "bn" | "en";
  hasAudioBlob?: false;
}

export interface SpeechAssessmentResult {
  kind: "text-prototype" | "audio-verified";
  pronunciationSupported: boolean;
  draftReview: DraftReviewResult;
  scopeNote: string;
}

export interface SpeechAssessmentAdapter {
  readonly id: string;
  readonly supportsAudioPronunciation: boolean;
  assess(request: SpeechAssessmentRequest): Promise<SpeechAssessmentResult>;
}

export const localTextDraftAssessmentAdapter: SpeechAssessmentAdapter = {
  id: "local-text-prototype",
  supportsAudioPronunciation: false,
  async assess(request: SpeechAssessmentRequest): Promise<SpeechAssessmentResult> {
    const draftReview = reviewSpeechDraft(request.transcript, request.lang);
    return {
      kind: "text-prototype",
      pronunciationSupported: false,
      draftReview,
      scopeNote:
        request.lang === "bn"
          ? "এটি লিখিত বা ট্রান্সক্রাইব করা খসড়ার উপর ভিত্তি করে স্থানীয় প্রোটোটাইপ পর্যালোচনা — কণ্ঠস্বরের উচ্চারণ, স্বরভঙ্গি বা অডিও বিশ্লেষণ নয়।"
          : "Local text-based prototype feedback on your written or transcribed draft — does not analyse raw audio, pronunciation, or vocal delivery.",
    };
  },
};
