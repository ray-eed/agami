import { DomainIconKey } from "../components/icons/DomainIcons";

export interface QuizQuestion {
  q: string;
  qBn?: string;
  opts: string[];
  optsBn?: string[];
  correct: number;
  explain: string;
  explainBn?: string;
}

export interface PracticeSpec {
  prompt: string;
  promptBn?: string;
  placeholder: string;
  placeholderBn?: string;
  checklist: string[];
  checklistBn?: string[];
  companionTool?: "speech" | "career";
}

export interface LessonSections {
  what: string;
  why: string;
  core: string[];
  examples: string[];
  misconceptions: { myth: string; reality: string }[];
  refs: string[];
}

export interface LessonItem {
  id: string;
  domain: DomainIconKey;
  title: string;
  titleBn?: string;
  desc: string;
  descBn?: string;
  duration: string;
  durationMinutes: number;
  difficulty: "Beginner" | "Intermediate";
  langTag: "EN/BN" | "EN";
  format: "Interactive Lesson" | "Guided Practice";
  flagship?: boolean;
  sections: LessonSections;
  sectionsBn?: LessonSections;
  practice: PracticeSpec;
  quiz: QuizQuestion[];
}

export const LESSONS: LessonItem[] = [
  {
    id: "public-speaking-1",
    domain: "career",
    title: "Finding Your Voice: Public Speaking Basics",
    titleBn: "নিজের কণ্ঠ খুঁজে পাওয়া: পাবলিক স্পিকিংয়ের মূল ভিত্তি",
    desc: "Build confidence and clear structure for speaking in front of a classroom, team, or community.",
    descBn: "শ্রেণিকক্ষ, কর্মক্ষেত্র বা সামাজিক পরিসরে স্পষ্ট ও আত্মবিশ্বাসের সাথে কথা বলার সহজ কাঠামো শিখুন।",
    duration: "25 min",
    durationMinutes: 25,
    difficulty: "Beginner",
    langTag: "EN/BN",
    format: "Guided Practice",
    flagship: true,
    sections: {
      what: "Public speaking is the act of sharing ideas clearly and purposefully in front of an audience — whether that is a classroom, a workplace team, a job interview, or a community gathering.",
      why: "Whether you are presenting a school project, explaining an idea at work, or speaking up at a neighbourhood meeting, structured speaking helps your ideas land the way you intend them to.",
      core: [
        "Structure: Every clear talk has an opening (why this matters), a focused body (2 to 3 key points), and a deliberate closing (what you want listeners to remember).",
        "Clarity: Use everyday words and deliver one idea at a time instead of crowding slides or sentences.",
        "Delivery: Control your pace, allow brief pauses between ideas, and look toward listeners rather than rushing through notes.",
        "Nervousness is normal: Preparation channels nervous energy into focus — you do not need anxiety to disappear before speaking well.",
      ],
      examples: [
        "A student explaining a science fair model to classmates in two calm minutes.",
        "A small shop owner presenting a new product line clearly to a supplier.",
        "A community member raising a practical water or safety concern at a local meeting.",
      ],
      misconceptions: [
        {
          myth: "Good speakers are never nervous.",
          reality: "Most experienced speakers still feel nervous — they prepare a simple structure so nerves do not derail their message.",
        },
        {
          myth: "You must memorise every single word.",
          reality: "Knowing your 3 key points well is far more reliable than memorising a script word-for-word.",
        },
      ],
      refs: [
        "World Economic Forum — Future of Jobs skill outlook on communication and presentation.",
        "Toastmasters International — Foundational Ice Breaker and speech-structure guides.",
      ],
    },
    sectionsBn: {
      what: "পাবলিক স্পিকিং হলো শ্রেণিকক্ষ, কর্মক্ষেত্র, সাক্ষাৎকার বা সামাজিক সভায় শ্রোতাদের সামনে নিজের ধারণা স্পষ্ট ও উদ্দেশ্যপূর্ণভাবে তুলে ধরা।",
      why: "স্কুল প্রজেক্ট উপস্থাপন করা, অফিসে মতামত জানানো কিংবা পাড়া-মহল্লার সভায় কথা বলা — সব ক্ষেত্রেই গুছিয়ে বলার দক্ষতা আপনার বক্তব্যকে কার্যকর করে।",
      core: [
        "কাঠামো: একটি ভালো বক্তব্যের তিনটি অংশ থাকে — সূচনা (কেন বিষয়টি গুরুত্বপূর্ণ), মূল অংশ (২-৩টি স্পষ্ট পয়েন্ট) এবং উপসংহার (মূল বার্তা)।",
        "স্পষ্টতা: জটিল শব্দের বদলে সহজ ভাষা ব্যবহার করুন এবং একসাথে একটি মূল ধারণাই বলুন।",
        "উপস্থাপনা: কথা বলার গতি পরিমিত রাখুন, গুরুত্বপূর্ণ কথার পর সামান্য বিরতি দিন এবং শ্রোতাদের দিকে তাকিয়ে কথা বলুন।",
        "ভয় পাওয়া স্বাভাবিক: প্রস্তুতি থাকলে নার্ভাসনেস কমে আসে; ভালো বলার জন্য ভয় পুরোপুরি দূর হওয়া জরুরি নয়।",
      ],
      examples: [
        "একজন শিক্ষার্থী বিজ্ঞান মেলার প্রজেক্ট সহপাঠীদের সামনে ২ মিনিটে সহজভাবে বোঝাচ্ছে।",
        "একজন ক্ষুদ্র ব্যবসায়ী সরবরাহকারীর কাছে নতুন পণ্যের সুবিধা তুলে ধরছেন।",
        "স্থানীয় এক সভায় এলাকার নাগরিক নিরাপত্তা বা পানির সমস্যা নিয়ে স্পষ্ট বক্তব্য রাখা।",
      ],
      misconceptions: [
        {
          myth: "ভালো বক্তারা কখনো নার্ভাস হন না।",
          reality: "অভিজ্ঞ বক্তারাও মঞ্চে ওঠার আগে নার্ভাস থাকেন, তবে পূর্বপ্রস্তুতি তাঁদের কথা গুছিয়ে রাখতে সাহায্য করে।",
        },
        {
          myth: "পুরো বক্তব্য শব্দে শব্দে মুখস্থ করতে হয়।",
          reality: "পুরো স্ক্রিপ্ট মুখস্থ করার চেয়ে মূল ৩টি পয়েন্ট ভালোভাবে মনে রাখা অনেক বেশি নির্ভরযোগ্য।",
        },
      ],
      refs: [
        "ওয়ার্ল্ড ইকোনমিক ফোরাম — যোগাযোগ দক্ষতা বিষয়ক প্রতিবেদন।",
        "টোস্টমাস্টার্স ইন্টারন্যাশনাল — মৌলিক বক্তৃতা কাঠামো নির্দেশিকা।",
      ],
    },
    practice: {
      prompt:
        "Draft a 60-second talk on a topic you know well: write 1 opening sentence, 2–3 middle points, and 1 closing sentence. You can also test your draft in the prototype Speech Coach.",
      promptBn:
        "আপনার পরিচিত একটি বিষয়ে ৬০ সেকেন্ডের একটি বক্তব্যের খসড়া লিখুন: ১টি শুরুর বাক্য, ২-৩টি মূল পয়েন্ট এবং ১টি শেষ বাক্য।",
      placeholder: "Opening: ...\nPoint 1: ...\nPoint 2: ...\nClosing: ...",
      placeholderBn: "সূচনা: ...\nমূল পয়েন্ট ১: ...\nমূল পয়েন্ট ২: ...\nউপসংহার: ...",
      checklist: [
        "Includes one clear opening sentence",
        "Covers 2–3 distinct points instead of a wall of text",
        "Ends with one memorable takeaway",
      ],
      checklistBn: [
        "শুরুতে একটি স্পষ্ট সূচনা বাক্য আছে",
        "২-৩টি আলাদা মূল পয়েন্ট রয়েছে",
        "শেষে একটি পরিষ্কার উপসংহার রয়েছে",
      ],
      companionTool: "speech",
    },
    quiz: [
      {
        q: "What are the three core elements that shape a clear talk?",
        qBn: "একটি স্পষ্ট বক্তব্য গঠনের তিনটি মূল উপাদান কী কী?",
        opts: [
          "Volume, speed, and jokes",
          "Structure, clarity, and delivery",
          "Memorising, performing, and repeating",
        ],
        optsBn: [
          "জোরে কথা বলা, দ্রুত গতি ও কৌতুক",
          "কাঠামো, স্পষ্টতা ও উপস্থাপনা",
          "মুখস্থ করা, অভিনয় ও পুনরাবৃত্তি",
        ],
        correct: 1,
        explain: "Structure, clarity, and delivery work together — far more reliably than volume or memorisation.",
        explainBn: "কাঠামো, স্পষ্টতা ও উপস্থাপনা একসাথে কাজ করে আপনার বক্তব্যকে সহজবোধ্য করে।",
      },
      {
        q: "Is feeling nervous before speaking a sign that you are bad at public speaking?",
        qBn: "কথা বলার আগে নার্ভাস লাগা কি খারাপ বক্তার লক্ষণ?",
        opts: [
          "Yes, good speakers never feel nervous",
          "No, most speakers feel nervous and prepare a structure anyway",
        ],
        optsBn: [
          "হ্যাঁ, ভালো বক্তারা কখনো নার্ভাস হন না",
          "না, প্রায় সব বক্তাই নার্ভাস থাকেন এবং প্রস্তুতির মাধ্যমে তা সামলান",
        ],
        correct: 1,
        explain: "Nervousness is a normal physical response; preparation helps channel it rather than erase it.",
        explainBn: "নার্ভাসনেস স্বাভাবিক; প্রস্তুতি ও চর্চার মাধ্যমে তা নিয়ন্ত্রণ করা যায়।",
      },
    ],
  },
  {
    id: "first-aid-1",
    domain: "life",
    title: "First Aid: Treating Minor Cuts and Wounds",
    titleBn: "প্রাথমিক চিকিৎসা: ছোট কাটাছেঁড়া ও ক্ষতের যত্ন",
    desc: "Learn safe, practical, step-by-step care for everyday minor cuts and scrapes.",
    descBn: "দৈনন্দিন ছোট কাটাছেঁড়া ও ক্ষতের নিরাপদ এবং সঠিক প্রাথমিক পরিচর্যার ধাপগুলো শিখুন।",
    duration: "20 min",
    durationMinutes: 20,
    difficulty: "Beginner",
    langTag: "EN/BN",
    format: "Interactive Lesson",
    flagship: true,
    sections: {
      what: "First aid for minor cuts is the immediate, basic care given to a small, shallow wound at home, school, or work to stop bleeding and prevent infection.",
      why: "Minor cuts and scrapes happen frequently in kitchens, playgrounds, and workplaces. Following simple hygiene steps prevents infection and avoids harmful home remedies.",
      core: [
        "Step 1 — Wash your hands: Clean your hands thoroughly with soap and clean water before touching the wound.",
        "Step 2 — Stop the bleeding: Apply gentle, direct pressure with a clean cloth or sterile gauze for several minutes.",
        "Step 3 — Rinse gently: Clean the wound under cool or lukewarm clean running water to remove dirt or debris.",
        "Step 4 — Cover cleanly: Apply a clean dressing or adhesive bandage to protect the area from dirt and friction.",
        "Step 5 — Monitor for infection: Watch over the next few days for increasing redness, swelling, warmth, pus, or fever, and seek medical care if those appear or if the cut is deep.",
      ],
      examples: [
        "A minor kitchen knife nick while preparing vegetables.",
        "A scraped knee from tripping on a school walkway.",
        "A shallow paper or cardboard cut at a desk or shop.",
      ],
      misconceptions: [
        {
          myth: "Blow on a wound to dry it faster or soothe pain.",
          reality: "Your breath carries bacteria from the mouth directly onto open skin, raising infection risk.",
        },
        {
          myth: "Every cut needs toothpaste, turmeric, or harsh powder immediately.",
          reality: "Clean water and a clean dressing are safest for minor wounds; unsterile household substances can irritate tissue and trap germs.",
        },
      ],
      refs: [
        "World Health Organization (WHO) — Community first aid & basic wound hygiene guidance.",
        "Bangladesh Red Crescent Society — Everyday community first-aid reference.",
      ],
    },
    sectionsBn: {
      what: "ছোট কাটাছেঁড়ার প্রাথমিক চিকিৎসা হলো বাড়ি, স্কুল বা কর্মক্ষেত্রে তাৎক্ষণিকভাবে রক্তপাত থামানো এবং সংক্রমণ প্রতিরোধে নেওয়া সাধারণ যত্ন।",
      why: "রান্নাঘর, খেলার মাঠ বা কাজের জায়গায় প্রায়ই ছোটখাটো কেটে যায়। সঠিক ধাপগুলো জানা থাকলে সংক্রমণ ও অপ্রয়োজনীয় ঝুঁকি এড়ানো যায়।",
      core: [
        "ধাপ ১ — হাত ধোয়া: ক্ষত স্পর্শ করার আগে সাবান ও পরিষ্কার পানি দিয়ে ভালোভাবে হাত ধুয়ে নিন।",
        "ধাপ ২ — রক্তপাত থামানো: পরিষ্কার কাপড় বা গজ দিয়ে ক্ষতের ওপর হালকা কিন্তু সরাসরি চাপ দিয়ে ধরুন।",
        "ধাপ ৩ — পরিষ্কার পানি দিয়ে ধোয়া: ময়লা সরাতে পরিষ্কার প্রবহমান পানি দিয়ে আলতো করে ক্ষতস্থান ধুয়ে ফেলুন।",
        "ধাপ ৪ — পরিষ্কার ব্যান্ডেজ: ধুলাবালি ও জীবাণু থেকে রক্ষা করতে পরিষ্কার গজ বা ব্যান্ডেজ দিয়ে ঢেকে দিন।",
        "ধাপ ৫ — পর্যবেক্ষণ: পরবর্তী কয়েক দিনে লালচে ভাব বাড়া, ফোলা, পুঁজ বা জ্বর দেখা দিলে — কিংবা ক্ষত গভীর হলে — দ্রুত চিকিৎসকের পরামর্শ নিন।",
      ],
      examples: [
        "সবজি কাটার সময় রান্নাঘরের ছুরিতে আঙুল সামান্য কেটে যাওয়া।",
        "স্কুলের মাঠে পড়ে গিয়ে হাঁটু ছুলে যাওয়া।",
        "কাজের টেবিলে কাগজ বা কার্ডবোর্ডের ধারে হাত কেটে যাওয়া।",
      ],
      misconceptions: [
        {
          myth: "ক্ষত দ্রুত শুকাতে বা ব্যথা কমাতে ফুঁ দেওয়া উচিত।",
          reality: "মুখের ফুঁয়ের সাথে জীবাণু খোলা ক্ষতে গিয়ে সংক্রমণের ঝুঁকি বাড়াতে পারে।",
        },
        {
          myth: "সব কাটা স্থানে সাথে সাথে টুথপেস্ট বা গুঁড়া লাগাতে হয়।",
          reality: "ছোট ক্ষতের জন্য পরিষ্কার পানি ও পরিষ্কার ব্যান্ডেজই সবচেয়ে নিরাপদ; ঘরোয়া অজীবাণুমুক্ত উপাদান সংক্রমণ বাড়াতে পারে।",
        },
      ],
      refs: [
        "বিশ্ব স্বাস্থ্য সংস্থা (WHO) — প্রাথমিক ক্ষত পরিচর্যা নির্দেশিকা।",
        "বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি — কমিউনিটি প্রাথমিক চিকিৎসা সহায়িকা।",
      ],
    },
    practice: {
      prompt:
        "Practise walking through the 5-step sequence in order using a clean cloth at home, and note which items your household first-aid kit already has or needs.",
      promptBn:
        "বাড়ির পরিষ্কার কাপড় বা প্রাথমিক চিকিৎসার বক্স ব্যবহার করে ৫টি ধাপ ক্রমানুসারে অনুশীলন করুন এবং কী কী উপকরণ আপনার ঘরে আছে তা লিখে রাখুন।",
      placeholder: "Kit check: clean gauze, adhesive bandages, mild soap...",
      placeholderBn: "প্রাথমিক বক্সে আছে: পরিষ্কার গজ, ব্যান্ডেজ, সাবান...",
      checklist: [
        "Practised washing hands before handling dressing",
        "Applied gentle direct pressure instead of blowing on the cut",
        "Checked when to seek medical care (deep cuts, persistent bleeding, or infection signs)",
      ],
      checklistBn: [
        "ব্যান্ডেজ ধরার আগে হাত ধোয়ার ধাপ অনুসরণ করেছি",
        "ফুঁ না দিয়ে পরিষ্কার কাপড়ে চাপ দেওয়ার পদ্ধতি ঝালিয়ে নিয়েছি",
        "কখন চিকিৎসকের কাছে যেতে হবে তা চিহ্নিত করেছি",
      ],
    },
    quiz: [
      {
        q: "What should you do first before touching a minor cut?",
        qBn: "ছোট ক্ষত ধরার আগে সবার প্রথম কী করা উচিত?",
        opts: [
          "Apply household powder immediately",
          "Wash your hands with soap and clean water",
          "Blow gently on the wound",
        ],
        optsBn: [
          "সাথে সাথে কোনো গুঁড়া লাগানো",
          "সাবান ও পরিষ্কার পানি দিয়ে হাত ধোয়া",
          "ক্ষতের ওপর ফুঁ দেওয়া",
        ],
        correct: 1,
        explain: "Washing your hands first reduces the risk of transferring bacteria into the open skin.",
        explainBn: "আগে হাত ধুয়ে নিলে ক্ষতে জীবাণু ছড়ানোর ঝুঁকি কমে যায়।",
      },
      {
        q: "Which sign means you should seek medical attention over the following days?",
        qBn: "পরবর্তী কয়েক দিনে কোন লক্ষণ দেখলে চিকিৎসকের পরামর্শ নেওয়া উচিত?",
        opts: [
          "Bleeding stops cleanly after gentle pressure",
          "Increasing redness, swelling, warmth, pus, or fever",
          "The bandage stays dry and clean",
        ],
        optsBn: [
          "চাপ দেওয়ার পর রক্তপাত থেমে যাওয়া",
          "লালচে ভাব বাড়া, ফোলা, পুঁজ বা জ্বর দেখা দেওয়া",
          "ব্যান্ডেজ শুকনো ও পরিষ্কার থাকা",
        ],
        correct: 1,
        explain: "Worsening redness, swelling, pus, or fever are warning signs of infection.",
        explainBn: "ফোলা, লালচে ভাব বাড়া, পুঁজ বা জ্বর সংক্রমণের লক্ষণ হতে পারে।",
      },
    ],
  },
  {
    id: "career-discovery-1",
    domain: "career",
    title: "Career Discovery: Mapping Your Interests",
    titleBn: "ক্যারিয়ার অন্বেষণ: আপনার আগ্রহ ও শক্তির মানচিত্র",
    desc: "A grounded, practical framework to explore career directions, skill gaps, and next steps.",
    descBn: "আগ্রহ, দক্ষতা ও মূল্যবোধ বিশ্লেষণ করে সম্ভাব্য ক্যারিয়ারের দিক ও পরবর্তী পদক্ষেপ খুঁজে নেওয়ার উপায়।",
    duration: "30 min",
    durationMinutes: 30,
    difficulty: "Beginner",
    langTag: "EN/BN",
    format: "Guided Practice",
    flagship: true,
    sections: {
      what: "Career discovery is the structured process of examining your interests, strengths, and work values so you can identify realistic directions worth exploring — rather than guessing blindly.",
      why: "Many people choose a study track or job solely due to peer pressure or familiarity. Pausing to map what energises you and what skills you already use opens up better-fitting options.",
      core: [
        "Lens 1 — Interests: Notice which topics pull your attention naturally, even when nobody asks you to read about them.",
        "Lens 2 — Strengths: Identify tasks people frequently ask for your help with, or things you learn noticeably faster.",
        "Lens 3 — Values: Clarify what makes work meaningful to you — helping people directly, building practical tools, solving analytical puzzles, or creative expression.",
        "Turning insight into action: Pick 1–2 directions to research (talk to someone in the role, review entry skills, try a small starter project) instead of trying to decide your whole life at once.",
      ],
      examples: [
        "Someone who enjoys repairing household electronics explores vocational engineering, hardware support, or solar installation.",
        "Someone who naturally organises community events explores project coordination, hospitality, or operations.",
      ],
      misconceptions: [
        {
          myth: "You must pick one fixed career for life at age 18.",
          reality: "Most people adapt and shift roles several times across their working life — this is a starting map, not a permanent cage.",
        },
        {
          myth: "An online quiz alone can tell you your true career.",
          reality: "Assessments are conversation starters for reflection and real-world exploration, never a final verdict.",
        },
      ],
      refs: [
        "O*NET Interest Profiler framework — US Department of Labor (open career-exploration taxonomy).",
        "ILO Youth Employment & Life Skills guidance.",
      ],
    },
    sectionsBn: {
      what: "ক্যারিয়ার অন্বেষণ হলো আপনার আগ্রহ, শক্তি ও কাজের মূল্যবোধ সুশৃঙ্খলভাবে যাচাই করে বাস্তবসম্মত পেশাগত দিক খুঁজে বের করার প্রক্রিয়া।",
      why: "অনেকেই কেবল সামাজিক চাপ বা পরিচিত গণ্ডির কারণে পেশা বেছে নেন। নিজের আগ্রহ ও দক্ষতা যাচাই করলে নতুন ও উপযুক্ত সম্ভাবনা খুঁজে পাওয়া সহজ হয়।",
      core: [
        "দৃষ্টিকোণ ১ — আগ্রহ: কোন বিষয়গুলো কোনো বাধ্যবাধকতা ছাড়াই আপনার মনোযোগ টানে তা লক্ষ্য করুন।",
        "দৃষ্টিকোণ ২ — দক্ষতা: কোন কাজে মানুষ আপনার সাহায্য চায় বা কোন কাজ আপনি তুলনামূলক দ্রুত শিখতে পারেন।",
        "দৃষ্টিকোণ ৩ — মূল্যবোধ: কাজের কোন ফল আপনাকে তৃপ্তি দেয় — মানুষকে সরাসরি সাহায্য করা, বাস্তব কিছু তৈরি করা, সমস্যা সমাধান করা নাকি সৃজনশীল কাজ।",
        "পদক্ষেপ নেওয়া: পুরো জীবনের সিদ্ধান্ত একসাথে না নিয়ে ১-২টি সম্ভাব্য ক্ষেত্র বেছে নিন, সেই পেশার কারও সাথে কথা বলুন এবং প্রয়োজনীয় প্রাথমিক দক্ষতা শিখুন।",
      ],
      examples: [
        "যিনি বাসার যন্ত্রপাতি মেরামত করতে পছন্দ করেন, তিনি কারিগরি শিক্ষা, হার্ডওয়্যার সাপোর্ট বা সোলার টেকনোলজি নিয়ে ভাবতে পারেন।",
        "যিনি সহজে অনুষ্ঠান বা দল পরিচালনা করেন, তিনি প্রজেক্ট কো-অর্ডিনেশন বা অপারেশনস ক্ষেত্রে আগ্রহ খুঁজতে পারেন।",
      ],
      misconceptions: [
        {
          myth: "শুরুতেই সারাজীবনের জন্য একটিমাত্র ক্যারিয়ার ঠিক করে ফেলতে হয়।",
          reality: "বেশিরভাগ মানুষই কর্মজীবনে অভিজ্ঞতার সাথে সাথে পথ পরিবর্তন বা পরিমার্জন করেন।",
        },
        {
          myth: "যেকোনো একটি টেস্টই আপনার সঠিক ক্যারিয়ার বলে দিতে পারে।",
          reality: "টেস্ট শুধু আত্ম-প্রতিফলনের সূচনা করে; চূড়ান্ত সিদ্ধান্ত আসে বাস্তব অনুসন্ধান ও চর্চা থেকে।",
        },
      ],
      refs: [
        "O*NET Interest Profiler কাঠামো — ক্যারিয়ার অন্বেষণ সহায়িকা।",
        "আইএলও (ILO) যুব কর্মসংস্থান ও জীবন-দক্ষতা নির্দেশিকা।",
      ],
    },
    practice: {
      prompt:
        "Jot down 2 activities you lose track of time doing, 2 things friends ask your help with, and 1 impact you want your work to make. Then try the prototype Career Counselor.",
      promptBn:
        "এমন ২টি কাজের নাম লিখুন যা করতে গিয়ে সময় ভুলে যান, ২টি বিষয় যাতে বন্ধুরা আপনার সাহায্য নেয়, এবং আপনার কাজের মাধ্যমে কী ধরনের প্রভাব রাখতে চান তা লিখুন। এরপর 'ক্যারিয়ার কাউন্সেলর' প্রোটোটাইপ ব্যবহার করে সম্ভাব্য দিকগুলো দেখুন।",
      placeholder: "Activities I enjoy: ...\nWhat people ask me for: ...\nImpact I value: ...",
      placeholderBn: "পছন্দের কাজ: ...\nমানুষ যে বিষয়ে সাহায্য চায়: ...\nপছন্দের প্রভাব: ...",
      checklist: [
        "Named at least two genuine interests",
        "Identified observable strengths from real feedback",
        "Chosen one next exploration step (conversation or starter skill)",
      ],
      checklistBn: [
        "কমপক্ষে দুটি প্রকৃত আগ্রহ লিখেছি",
        "বাস্তব অভিজ্ঞতা থেকে নিজের দক্ষতা চিহ্নিত করেছি",
        "পরবর্তী একটি অনুসন্ধানের ধাপ ঠিক করেছি",
      ],
      companionTool: "career",
    },
    quiz: [
      {
        q: "What are the three lenses suggested for starting career discovery?",
        qBn: "ক্যারিয়ার অন্বেষণ শুরু করার জন্য কোন তিনটি দৃষ্টিকোণ ব্যবহারের পরামর্শ দেওয়া হয়েছে?",
        opts: [
          "Salary, title, and office location",
          "Interests, strengths, and values",
          "Grades, age, and trendiness",
        ],
        optsBn: [
          "বেতন, পদবি ও অফিসের অবস্থান",
          "আগ্রহ, দক্ষতা ও মূল্যবোধ",
          "নম্বর, বয়স ও জনপ্রিয়তা",
        ],
        correct: 1,
        explain: "Balancing interests, strengths, and values gives a grounded starting picture.",
        explainBn: "আগ্রহ, দক্ষতা ও মূল্যবোধের সমন্বয় একটি বাস্তবসম্মত প্রাথমিক দিকনির্দেশনা দেয়।",
      },
      {
        q: "How should you treat a Career Counselor suggestion?",
        qBn: "ক্যারিয়ার কাউন্সেলরের পরামর্শকে কীভাবে দেখা উচিত?",
        opts: [
          "As a fixed verdict you must follow",
          "As a starting prompt for deeper research and skill building",
        ],
        optsBn: [
          "অপরিবর্তনীয় চূড়ান্ত সিদ্ধান্ত হিসেবে",
          "আরও গবেষণা ও দক্ষতা অর্জনের প্রাথমিক দিকনির্দেশনা হিসেবে",
        ],
        correct: 1,
        explain: "Discovery tools help surface directions worth testing — never replace your own judgement.",
        explainBn: "এই টুলগুলো সম্ভাব্য পথ দেখায়, যা যাচাই করে সিদ্ধান্ত নেবেন আপনি নিজেই।",
      },
    ],
  },
  {
    id: "digital-rights-1",
    domain: "society",
    title: "Understanding Your Digital Rights & Everyday Privacy",
    titleBn: "ডিজিটাল অধিকার ও দৈনন্দিন অনলাইন গোপনীয়তা",
    desc: "Practical habits for protecting personal data, consent, and safe expression online.",
    descBn: "ব্যক্তিগত তথ্য সুরক্ষা, ডিজিটাল সম্মতি ও নিরাপদ অনলাইন আচরণের মৌলিক ধারণা।",
    duration: "20 min",
    durationMinutes: 20,
    difficulty: "Beginner",
    langTag: "EN",
    format: "Interactive Lesson",
    sections: {
      what: "Digital rights extend human rights — such as privacy, access to reliable information, and freedom from harassment — into phones, apps, and online spaces.",
      why: "Everyday actions like installing an app, sharing an ID photo, or posting in a group chat carry privacy consequences that affect safety, finances, and reputation.",
      core: [
        "Informed consent: Check why an app requests contacts, camera, or location permissions before tapping Allow.",
        "Data minimisation: Share only the details truly required; avoid sending national IDs or financial PINs over unverified chats.",
        "Respectful digital citizenship: Pause before forwarding unverified claims or sharing someone else's photo without permission.",
      ],
      examples: [
        "Denying microphone and contact access to a simple flashlight or calculator app.",
        "Checking source reliability before forwarding a health rumour in a family chat.",
      ],
      misconceptions: [
        {
          myth: "If an app is free, it collects nothing from you.",
          reality: "Free services frequently collect usage or behavioural data; checking permission settings puts control back in your hands.",
        },
      ],
      refs: [
        "UNESCO — Media and Information Literacy & Digital Citizenship resources.",
      ],
    },
    practice: {
      prompt: "Inspect two apps on your phone or browser today and list one unnecessary permission you can turn off.",
      placeholder: "App checked: ...\nPermission adjusted: ...",
      checklist: [
        "Reviewed app permissions for location or contacts",
        "Practised verifying one forwarded message before sharing",
      ],
    },
    quiz: [
      {
        q: "What is a sound habit when an unrelated utility app asks for your full contact list?",
        opts: [
          "Allow everything so it opens faster",
          "Deny permissions that are not needed for the app's core task",
        ],
        correct: 1,
        explain: "Limiting unnecessary permissions reduces unintended exposure of your and your contacts' information.",
      },
    ],
  },
  {
    id: "creative-writing-1",
    domain: "creativity",
    title: "Storytelling: Shaping a Short Personal Story",
    titleBn: "গল্প বলা: ছোট ও অর্থবহ গল্প কাঠামো তৈরি",
    desc: "Turn everyday observations into a compelling story with clear stakes and detail.",
    descBn: "দৈনন্দিন জীবনের অভিজ্ঞতা থেকে স্পষ্ট ও আকর্ষণীয় ছোট গল্প সাজানোর কৌশল।",
    duration: "20 min",
    durationMinutes: 20,
    difficulty: "Beginner",
    langTag: "EN",
    format: "Guided Practice",
    sections: {
      what: "Storytelling is organising events and sensory details so a listener feels why a moment mattered — useful in writing, interviews, and community leadership.",
      why: "Facts inform people, but stories help people remember and care. Learning simple narrative arcs sharpens both creative expression and clear communication.",
      core: [
        "Character & Want: Who is in the scene and what small or big thing do they hope to achieve?",
        "Turning Obstacle: What gets in the way and forces a choice or change?",
        "Specific Detail: One concrete sensory detail (a sound, colour, or line of dialogue) works better than five vague adjectives.",
      ],
      examples: [
        "Opening an interview answer with a specific 30-second story of solving a tricky customer problem.",
      ],
      misconceptions: [
        {
          myth: "Good stories require dramatic adventures or fancy vocabulary.",
          reality: "Everyday honest moments — told with clear focus and sensory detail — resonate most strongly.",
        },
      ],
      refs: [
        "Open educational creative-writing guides on narrative arc and concrete imagery.",
      ],
    },
    practice: {
      prompt: "Write a 4-sentence micro-story about a small challenge you overcame using one specific sensory detail.",
      placeholder: "Setting & want: ...\nObstacle: ...\nShift & ending: ...",
      checklist: [
        "Included a clear want or goal",
        "Used at least one concrete sensory detail",
      ],
    },
    quiz: [
      {
        q: "Which makes a short story more memorable?",
        opts: [
          "Packing every sentence with dramatic adjectives",
          "Using one specific sensory detail and a clear turning point",
        ],
        correct: 1,
        explain: "Specificity and a clear change keep listeners engaged far better than vague exaggeration.",
      },
    ],
  },
  {
    id: "math-foundations-1",
    domain: "academic",
    title: "Numbers in Everyday Life: Practical Percentages & Budgeting",
    titleBn: "দৈনন্দিন জীবনে গণিত: শতকরা হিসাব ও বাজেট",
    desc: "Use percentages, discounts, and simple tracking for smarter everyday financial choices.",
    descBn: "দৈনন্দিন কেনাকাটা, ছাড় ও পারিবারিক বাজেটের জন্য সহজ শতকরা হিসাবের ব্যবহারিক প্রয়োগ।",
    duration: "25 min",
    durationMinutes: 25,
    difficulty: "Beginner",
    langTag: "EN",
    format: "Interactive Lesson",
    sections: {
      what: "Everyday numeracy is applying simple percentages, ratios, and addition to compare prices, plan monthly expenses, and evaluate interest or discounts clearly.",
      why: "Clear comfort with percentages helps households avoid misleading 'big discount' tags, plan savings goals, and understand interest rates.",
      core: [
        "10% benchmark: To find 10% of any number, divide by 10. From 10%, you can estimate 5% (half) or 20% (double) in seconds.",
        "Comparing offers: Always compare the final price or unit cost — a 20% discount on an inflated base price may still cost more.",
        "50 / 30 / 20 awareness: Grouping monthly income into essentials, flexible wants, and savings creates instant visibility.",
      ],
      examples: [
        "Checking whether a 500g pack at 90 BDT or a 1kg pack at 165 BDT offers better value per gram.",
      ],
      misconceptions: [
        {
          myth: "A 20% price rise followed by a 20% discount returns you to the original price.",
          reality: "100 + 20% = 120; 20% off 120 is 24, leaving 96 — percentages depend on the current base.",
        },
      ],
      refs: [
        "OECD / INFE core financial literacy competencies for everyday numeracy.",
      ],
    },
    practice: {
      prompt: "Calculate mentally: If an item costs 600 and is discounted by 15%, what is 10%, 5%, and the final price?",
      placeholder: "10% of 600 = ...\n5% of 600 = ...\nFinal price = ...",
      checklist: [
        "Used the 10% mental benchmark",
        "Checked final price rather than percentage label alone",
      ],
    },
    quiz: [
      {
        q: "If a 1,000-unit item rises by 10% and then drops by 10%, what is the final price?",
        opts: ["1,000", "990", "1,010"],
        correct: 1,
        explain: "1,000 + 10% = 1,100. Then 10% of 1,100 is 110, leaving 990.",
      },
    ],
  },
  {
    id: "mental-health-1",
    domain: "mental-health",
    title: "Understanding Stress, Overwhelm & Emotional Regulation",
    titleBn: "মানসিক চাপ, অস্থিরতা ও আবেগ নিয়ন্ত্রণ বোঝা",
    desc: "Educational awareness on everyday stress, emotional signals, healthy coping habits, and when to reach out for trusted human or professional support.",
    descBn: "দৈনন্দিন মানসিক চাপ, আবেগের সংকেত, স্বাস্থ্যকর মোকাবিলার অভ্যাস এবং কখন বিশ্বস্ত মানুষ বা পেশাদার সহায়তা নেওয়া জরুরি তা জানুন।",
    duration: "25 min",
    durationMinutes: 25,
    difficulty: "Beginner",
    langTag: "EN/BN",
    format: "Interactive Lesson",
    flagship: true,
    sections: {
      what: "Mental health and emotional well-being describe how we think, feel, handle daily pressure, and connect with others. This lesson shares general education and self-care awareness — it is not a medical diagnosis or clinical treatment.",
      why: "Exams, family responsibilities, work pressure, and financial uncertainty affect people of every age. Recognising early signs of overwhelm helps us pause, use gentle coping habits, and seek support before stress builds up.",
      core: [
        "Stress vs. Burnout: Short-term stress can happen before a deadline or exam and settles afterward; ongoing exhaustion, irritability, or feeling detached over weeks is a signal to rest and talk to someone.",
        "Emotional awareness: Naming what you feel ('I feel overwhelmed' or 'I feel worried') reduces confusion and helps you choose a realistic next step.",
        "Grounding & gentle coping: Slow breathing, stepping away from screens, drinking water, talking to a trusted friend, or breaking a large task into one tiny step can calm immediate tension.",
        "When coping habits are not enough: If distress persists for weeks, disrupts sleep or daily life, or feels unsafe, self-help is not enough — reaching out to a doctor, qualified counsellor, or trusted adult is a wise, healthy step.",
      ],
      examples: [
        "Before an exam or presentation, noticing tight shoulders and taking 5 slow breaths while writing down just the first small task.",
        "A working parent noticing persistent exhaustion and asking a family member for help with daily responsibilities, or speaking with a healthcare professional.",
      ],
      misconceptions: [
        {
          myth: "Asking for help with stress or sadness means a person is weak.",
          reality: "Talking to a trusted friend, family member, teacher, or healthcare professional is a practical, courageous way to care for your health.",
        },
        {
          myth: "An online quiz or AI chat can diagnose a mental-health condition.",
          reality: "Only qualified health or mental-health professionals can assess or diagnose health conditions. Educational tools are for awareness only.",
        },
      ],
      refs: [
        "World Health Organization (WHO) — Mental health: strengthening our response & everyday stress-management education.",
        "Important note: If you or someone you know is in immediate distress, please contact a trusted person nearby, a qualified doctor, or verified local emergency/health services in your area.",
      ],
    },
    sectionsBn: {
      what: "মানসিক স্বাস্থ্য ও সুস্থতা বলতে বোঝায় আমরা কীভাবে চিন্তা করি, অনুভব করি, দৈনন্দিন চাপ সামলাই এবং অন্যের সাথে সম্পর্ক বজায় রাখি। এই পাঠটি কেবল শিক্ষামূলক সচেতনতার জন্য — এটি কোনো রোগ নির্ণয় বা চিকিৎসা নয়।",
      why: "পরীক্ষা, পারিবারিক দায়িত্ব, কাজের চাপ বা আর্থিক অনিশ্চয়তা সব বয়সের মানুষকেই প্রভাবিত করে। মানসিক চাপের প্রাথমিক সংকেত চিনতে পারলে সময়মতো বিশ্রাম ও সহায়তা নেওয়া সহজ হয়।",
      core: [
        "স্বাভাবিক চাপ বনাম অতিরিক্ত ক্লান্তি (Burnout): পরীক্ষার আগে বা কাজের সময় স্বল্পমেয়াদী চাপ স্বাভাবিক; কিন্তু সপ্তাহের পর সপ্তাহ ক্লান্তি, খিটখিটে ভাব বা কিছুই ভালো না লাগা বিশ্রাম ও সহায়তা নেওয়ার সংকেত।",
        "আবেগকে নাম দেওয়া: 'আমি এখন খুব চাপে আছি' বা 'আমি চিন্তিত' — এভাবে অনুভূতিকে স্পষ্টভাবে চিনতে পারলে মন কিছুটা হালকা হয়।",
        "সহজ মোকাবিলার অভ্যাস: ধীর শ্বাস-প্রশ্বাস, কিছুক্ষণ স্ক্রিন থেকে দূরে থাকা, পর্যাপ্ত পানি পান, বিশ্বস্ত কারও সাথে কথা বলা এবং বড় কাজকে ছোট একটি ধাপে ভাগ করা।",
        "কখন পেশাদার সাহায্য প্রয়োজন: কষ্ট বা অস্থিরতা যদি দীর্ঘদিন থাকে, ঘুম বা দৈনন্দিন কাজে ব্যাঘাত ঘটায় বা অনিরাপদ মনে হয়, তবে অবশ্যই চিকিৎসক, মানসিক স্বাস্থ্য বিশেষজ্ঞ বা বিশ্বস্ত অভিভাবকের সাথে কথা বলুন।",
      ],
      examples: [
        "পরীক্ষার আগে অস্থির লাগলে ৫ বার ধীর শ্বাস নিয়ে শুধু প্রথম ছোট অধ্যায়টি শুরু করা।",
        "টানা কয়েক সপ্তাহ মন খারাপ বা ক্লান্তি থাকলে পরিবারের বিশ্বস্ত কারও সাথে শেয়ার করা এবং চিকিৎসকের পরামর্শ নেওয়া।",
      ],
      misconceptions: [
        {
          myth: "মানসিক চাপ বা কষ্টের কথা বললে মানুষ দুর্বল প্রমাণিত হয়।",
          reality: "বিশ্বস্ত মানুষ, শিক্ষক বা চিকিৎসকের কাছে সহায়তা চাওয়া নিজের সুস্থতার প্রতি দায়িত্বশীলতার পরিচয়।",
        },
        {
          myth: "অনলাইন কুইজ বা চ্যাটবট মানসিক রোগ নির্ণয় করতে পারে।",
          reality: "কোনো কুইজ বা এআই কখনো রোগ নির্ণয় করতে পারে না; কেবল যোগ্য স্বাস্থ্য বিশেষজ্ঞই সঠিক মূল্যায়ন করতে পারেন।",
        },
      ],
      refs: [
        "বিশ্ব স্বাস্থ্য সংস্থা (WHO) — মানসিক স্বাস্থ্য ও চাপ ব্যবস্থাপনা বিষয়ক শিক্ষামূলক নির্দেশিকা।",
        "গুরুত্বপূর্ণ: কেউ যদি তীব্র মানসিক সংকটে থাকেন, তবে অনুগ্রহ করে কাছের বিশ্বস্ত মানুষ, চিকিৎসক বা আপনার এলাকার যাচাইকৃত জরুরি স্বাস্থ্যসেবার সাথে যোগাযোগ করুন।",
      ],
    },
    practice: {
      prompt:
        "Reflect gently (for your own awareness only): Write down one healthy habit that helps you unwind after a tiring day, and name one trusted person you can talk to when things feel heavy.",
      promptBn:
        "নিজের সচেতনতার জন্য লিখুন: ক্লান্তিকর দিনের পর মন হালকা করতে সাহায্য করে এমন একটি স্বাস্থ্যকর অভ্যাস এবং মন খারাপ হলে কথা বলতে পারেন এমন একজন বিশ্বস্ত মানুষের নাম/সম্পর্ক।",
      placeholder: "Unwind habit: ...\nTrusted person I can talk to: ...",
      placeholderBn: "মন হালকা করার অভ্যাস: ...\nবিশ্বস্ত মানুষ: ...",
      checklist: [
        "Practised 3 slow, steady breaths without checking a screen",
        "Identified one trusted person or professional avenue for support",
      ],
      checklistBn: [
        "স্ক্রিন ছাড়া ৩ বার ধীর ও শান্ত শ্বাস নেওয়ার অনুশীলন করেছি",
        "প্রয়োজনে কথা বলার মতো একজন বিশ্বস্ত মানুষ চিহ্নিত করেছি",
      ],
    },
    quiz: [
      {
        q: "What should you do if stress or emotional distress lasts for weeks and disrupts daily life?",
        qBn: "মানসিক চাপ বা কষ্ট যদি কয়েক সপ্তাহ ধরে চলতে থাকে এবং দৈনন্দিন কাজে ব্যাঘাত ঘটায়, তবে কী করা উচিত?",
        opts: [
          "Keep it completely secret and rely only on self-help tips",
          "Reach out to a trusted person, doctor, or qualified mental-health professional",
        ],
        optsBn: [
          "সম্পূর্ণ গোপন রেখে শুধু নিজেই চেষ্টা চালিয়ে যাওয়া",
          "বিশ্বস্ত মানুষ, চিকিৎসক বা যোগ্য মানসিক স্বাস্থ্য বিশেষজ্ঞের সহায়তা নেওয়া",
        ],
        correct: 1,
        explain: "Self-care habits help everyday stress, but persistent distress deserves trusted human and professional support.",
        explainBn: "দৈনন্দিন অভ্যাস সাধারণ চাপ কমায়, তবে দীর্ঘস্থায়ী কষ্টে বিশ্বস্ত মানুষ ও পেশাদার সহায়তা নেওয়া জরুরি।",
      },
      {
        q: "Can an educational quiz or AI companion diagnose a mental-health condition?",
        qBn: "কোনো শিক্ষামূলক কুইজ বা এআই সহচর কি মানসিক স্বাস্থ্য পরিস্থিতি নির্ণয় (Diagnose) করতে পারে?",
        opts: [
          "Yes, a short quiz gives a medical diagnosis",
          "No — only qualified professionals can assess or diagnose health conditions",
        ],
        optsBn: [
          "হ্যাঁ, ছোট কুইজ থেকেই রোগ নির্ণয় করা যায়",
          "না — কেবল যোগ্য স্বাস্থ্য বিশেষজ্ঞই মূল্যায়ন বা রোগ নির্ণয় করতে পারেন",
        ],
        correct: 1,
        explain: "Agami's lessons and Ask Agami are strictly educational and never replace qualified clinical care.",
        explainBn: "আগামীর পাঠ ও সহায়তা কেবল শিক্ষামূলক সচেতনতার জন্য, চিকিৎসকের বিকল্প নয়।",
      },
    ],
  },
  {
    id: "mental-health-2",
    domain: "mental-health",
    title: "Healthy Boundaries, Sleep Routines & Supporting a Friend",
    titleBn: "সুস্থ সীমারেখা, ঘুমের রুটিন ও বন্ধুকে সহায়তা করা",
    desc: "Practical ways to set respectful boundaries, protect rest and digital well-being, and listen safely when a friend is struggling.",
    descBn: "সম্মানজনক সীমারেখা তৈরি, ঘুম ও ডিজিটাল সুস্থতা রক্ষা এবং কোনো বন্ধু কষ্টে থাকলে কীভাবে নিরাপদভাবে পাশে থাকবেন তা জানুন।",
    duration: "20 min",
    durationMinutes: 20,
    difficulty: "Beginner",
    langTag: "EN/BN",
    format: "Guided Practice",
    sections: {
      what: "Healthy boundaries, steady sleep routines, and compassionate listening are everyday habits that protect emotional energy and strengthen respectful relationships.",
      why: "Constant late-night scrolling, saying 'yes' to every demand, or feeling unsure how to respond when a friend is upset can quietly drain well-being.",
      core: [
        "Respectful boundaries: Saying 'I need time to rest tonight, let's talk tomorrow' protects your energy without being unkind.",
        "Sleep & digital well-being: Keeping a consistent wake-up time and pausing bright screens 30 minutes before sleep supports calmer mood and focus.",
        "Supporting a friend safely: Listen without judging or rushing to 'fix' everything. Acknowledge their feelings and encourage connecting with a trusted adult, family member, or qualified professional — you do not have to carry someone else's crisis alone.",
      ],
      examples: [
        "Silencing non-urgent group notifications after 10:30 PM to protect sleep.",
        "Telling a stressed friend: 'I'm really glad you told me. Let's talk to a counsellor or trusted family member together.'",
      ],
      misconceptions: [
        {
          myth: "Being a good friend means solving every problem yourself and keeping serious safety worries secret.",
          reality: "Listening warmly matters, and involving a trusted adult or professional when someone is unsafe is an act of care, not betrayal.",
        },
      ],
      refs: [
        "WHO — Adolescent and adult mental health promotion & supportive listening guidance.",
      ],
    },
    sectionsBn: {
      what: "সুস্থ সীমারেখা, নিয়মিত ঘুম ও সহানুভূতিশীলভাবে শোনা — এগুলো প্রতিদিনের এমন অভ্যাস যা মানসিক শক্তি ও পারস্পরিক সম্পর্ককে সুস্থ রাখে।",
      why: "রাত জেগে অতিরিক্ত মোবাইল ব্যবহার, সব অনুরোধে 'হ্যাঁ' বলা বা বন্ধুর মন খারাপ হলে কী বলবেন তা না জানা — এসবই মানসিক ক্লান্তি বাড়াতে পারে।",
      core: [
        "সম্মানজনক সীমারেখা: 'আমার আজ বিশ্রাম দরকার, আমরা কাল কথা বলি' — এভাবে ভদ্রভাবে নিজের সময় রক্ষা করা যায়।",
        "ঘুম ও ডিজিটাল সুস্থতা: প্রতিদিন নির্দিষ্ট সময়ে ওঠা এবং ঘুমের ৩০ মিনিট আগে স্ক্রিন বন্ধ রাখলে মন শান্ত ও সতেজ থাকে।",
        "বন্ধুকে নিরাপদ সহায়তা: বিচার না করে বা সবকিছু একাই সমাধান করার চেষ্টা না করে মন দিয়ে শুনুন। প্রয়োজনে বিশ্বস্ত অভিভাবক, শিক্ষক বা পেশাদার সহায়তা নিতে উৎসাহিত করুন।",
      ],
      examples: [
        "রাত ১০:৩০-এর পর অপ্রয়োজনীয় নোটিফিকেশন মিউট রেখে ঘুমের প্রস্তুতি নেওয়া।",
        "কষ্টে থাকা বন্ধুকে বলা: 'তুমি আমাকে বলেছো এতে ভালো লাগছে; চলো আমরা বিশ্বস্ত কারও বা চিকিৎসকের পরামর্শ নিই।'",
      ],
      misconceptions: [
        {
          myth: "ভালো বন্ধু হতে হলে বন্ধুর সব সমস্যা একাই সমাধান করতে হয় এবং বিপজ্জনক কথাও গোপন রাখতে হয়।",
          reality: "মন দিয়ে শোনা গুরুত্বপূর্ণ, তবে কেউ অনিরাপদ অবস্থায় থাকলে বিশ্বস্ত বড় মানুষ বা পেশাদারকে জানানো প্রকৃত দায়িত্বশীলতা।",
        },
      ],
      refs: [
        "বিশ্ব স্বাস্থ্য সংস্থা (WHO) — সহায়ক শ্রবণ ও মানসিক সুস্থতা বিষয়ক শিক্ষামূলক তথ্য।",
      ],
    },
    practice: {
      prompt: "Write down one polite boundary sentence you can use this week, or one sleep-routine adjustment you want to try.",
      promptBn: "এই সপ্তাহে ব্যবহার করার মতো একটি ভদ্র সীমারেখা বাক্য অথবা ঘুমের রুটিনের একটি ছোট পরিবর্তন লিখে রাখুন।",
      placeholder: "Polite boundary or sleep habit: ...",
      placeholderBn: "সীমারেখা বাক্য বা ঘুমের অভ্যাস: ...",
      checklist: [
        "Chose a realistic screen-free wind-down window before sleep",
        "Remembered to involve trusted adults/professionals if a friend is in serious distress",
      ],
      checklistBn: [
        "ঘুমের আগে স্ক্রিন-মুক্ত একটি শান্ত সময় ঠিক করেছি",
        "কোনো বন্ধু গভীর সংকটে থাকলে বিশ্বস্ত মানুষ বা পেশাদারকে যুক্ত করার কথা মনে রেখেছি",
      ],
    },
    quiz: [
      {
        q: "When a friend shares that they are feeling deeply overwhelmed or unsafe, what is the healthiest response?",
        qBn: "কোনো বন্ধু যদি খুব অস্থির বা অনিরাপদ বোধ করার কথা জানায়, তবে সবচেয়ে সুস্থ পদক্ষেপ কী?",
        opts: [
          "Promise to keep everything secret and try to handle a crisis completely alone",
          "Listen without judging and help connect them with a trusted adult, family member, or qualified professional",
        ],
        optsBn: [
          "সবকিছু গোপন রেখে একাই পুরো সংকট সামলানোর চেষ্টা করা",
          "বিচার না করে মন দিয়ে শোনা এবং বিশ্বস্ত অভিভাবক, শিক্ষক বা পেশাদার সহায়তার সাথে যুক্ত হতে সাহায্য করা",
        ],
        correct: 1,
        explain: "Supportive listening paired with trusted human or professional help keeps both you and your friend safe.",
        explainBn: "সহানুভূতিশীল শ্রবণের পাশাপাশি বিশ্বস্ত মানুষ ও পেশাদার সহায়তা যুক্ত করা সবার নিরাপত্তার জন্য জরুরি।",
      },
    ],
  },
];

export function getLessonById(id: string): LessonItem | undefined {
  return LESSONS.find((l) => l.id === id);
}
