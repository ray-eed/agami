import React from "react";

interface IllustrationProps {
  lang?: "en" | "bn";
}

export const HeroEditorialIllustration: React.FC<IllustrationProps> = ({ lang = "bn" }) => {
  const bn = lang === "bn";
  return (
    <svg
      viewBox="0 0 460 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        bn
          ? "আগামী শেখার পথ: জীবন দক্ষতা, জিজ্ঞাসা ও অনুশীলনের চিত্র"
          : "Illustration of Agami practical learning pathways, reflection, and growth"
      }
    >
      <rect x="8" y="8" width="444" height="374" rx="24" fill="#F5F3E7" stroke="#CAC4DB" strokeWidth="1.5" />
      <circle cx="366" cy="92" r="56" fill="#CAC4DB" opacity="0.45" />
      <circle cx="102" cy="295" r="64" fill="#D3C187" opacity="0.28" />
      <circle cx="354" cy="298" r="42" fill="#9D779B" opacity="0.22" />

      {/* Connecting celestial path */}
      <path
        d="M84 268 C142 268, 148 168, 224 168 C294 168, 304 114, 366 114"
        stroke="#2A3853"
        strokeWidth="2.2"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />

      {/* Card 1: First Aid */}
      <g transform="translate(36, 48)">
        <rect width="198" height="106" rx="16" fill="#FFFDF7" stroke="#CAC4DB" strokeWidth="1.5" />
        <rect x="14" y="14" width="38" height="38" rx="11" fill="#F1EEF8" stroke="#CAC4DB" strokeWidth="1.4" />
        <path d="M33 25v16M25 33h16" stroke="#2A3853" strokeWidth="2.2" strokeLinecap="round" />
        <text x="64" y="30" fill="#2A3853" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "প্রাথমিক চিকিৎসা" : "First Aid & Safety"}
        </text>
        <text x="64" y="48" fill="#4A5873" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "৫ ধাপের ব্যবহারিক পাঠ" : "5-step practical care"}
        </text>
        <rect x="14" y="68" width="170" height="8" rx="4" fill="#E8EBF2" />
        <rect x="14" y="68" width="122" height="8" rx="4" fill="#D3C187" />
        <text x="14" y="92" fill="#2A3853" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "অনুশীলন ও কুইজসহ" : "Includes practice & check"}
        </text>
      </g>

      {/* Card 2: Speech Coach & Ask Agami */}
      <g transform="translate(226, 134)">
        <rect width="204" height="114" rx="16" fill="#FFFDF7" stroke="#7B8B9B" strokeWidth="1.5" />
        <rect x="14" y="14" width="114" height="22" rx="11" fill="#E9EEF2" stroke="#7B8B9B" strokeWidth="1.1" />
        <text x="24" y="29" fill="#2A3853" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "আগামী ও স্পিচ কোচ" : "Ask Agami · Coach"}
        </text>
        <text x="14" y="56" fill="#2A3853" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "বক্তব্যের কাঠামো ও যুক্তি" : "Ethos · Pathos · Logos"}
        </text>
        <text x="14" y="74" fill="#4A5873" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "সূচনা · মূল যুক্তি · উপসংহার" : "Hook · Evidence · Call to action"}
        </text>
        <rect x="14" y="86" width="58" height="16" rx="8" fill="#F7F1DC" />
        <text x="23" y="97.5" fill="#2A3853" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "অনুশীলন" : "Practise"}
        </text>
        <rect x="78" y="86" width="60" height="16" rx="8" fill="#F3ECF3" />
        <text x="89" y="97.5" fill="#2A3853" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "পরামর্শ" : "Feedback"}
        </text>
      </g>

      {/* Card 3: Career Discovery & SSC/HSC */}
      <g transform="translate(46, 232)">
        <rect width="222" height="106" rx="16" fill="#FFFDF7" stroke="#CAC4DB" strokeWidth="1.5" />
        <circle cx="33" cy="34" r="18" fill="#F7F1DC" stroke="#D3C187" strokeWidth="1.5" />
        <polygon points="39 28 35 36 27 40 31 32 39 28" stroke="#2A3853" strokeWidth="1.6" fill="none" />
        <text x="62" y="30" fill="#2A3853" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "ক্যারিয়ার ও SSC/HSC পথ" : "Career & SSC/HSC Paths"}
        </text>
        <text x="62" y="48" fill="#4A5873" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "আগ্রহ · আত্মবিশ্বাস · খাতসমূহ" : "Confidence · Interests · Sectors"}
        </text>
        <rect x="14" y="68" width="62" height="22" rx="11" fill="#F1EEF8" />
        <text x="24" y="82" fill="#2A3853" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "রোডম্যাপ" : "Roadmap"}
        </text>
        <rect x="82" y="68" width="76" height="22" rx="11" fill="#E9EEF2" />
        <text x="93" y="82" fill="#2A3853" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {bn ? "দিকনির্দেশনা" : "Guidance"}
        </text>
      </g>

      {/* Celestial Star Emblem */}
      <g transform="translate(332, 48)">
        <circle cx="34" cy="34" r="28" fill="#FFFDF7" stroke="#2A3853" strokeWidth="1.6" />
        <path
          d="M34 18L37.5 30.5L50 34L37.5 37.5L34 50L30.5 37.5L18 34L30.5 30.5L34 18Z"
          fill="#D3C187"
          stroke="#2A3853"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};
