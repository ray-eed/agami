import React from "react";

interface IllustrationProps {
  lang?: "en" | "bn";
}

export const HeroEditorialIllustration: React.FC<IllustrationProps> = ({ lang = "bn" }) => {
  const bn = lang === "bn";
  return (
    <svg
      viewBox="0 0 460 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        bn
          ? "আগামী এডিটোরিয়াল চিত্র: বিভিন্ন বয়সের শিক্ষার্থীর একসাথে শেখা, আত্মবিশ্বাস ও আলোর পথ"
          : "Editorial illustration of learners of different ages reading, reflecting, and growing along a starlit path"
      }
    >
      {/* Soft organic backdrop shapes — zero nested rectangular boxes */}
      <path
        d="M66 312 C34 242, 62 128, 146 82 C226 38, 344 58, 396 142 C442 216, 412 320, 336 346 C248 376, 102 368, 66 312 Z"
        fill="#F5F3E7"
      />
      <circle cx="332" cy="112" r="56" fill="#CAC4DB" opacity="0.55" />
      <circle cx="122" cy="242" r="46" fill="#F8F3E1" />

      {/* Gentle horizon hills */}
      <path
        d="M44 316 C116 270, 198 274, 276 306 C332 328, 384 312, 420 288 L420 356 L44 356 Z"
        fill="#ECF0F4"
      />
      <path
        d="M54 334 C144 302, 236 306, 326 332 C368 344, 396 338, 418 326"
        stroke="#7B8B9B"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Ascending guiding path toward the Lunar Gold star */}
      <path
        d="M92 330 C160 318, 194 252, 256 226 C306 205, 330 164, 346 124"
        stroke="#2A3853"
        strokeWidth="2.2"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />

      {/* Lunar Gold North Star & subtle constellation */}
      <g transform="translate(314, 58)">
        <circle cx="36" cy="36" r="24" fill="#F8F3E1" stroke="#D3C187" strokeWidth="1.6" />
        <path
          d="M36 17 L40 31 L54 35 L40 39 L36 53 L32 39 L18 35 L32 31 Z"
          fill="#D3C187"
          stroke="#2A3853"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="246" cy="96" r="4.5" fill="#9D779B" />
      <circle cx="192" cy="126" r="3" fill="#7B8B9B" />
      <circle cx="388" cy="186" r="3.5" fill="#D3C187" />

      {/* Organic botanical leaves framing the scene */}
      <path
        d="M78 292 C60 258, 66 218, 92 198 C100 228, 96 266, 78 292 Z"
        fill="#CAC4DB"
        stroke="#2A3853"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M92 300 C94 268, 114 240, 140 232 C136 262, 118 288, 92 300 Z"
        fill="#9D779B"
        opacity="0.45"
        stroke="#2A3853"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Learner 1 (left — young student seated calmly with an open book) */}
      <g transform="translate(114, 186)">
        {/* Torso / shawl */}
        <path
          d="M22 124 C22 86, 40 66, 62 66 C84 66, 98 86, 98 124 Z"
          fill="#2A3853"
        />
        <path
          d="M44 68 C50 86, 72 86, 78 68"
          stroke="#D3C187"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Head */}
        <circle cx="60" cy="40" r="20" fill="#F8F3E1" stroke="#2A3853" strokeWidth="1.8" />
        <path
          d="M40 38 C42 20, 74 16, 80 34 C72 28, 52 28, 40 38 Z"
          fill="#2A3853"
        />
        {/* Calm smile */}
        <path d="M55 46 C58 49, 63 49, 66 46" stroke="#2A3853" strokeWidth="1.6" strokeLinecap="round" />
        {/* Open book held in hands */}
        <path
          d="M36 96 L60 103 L84 96 L84 122 L60 128 L36 122 Z"
          fill="#FFFFFF"
          stroke="#2A3853"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M60 103 L60 128" stroke="#2A3853" strokeWidth="1.6" />
        <path d="M43 106 L54 109 M43 113 L54 116" stroke="#7B8B9B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M77 106 L66 109 M77 113 L66 116" stroke="#9D779B" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Learner 2 (right — lifelong learner / mentor sharing a compass & idea spark) */}
      <g transform="translate(248, 166)">
        {/* Torso */}
        <path
          d="M18 142 C18 100, 38 78, 64 78 C90 78, 108 100, 108 142 Z"
          fill="#9D779B"
          stroke="#2A3853"
          strokeWidth="1.8"
        />
        <path
          d="M44 79 C52 98, 74 98, 82 79"
          fill="#F5F3E7"
          stroke="#2A3853"
          strokeWidth="1.5"
        />
        {/* Head */}
        <circle cx="63" cy="48" r="21" fill="#F8F3E1" stroke="#2A3853" strokeWidth="1.8" />
        <path
          d="M42 46 C44 24, 80 22, 84 44 C74 36, 52 36, 42 46 Z"
          fill="#2A3853"
        />
        <path d="M57 54 C60 57, 66 57, 69 54" stroke="#2A3853" strokeWidth="1.6" strokeLinecap="round" />

        {/* Shared compass / light emblem held forward */}
        <circle cx="14" cy="108" r="16" fill="#FFFFFF" stroke="#2A3853" strokeWidth="1.8" />
        <polygon
          points="21 101 16 111 7 115 12 105 21 101"
          fill="#D3C187"
          stroke="#2A3853"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Speech/thought arc connecting both learners */}
      <path
        d="M196 196 C214 176, 242 174, 260 186"
        stroke="#9D779B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <circle cx="228" cy="176" r="12" fill="#FFFFFF" stroke="#9D779B" strokeWidth="1.6" />
      <path
        d="M228 170 V182 M222 176 H234"
        stroke="#2A3853"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
};
