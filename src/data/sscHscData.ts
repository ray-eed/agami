export type AcademicStage = "exploring" | "studying" | "transitioning";
export type AcademicGroup = "science" | "business" | "humanities" | "other" | "unsure";

export interface AcademicSector {
  id: string;
  nameEn: string;
  nameBn: string;
  whatPeopleDoEn: string;
  whatPeopleDoBn: string;
  rolesEn: string[];
  rolesBn: string[];
  skillsEn: string[];
  skillsBn: string[];
  subjectsEn: string;
  subjectsBn: string;
  overlappingGroups: AcademicGroup[];
  creativeLink?: boolean;
  lessonIds: string[];
  nextStepsEn: string;
  nextStepsBn: string;
}

export type SscHscStage = AcademicStage;
export type SscHscGroup = AcademicGroup;
export type SscHscSector = AcademicSector;

export const ACADEMIC_SECTORS: AcademicSector[] = [
  {
    id: "stem-research",
    nameEn: "Science, Technology, Engineering & Research",
    nameBn: "বিজ্ঞান, প্রযুক্তি, প্রকৌশল ও গবেষণা",
    whatPeopleDoEn: "Design physical or digital systems, test materials, solve infrastructure problems, and conduct lab/field research.",
    whatPeopleDoBn: "প্রকৌশল ও কারিগরি অবকাঠামো তৈরি, ল্যাব বা মাঠপর্যায়ের গবেষণা এবং বৈজ্ঞানিক সমস্যা সমাধান।",
    rolesEn: ["Civil/Electrical Engineer", "Lab Researcher", "Renewable Energy Technician", "Quality Analyst"],
    rolesBn: ["প্রকৌশলী", "গবেষক", "নবায়নযোগ্য জ্বালানি টেকনিশিয়ান", "মান নিয়ন্ত্রণ বিশ্লেষক"],
    skillsEn: ["Analytical reasoning", "Technical communication", "Everyday maths"],
    skillsBn: ["বিশ্লেষণাত্মক চিন্তা", "কারিগরি যোগাযোগ", "ব্যবহারিক গণিত"],
    subjectsEn: "Often connects with Physics, Chemistry, Higher Maths, and ICT (verify specific program rules).",
    subjectsBn: "সাধারণত পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত ও আইসিটির সাথে যুক্ত (ভর্তির নিয়ম প্রতিষ্ঠানভেদে যাচাই করুন)।",
    overlappingGroups: ["science", "other", "unsure"],
    lessonIds: ["math-foundations-1", "career-discovery-1"],
    nextStepsEn: "Compare university engineering tracks with diploma/polytechnic pathways and speak to a practitioner.",
    nextStepsBn: "বিশ্ববিদ্যালয় প্রকৌশল ও পলিটেকনিক/ডিপ্লোমা পথগুলোর মধ্যে তুলনা করুন এবং সংশ্লিষ্ট কারও সাথে কথা বলুন।",
  },
  {
    id: "health-medicine",
    nameEn: "Medicine, Health & Life Sciences",
    nameBn: "চিকিৎসা, স্বাস্থ্যসেবা ও জীববিজ্ঞান",
    whatPeopleDoEn: "Care for patients, support public health campaigns, work in diagnostics, pharmacy, nursing, or nutrition.",
    whatPeopleDoBn: "রোগীর সেবা, জনস্বাস্থ্য সচেতনতা, ডায়াগনস্টিকস, ফার্মেসি, নার্সিং বা পুষ্টি নিয়ে কাজ।",
    rolesEn: ["Physician / Nurse", "Pharmacist", "Public Health Coordinator", "Lab Technologist"],
    rolesBn: ["চিকিৎসক / নার্স", "ফার্মাসিস্ট", "জনস্বাস্থ্য সমন্বয়ক", "ল্যাব টেকনোলজিস্ট"],
    skillsEn: ["Hygiene & safety precision", "Empathetic communication", "Calm under pressure"],
    skillsBn: ["নিরাপত্তা ও পরিচ্ছন্নতা", "সহমর্মিতাপূর্ণ যোগাযোগ", "চাপের মধ্যে শান্ত থাকা"],
    subjectsEn: "Clinical programs often look for Biology/Science, while public health coordination welcomes broader backgrounds.",
    subjectsBn: "ক্লিনিক্যাল বিষয়ে সাধারণত জীববিজ্ঞান থাকে, তবে জনস্বাস্থ্য ব্যবস্থাপনায় বিভিন্ন বিভাগ থেকেও আসা যায়।",
    overlappingGroups: ["science", "humanities", "other", "unsure"],
    lessonIds: ["first-aid-1", "public-speaking-1"],
    nextStepsEn: "Explore both clinical roles and community health/allied health fields; verify official medical/university circulars.",
    nextStepsBn: "চিকিৎসা ছাড়াও নার্সিং, অ্যালাইড হেলথ ও জনস্বাস্থ্য ক্ষেত্র সম্পর্কে জানুন এবং সরকারি/বিশ্ববিদ্যালয় সার্কুলার যাচাই করুন।",
  },
  {
    id: "agri-env",
    nameEn: "Agriculture, Environment & Sustainability",
    nameBn: "কৃষি, পরিবেশ ও টেকসই উন্নয়ন",
    whatPeopleDoEn: "Improve crop resilience, manage water/climate adaptation, support agribusiness, or work on conservation.",
    whatPeopleDoBn: "আধুনিক কৃষি, জলবায়ু পরিবর্তন মোকাবিলা, পরিবেশ সংরক্ষণ ও কৃষি-ব্যবসা উন্নয়ন।",
    rolesEn: ["Agronomist", "Environmental Officer", "Agri-entrepreneur", "Climate Resilience Coordinator"],
    rolesBn: ["কৃষিবিদ", "পরিবেশ কর্মকর্তা", "কৃষি উদ্যোক্তা", "জলবায়ু অভিযোজন সমন্বয়ক"],
    skillsEn: ["Field observation", "Budgeting & planning", "Community outreach"],
    skillsBn: ["মাঠপর্যায়ের পর্যবেক্ষণ", "বাজেট ও পরিকল্পনা", "জনসচেতনতা তৈরি"],
    subjectsEn: "Connects Science, Geography, Economics, and Agriculture Studies.",
    subjectsBn: "বিজ্ঞান, ভূগোল, অর্থনীতি ও কৃষিশিক্ষার সাথে সম্পর্কিত।",
    overlappingGroups: ["science", "business", "humanities", "other"],
    lessonIds: ["math-foundations-1", "career-discovery-1"],
    nextStepsEn: "Look into agricultural universities, environmental NGOs, and sustainable agri-supply chains in Bangladesh.",
    nextStepsBn: "বাংলাদেশের কৃষি বিশ্ববিদ্যালয়, পরিবেশবাদী সংস্থা ও টেকসই কৃষি-উদ্যোগ সম্পর্কে খোঁজ নিন।",
  },
  {
    id: "business-finance",
    nameEn: "Business, Accounting, Finance & Entrepreneurship",
    nameBn: "ব্যবসা, হিসাববিজ্ঞান, অর্থনীতি ও উদ্যোক্তা উন্নয়ন",
    whatPeopleDoEn: "Manage finances, audit accounts, run small or large enterprises, or support banking and fintech.",
    whatPeopleDoBn: "আর্থিক ব্যবস্থাপনা, হিসাবরক্ষণ, ব্যাংকিং, ফিনটেক এবং ছোট বা বড় ব্যবসা পরিচালনা।",
    rolesEn: ["Accountant", "Financial Analyst", "Small Business Founder", "Banking Officer"],
    rolesBn: ["হিসাবরক্ষক", "আর্থিক বিশ্লেষক", "উদ্যোক্তা", "ব্যাংকিং কর্মকর্তা"],
    skillsEn: ["Practical percentages & budgeting", "Clear pitching", "Ethical decision-making"],
    skillsBn: ["শতকরা ও বাজেট হিসাব", "স্পষ্ট উপস্থাপনা", "নৈতিক সিদ্ধান্ত গ্রহণ"],
    subjectsEn: "Strongly linked with Accounting, Finance, Business Organization, and Mathematics — open across groups at many institutions.",
    subjectsBn: "হিসাববিজ্ঞান, ফিন্যান্স, ব্যবসায় সংগঠন ও গণিতের সাথে যুক্ত — অনেক প্রতিষ্ঠানে অন্য বিভাগ থেকেও পড়া যায়।",
    overlappingGroups: ["business", "science", "humanities", "other", "unsure"],
    lessonIds: ["math-foundations-1", "public-speaking-1"],
    nextStepsEn: "Practise household/small-shop budgeting and explore BBA, Finance, or professional accounting tracks.",
    nextStepsBn: "বাজেট তৈরি অনুশীলন করুন এবং বিবিএ, ফিন্যান্স বা পেশাদার অ্যাকাউন্টিং পথগুলো সম্পর্কে জানুন।",
  },
  {
    id: "econ-marketing",
    nameEn: "Economics, Management, Marketing & Supply Chain",
    nameBn: "অর্থনীতি, ব্যবস্থাপনা, মার্কেটিং ও সাপ্লাই চেইন",
    whatPeopleDoEn: "Understand markets, coordinate logistics/exports, brand products, and lead organizational teams.",
    whatPeopleDoBn: "বাজার বিশ্লেষণ, পণ্য পরিবহন ও সাপ্লাই চেইন সমন্বয়, ব্র্যান্ডিং এবং দল পরিচালনা।",
    rolesEn: ["Supply Chain Coordinator", "Marketing Strategist", "Operations Manager", "Economic Researcher"],
    rolesBn: ["সাপ্লাই চেইন সমন্বয়ক", "মার্কেটিং কৌশলবিদ", "অপারেশনস ম্যানেজার", "অর্থনীতি গবেষক"],
    skillsEn: ["Persuasive communication", "Numerical literacy", "Problem-solving"],
    skillsBn: ["যুক্তিপূর্ণ যোগাযোগ", "সংখ্যা বিশ্লেষণ", "সমস্যা সমাধান"],
    subjectsEn: "Connects Economics, Management, Statistics, and Communication.",
    subjectsBn: "অর্থনীতি, ব্যবস্থাপনা, পরিসংখ্যান ও যোগাযোগের সাথে যুক্ত।",
    overlappingGroups: ["business", "humanities", "science"],
    lessonIds: ["public-speaking-1", "career-discovery-1"],
    nextStepsEn: "Read about Bangladesh's export/supply chain sectors and practise structured pitching.",
    nextStepsBn: "বাংলাদেশের রপ্তানি ও সাপ্লাই চেইন খাত সম্পর্কে জানুন এবং উপস্থাপনা চর্চা করুন।",
  },
  {
    id: "law-governance",
    nameEn: "Law, Public Service, Governance & Policy",
    nameBn: "আইন, জনসেবা, সুশাসন ও নীতিনির্ধারণ",
    whatPeopleDoEn: "Advocate for legal rights, administer public programs, research civic policy, or work in civil service.",
    whatPeopleDoBn: "আইনি অধিকার রক্ষা, জনপ্রশাসন পরিচালনা, নীতিনির্ধারণী গবেষণা এবং সিভিল সার্ভিসে কাজ।",
    rolesEn: ["Legal Advocate", "Public Policy Analyst", "Civil Service Officer", "Human Rights Coordinator"],
    rolesBn: ["আইনজীবী", "পলিসি বিশ্লেষক", "জনপ্রশাসন কর্মকর্তা", "মানবাধিকার সমন্বয়ক"],
    skillsEn: ["Logos & structured argument", "Digital & civic rights", "Careful reading"],
    skillsBn: ["যুক্তি ও তথ্যভিত্তিক বক্তব্য", "নাগরিক ও ডিজিটাল অধিকার", "গভীর পাঠাভ্যাস"],
    subjectsEn: "Often connects with Civics, History, Economics, and Languages — Law programs typically accept students across groups.",
    subjectsBn: "পৌরনীতি, ইতিহাস, অর্থনীতি ও ভাষার সাথে যুক্ত — সাধারণত সব বিভাগ থেকেই আইন পড়া যায় (প্রতিষ্ঠানভেদে যাচাই করুন)।",
    overlappingGroups: ["humanities", "business", "science", "other", "unsure"],
    lessonIds: ["digital-rights-1", "public-speaking-1"],
    nextStepsEn: "Practise Logos-based persuasive speaking and read about civic/digital rights.",
    nextStepsBn: "তথ্যভিত্তিক বক্তব্য দেওয়া অনুশীলন করুন এবং নাগরিক ও ডিজিটাল অধিকার সম্পর্কে পড়ুন।",
  },
  {
    id: "edu-social",
    nameEn: "Education, Psychology & Social Sciences",
    nameBn: "শিক্ষা, মনোবিজ্ঞান ও সমাজবিজ্ঞান",
    whatPeopleDoEn: "Teach, design learning materials, counsel learners, or research social and behavioural trends.",
    whatPeopleDoBn: "শিক্ষকতা, শিক্ষাসামগ্রী তৈরি, শিক্ষার্থীদের পরামর্শ সহায়তা এবং সামাজিক ও আচরণগত গবেষণা।",
    rolesEn: ["Teacher / Trainer", "Curriculum Designer", "School Counsellor", "Social Researcher"],
    rolesBn: ["শিক্ষক / প্রশিক্ষক", "পাঠ্যক্রম নির্মাতা", "কাউন্সেলর", "সমাজ গবেষক"],
    skillsEn: ["Clear explanation", "Empathy & active listening", "Storytelling"],
    skillsBn: ["সহজভাবে বোঝানো", "সহমর্মিতা", "গল্প বলা"],
    subjectsEn: "Open across Humanities, Science, and Business backgrounds.",
    subjectsBn: "মানবিক, বিজ্ঞান ও ব্যবসায় শিক্ষা — সব পটভূমি থেকেই প্রবেশ করা যায়।",
    overlappingGroups: ["humanities", "science", "business", "other"],
    lessonIds: ["public-speaking-1", "career-discovery-1"],
    nextStepsEn: "Try explaining a tricky topic to a younger learner in plain Bangla or English.",
    nextStepsBn: "সহজ বাংলা বা ইংরেজিতে একটি জটিল বিষয় ছোট কাউকে বুঝিয়ে বলার অনুশীলন করুন।",
  },
  {
    id: "media-comms",
    nameEn: "Media, Journalism, Communication & Development",
    nameBn: "মিডিয়া, সাংবাদিকতা, যোগাযোগ ও উন্নয়ন খাত",
    whatPeopleDoEn: "Report verified stories, manage NGO/development communications, or produce public-interest media.",
    whatPeopleDoBn: "সত্যতা যাচাই করে সংবাদ পরিবেশন, উন্নয়ন সংস্থার যোগাযোগ পরিচালনা এবং জনস্বার্থমূলক মিডিয়া তৈরি।",
    rolesEn: ["Journalist", "Development Communications Officer", "Documentary Producer", "PR Specialist"],
    rolesBn: ["সাংবাদিক", "উন্নয়ন যোগাযোগ কর্মকর্তা", "তথ্যচিত্র নির্মাতা", "জনসংযোগ বিশেষজ্ঞ"],
    skillsEn: ["Source verification", "Storytelling", "Interview & public speaking"],
    skillsBn: ["তথ্য যাচাই", "গল্প বলা", "সাক্ষাৎকার ও উপস্থাপনা"],
    subjectsEn: "Welcomes learners from all academic study backgrounds with strong writing and curiosity.",
    subjectsBn: "লেখালেখি ও কৌতূহল থাকলে যেকোনো একাডেমিক পটভূমি থেকেই এই খাতে আসা যায়।",
    overlappingGroups: ["humanities", "business", "science", "other", "unsure"],
    creativeLink: true,
    lessonIds: ["creative-writing-1", "digital-rights-1"],
    nextStepsEn: "Practise fact-checking digital claims and drafting a concise 60-second story.",
    nextStepsBn: "ডিজিটাল তথ্য যাচাই করার অভ্যাস গড়ে তুলুন এবং ৬০ সেকেন্ডের একটি স্পষ্ট প্রতিবেদন লিখুন।",
  },
  {
    id: "creative-industries",
    nameEn: "Design, Visual Arts, Architecture, Animation, Film & Writing",
    nameBn: "ডিজাইন, চারুকলা, স্থাপত্য, অ্যানিমেশন, চলচ্চিত্র ও লেখালেখি",
    whatPeopleDoEn: "Create visual identities, spaces, books, animations, films, and digital user experiences.",
    whatPeopleDoBn: "ভিজ্যুয়াল ডিজাইন, স্থাপত্য, বই, অ্যানিমেশন, চলচ্চিত্র এবং ডিজিটাল অভিজ্ঞতা নির্মাণ।",
    rolesEn: ["UI/UX or Graphic Designer", "Architect", "Animator / Filmmaker", "Author / Copywriter"],
    rolesBn: ["গ্রাফিক বা UI/UX ডিজাইনার", "স্থপতি", "অ্যানিমেটর / নির্মাতা", "লেখক"],
    skillsEn: ["Visual & narrative craft", "Critique & iteration", "Client communication"],
    skillsBn: ["সৃজনশীল দক্ষতা", "পরিমার্জন ও অনুশীলন", "ক্লায়েন্ট যোগাযোগ"],
    subjectsEn: "Creative is an interest/career pathway across groups (note: Architecture often requires Science/Maths — verify institution rules).",
    subjectsBn: "সৃজনশীলতা সব বিভাগের জন্যই উন্মুক্ত আগ্রহ (তবে স্থাপত্যের মতো নির্দিষ্ট বিষয়ে বিজ্ঞান/গণিত লাগতে পারে — প্রতিষ্ঠানের নিয়ম যাচাই করুন)।",
    overlappingGroups: ["humanities", "science", "business", "other", "unsure"],
    creativeLink: true,
    lessonIds: ["creative-writing-1", "public-speaking-1"],
    nextStepsEn: "Build a small portfolio of 3–5 honest sample works alongside your regular studies.",
    nextStepsBn: "নিয়মিত পড়াশোনার পাশাপাশি ৩-৫টি মৌলিক কাজের ছোট পোর্টফোলিও তৈরি করুন।",
  },
  {
    id: "computing-ai",
    nameEn: "Computing, Data, AI & Digital Careers",
    nameBn: "কম্পিউটিং, ডেটা, এআই ও ডিজিটাল ক্যারিয়ার",
    whatPeopleDoEn: "Build software, secure digital networks, analyse data, and apply AI tools responsibly.",
    whatPeopleDoBn: "সফটওয়্যার তৈরি, সাইবার নিরাপত্তা, ডেটা বিশ্লেষণ এবং দায়িত্বশীলভাবে এআই প্রযুক্তি ব্যবহার।",
    rolesEn: ["Software Developer", "Data Analyst", "Cybersecurity Specialist", "Digital Product Designer"],
    rolesBn: ["সফটওয়্যার ডেভেলপার", "ডেটা বিশ্লেষক", "সাইবার নিরাপত্তা বিশেষজ্ঞ", "ডিজিটাল প্রোডাক্ট ডিজাইনার"],
    skillsEn: ["Logical breakdown", "Digital rights & safety", "Continuous self-learning"],
    skillsBn: ["যুক্তিপূর্ণ বিশ্লেষণ", "ডিজিটাল নিরাপত্তা", "নিরবচ্ছিন্ন শেখার মানসিকতা"],
    subjectsEn: "ICT is taught across groups; CS degrees often look for Science/Maths, while skills-based digital & no-code/design roles welcome all.",
    subjectsBn: "আইসিটি সব বিভাগেই রয়েছে; কম্পিউটার সায়েন্স ডিগ্রিতে প্রায়ই বিজ্ঞান/গণিত লাগে, তবে দক্ষতাভিত্তিক ডিজিটাল ক্যারিয়ার সবার জন্য উন্মুক্ত।",
    overlappingGroups: ["science", "business", "humanities", "other", "unsure"],
    lessonIds: ["digital-rights-1", "math-foundations-1"],
    nextStepsEn: "Strengthen everyday numeracy and digital privacy habits, then build one small digital project.",
    nextStepsBn: "গণিত ও ডিজিটাল নিরাপত্তার ভিত্তি মজবুত করুন এবং ছোট একটি ডিজিটাল প্রজেক্ট তৈরি করে দেখুন।",
  },
];

export const SSC_HSC_SECTORS = ACADEMIC_SECTORS;
