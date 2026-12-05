export interface DailyChallengeItem {
  id: string;
  lessonId: string;
  domainLabelEn: string;
  domainLabelBn: string;
  questionEn: string;
  questionBn: string;
  optionsEn: string[];
  optionsBn: string[];
  correctIndex: number;
  explanationEn: string;
  explanationBn: string;
}

export const DAILY_CHALLENGES: DailyChallengeItem[] = [
  {
    id: "challenge-first-aid",
    lessonId: "first-aid-1",
    domainLabelEn: "Life Essentials & Safety",
    domainLabelBn: "জীবনের মৌলিক ও নিরাপত্তা দক্ষতা",
    questionEn: "Someone gets a small, shallow cut while cutting vegetables. What is the safest first step to clean it?",
    questionBn: "সবজি কাটার সময় হাতের আঙুল সামান্য কেটে গেলে ক্ষত পরিষ্কার করার সবচেয়ে নিরাপদ প্রথম ধাপ কী?",
    optionsEn: [
      "Blow on the cut to cool it down",
      "Wash your hands first, then rinse the cut gently under clean running water",
      "Apply toothpaste or spice powder right away",
    ],
    optionsBn: [
      "ক্ষতের জায়গায় ফুঁ দিয়ে ঠান্ডা করা",
      "প্রথমে সাবান দিয়ে হাত ধুয়ে পরিষ্কার প্রবহমান পানিতে ক্ষত ধোয়া",
      "সাথে সাথে টুথপেস্ট বা হলুদের গুঁড়া লাগানো",
    ],
    correctIndex: 1,
    explanationEn:
      "Clean running water flushes out dirt without irritating tissue, while blowing or household pastes can introduce bacteria.",
    explanationBn:
      "পরিষ্কার প্রবহমান পানি জীবাণু ও ময়লা নিরাপদভাবে ধুয়ে দেয়; ফুঁ দিলে বা ঘরোয়া পেস্ট লাগালে সংক্রমণের ঝুঁকি বাড়ে।",
  },
  {
    id: "challenge-mental-health",
    lessonId: "mental-health-1",
    domainLabelEn: "Mental Health & Well-being",
    domainLabelBn: "মানসিক স্বাস্থ্য ও সুস্থতা",
    questionEn:
      "If stress and exhaustion continue for weeks and interfere with sleep or daily life, what is the wisest step?",
    questionBn:
      "মানসিক চাপ ও ক্লান্তি যদি কয়েক সপ্তাহ ধরে চলতে থাকে এবং ঘুম বা দৈনন্দিন কাজে ব্যাঘাত ঘটায়, তবে সবচেয়ে সঠিক পদক্ষেপ কী?",
    optionsEn: [
      "Keep it completely hidden and wait for it to disappear alone",
      "Take an online quiz to self-diagnose a condition",
      "Talk to a trusted person and seek guidance from a doctor or qualified counsellor",
    ],
    optionsBn: [
      "সম্পূর্ণ গোপন রেখে একা একা অপেক্ষা করা",
      "অনলাইন কুইজ দিয়ে নিজেই রোগ নির্ণয় করা",
      "বিশ্বস্ত কারও সাথে কথা বলা এবং চিকিৎসক বা যোগ্য কাউন্সেলরের পরামর্শ নেওয়া",
    ],
    correctIndex: 2,
    explanationEn:
      "Self-care habits support everyday tension, but persistent distress deserves trusted human support and qualified professional care.",
    explanationBn:
      "দৈনন্দিন অভ্যাস সাধারণ চাপ কমায়; তবে দীর্ঘস্থায়ী কষ্টে বিশ্বস্ত মানুষ ও যোগ্য স্বাস্থ্য বিশেষজ্ঞের সহায়তা নেওয়া জরুরি।",
  },
  {
    id: "challenge-speaking",
    lessonId: "public-speaking-1",
    domainLabelEn: "Career & Global Readiness",
    domainLabelBn: "ক্যারিয়ার ও বৈশ্বিক প্রস্তুতি",
    questionEn: "You have two minutes to explain an idea to your class or team. Which approach keeps listeners most engaged?",
    questionBn: "ক্লাস বা দলের সামনে ২ মিনিটে একটি ধারণা উপস্থাপন করতে হলে কোন কৌশলটি শ্রোতাদের মনোযোগ ধরে রাখতে সবচেয়ে কার্যকর?",
    optionsEn: [
      "Read a word-for-word memorised script as fast as possible",
      "Open with why it matters, share 2–3 clear points with pauses, and close with one takeaway",
      "Include ten separate facts so nothing is left out",
    ],
    optionsBn: [
      "শব্দে শব্দে মুখস্থ করা স্ক্রিপ্ট যত দ্রুত সম্ভব পড়ে যাওয়া",
      "কেন বিষয়টি গুরুত্বপূর্ণ তা বলে শুরু করা, ২-৩টি স্পষ্ট পয়েন্ট বিরতিসহ বলা এবং একটি মূল বার্তায় শেষ করা",
      "একসাথে দশটি ভিন্ন তথ্য গাদাগাদি করে বলা",
    ],
    correctIndex: 1,
    explanationEn:
      "Listeners retain 2–3 structured points with brief pauses far better than a rushed, memorised script.",
    explanationBn:
      "তাড়াহুড়ো করে মুখস্থ বলার চেয়ে সংক্ষিপ্ত বিরতিসহ ২-৩টি গোছানো পয়েন্ট শ্রোতারা সহজে মনে রাখতে পারেন।",
  },
  {
    id: "challenge-budget",
    lessonId: "math-foundations-1",
    domainLabelEn: "Academic & Knowledge Foundations",
    domainLabelBn: "একাডেমিক ও মৌলিক জ্ঞান",
    questionEn: "An item costs 1,200 BDT and has a 15% discount. What is the discounted price?",
    questionBn: "১,২০০ টাকার একটি পণ্যে ১৫% ছাড় থাকলে ছাড়ের পর দাম কত হবে?",
    optionsEn: ["1,020 BDT", "1,080 BDT", "1,185 BDT"],
    optionsBn: ["১,০২০ টাকা", "১,০৮০ টাকা", "১,১৮৫ টাকা"],
    correctIndex: 0,
    explanationEn: "10% of 1,200 is 120, and half of that (5%) is 60. Together, 15% is 180 — so 1,200 − 180 = 1,020 BDT.",
    explanationBn: "১,২০০ টাকার ১০% হলো ১২০ টাকা এবং ৫% হলো ৬০ টাকা। মোট ছাড় ১৮০ টাকা — অর্থাৎ ১,২০০ − ১৮০ = ১,০২০ টাকা।",
  },
  {
    id: "challenge-digital",
    lessonId: "digital-rights-1",
    domainLabelEn: "Society, Rights & Awareness",
    domainLabelBn: "সমাজ, অধিকার ও সচেতনতা",
    questionEn: "You receive an urgent message with a link asking for your mobile banking PIN or OTP to 'verify your account'. What should you do?",
    questionBn: "হঠাৎ একটি মেসেজে লিংক পাঠিয়ে 'অ্যাকাউন্ট ভেরিফাই' করার জন্য আপনার মোবাইল ব্যাংকিং পিন বা ওটিপি চাইলে কী করবেন?",
    optionsEn: [
      "Click the link quickly so your account is not blocked",
      "Never share your PIN or OTP, close the message, and check directly through official channels",
      "Reply asking why they need your OTP",
    ],
    optionsBn: [
      "অ্যাকাউন্ট বন্ধ হওয়ার ভয়ে দ্রুত লিংকে ক্লিক করা",
      "কখনোই পিন বা ওটিপি শেয়ার না করা, মেসেজটি উপেক্ষা করা এবং সরাসরি অফিসিয়াল মাধ্যমে যাচাই করা",
      "কেন ওটিপি লাগবে তা জানতে রিপ্লাই দেওয়া",
    ],
    correctIndex: 1,
    explanationEn:
      "Legitimate banks and services never ask for your PIN or OTP via links or messages. Always verify independently.",
    explanationBn:
      "বৈধ ব্যাংক বা সেবা প্রতিষ্ঠান কখনোই লিংক বা মেসেজের মাধ্যমে পিন বা ওটিপি চায় না। সর্বদা অফিসিয়াল মাধ্যমে যাচাই করুন।",
  },
];

export function getTodayChallengeIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return dayOfYear % DAILY_CHALLENGES.length;
}
