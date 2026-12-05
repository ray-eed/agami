import React from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Section } from "../components/layout/Section";
import { ArrowLeftIcon } from "../components/icons/DomainIcons";

export const InfoPage: React.FC = () => {
  const { topic = "about" } = useParams<{ topic: string }>();
  const { state } = useApp();
  const isBn = state.prefs.lang === "bn";

  const contentMap: Record<string, { title: string; body: string[] }> = {
    about: {
      title: isBn ? "আগামী (Agami) সম্পর্কে" : "About Agami",
      body: isBn
        ? [
            "আগামী একটি অন্তর্ভুক্তিমূলক, ব্যবহারিক জীবন-দক্ষতা শেখার প্ল্যাটফর্ম। এটি সব বয়সের মানুষকে প্রয়োজনীয় দক্ষতা খুঁজে নিতে, সহজভাবে বুঝতে ও বাস্তব অনুশীলনের মাধ্যমে আত্মবিশ্বাসী হতে সহায়তা করে।",
            "মূল শিক্ষামূলক পাঠগুলো শিক্ষার্থীর জন্য বিনামূল্যে উন্মুক্ত রাখা হয়েছে।",
          ]
        : [
            "Agami (আগামী) — Skills for Life is an inclusive lifelong-learning platform focused on practical everyday skills across safety, mental well-being, communication, career readiness, civic awareness, creativity, and foundational knowledge.",
            "Core lessons are designed to remain free and accessible for learners without mandatory sign-ups or paywalls.",
          ],
    },
    accessibility: {
      title: isBn ? "অ্যাক্সেসিবিলিটি বিবৃতি" : "Accessibility Statement",
      body: isBn
        ? [
            "আগামীতে ডার্ক (Dark) সেলেস্টিয়াল রেডিয়েন্স (Celestial Radiance) থিমকে ডিফল্ট রাখা হয়েছে (সাথে লাইট মোডের সুবিধা) এবং পড়া সহজ করতে অ্যাপ জুম, লেখার আকার, লাইনের দূরত্ব, হাই কন্ট্রাস্ট, লিংক হাইলাইট, রিডিউস মোশন ও দ্বিভাষিক (বাংলা/ইংরেজি) নিয়ন্ত্রণ রয়েছে।",
            "টেক্সট-টু-স্পিচ (শুনুন) ফিচারটি ব্রাউজারে থাকা প্রকৃত ভয়েস ব্যবহার করে এবং বাংলা ভয়েস না থাকলে ভুল ইংরেজি উচ্চারণে না পড়ে স্পষ্টভাবে লিখিত বিকল্প দেখায়।",
            "প্রতিটি পৃষ্ঠায় কীবোর্ড নেভিগেশন, স্কিপ-টু-কনটেন্ট লিংক এবং রঙের পাশাপাশি লিখিত লেবেল ব্যবহার করা হয়েছে।",
          ]
        : [
            "Agami is built around readable contrast, the dark Celestial Radiance default (with a calm Light mode toggle), semantic landmarks, skip-to-content navigation, and clear focus indicators.",
            "From Profile & Settings, learners can adjust app zoom, text size, line height, high-contrast borders, highlighted links, reduced motion, captions/transcripts preference, optional dark mode, voice selection, and English / বাংলা language support.",
            "Read-aloud controls rely on native browser speech synthesis and keep readable text available whenever a compatible voice is absent.",
          ],
    },
    privacy: {
      title: isBn ? "গোপনীয়তা ও প্রোটোটাইপ তথ্য" : "Privacy & Prototype Notice",
      body: isBn
        ? [
            "স্থানীয় অগ্রগতি সংরক্ষণ: এই স্ট্যাটিক ফ্রন্টএন্ড প্রোটোটাইপে আপনার পাঠের অগ্রগতি, কুইজের স্কোর, অনুশীলন নোট ও সেটিংস কেবল আপনার ব্রাউজারের লোকাল স্টোরেজে (localStorage) সংরক্ষিত থাকে — আগামীর কোনো নিজস্ব সার্ভারে পাঠানো হয় না।",
            "মাইক্রোফোন ও ভয়েস ইনপুট (Speech-to-Text): ভয়েস ইনপুট বোতামে ক্লিক করলেই কেবল ব্রাউজার মাইক্রোফোনের অনুমতি চায়। ব্রাউজারভেদে স্পিচ রেকগনিশন ফিচার অডিওকে আপনার ব্রাউজার বা অপারেটিং সিস্টেম নির্ধারিত স্পিচ সার্ভিসে প্রক্রিয়াকরণ করতে পারে — তবে আগামী নিজে কোনো অডিও রেকর্ডিং সংরক্ষণ বা সংগ্রহ করে না।",
            "টেক্সট-টু-স্পিচ (Audio Playback): 'শুনুন' বাটনের অডিও আপনার ব্রাউজার ও ডিভাইসে ইনস্টল থাকা স্থানীয় ভয়েসের মাধ্যমে তৈরি হয়।",
            "প্রোটোটাইপ সীমাবদ্ধতা: 'আগামীকে জিজ্ঞাসা', 'ক্যারিয়ার কাউন্সেলর' এবং 'স্পিচ কোচ' স্থানীয় নিয়মভিত্তিক ডেমো যুক্তিতে কাজ করে — এটি কোনো মানব কাউন্সেলর নয়। স্পিচ কোচ কেবল লিখিত বা ট্রান্সক্রাইব করা টেক্সটের কাঠামো দেখে এবং আগামী কোনো চিকিৎসা, আইনি, পেশাগত বা জরুরি সেবার বিকল্প নয়।",
          ]
        : [
            "Local storage only: This static frontend prototype stores your lesson progress, saved items, practice notes, demo profile, and preferences strictly in your browser's localStorage. Agami does not operate a backend server or collect personal accounts.",
            "Microphone & Speech-to-Text: Microphone permission is requested only when you click the Voice Input button. Depending on your browser vendor, browser SpeechRecognition may process spoken audio through a browser or platform speech service — Agami itself does not record, store, or transmit your audio.",
            "Text-to-Speech output: Read-aloud playback is generated locally by your browser's native speechSynthesis engine using voices available on your device.",
            "Prototype scope: Ask Agami, Career Counselor, and Speech Coach operate on transparent client-side prototype logic rather than live human advisers. Speech Coach evaluates written or transcribed drafts only — it does not assess raw audio pronunciation or vocal delivery, and never replaces qualified medical, legal, or human career professionals.",
          ],
    },
    contact: {
      title: isBn ? "যোগাযোগ ও মতামত" : "Contact & Feedback",
      body: isBn
        ? [
            "আগামী একটি ওপেন প্রোটোটাইপ হিসেবে তৈরি করা হয়েছে। পাঠের মান উন্নয়ন বা নতুন বিষয় যুক্ত করার পরামর্শ প্রোফাইল ও প্রজেক্ট নথির মাধ্যমে গ্রহণ করা হয়।",
          ]
        : [
            "This Agami frontend is a static prototype demonstrating the Skills for Life product experience, flagship lessons, and inclusive design system.",
          ],
    },
  };

  const entry = contentMap[topic] || contentMap.about;

  return (
    <Section ariaLabel={entry.title}>
      <div style={{ maxWidth: "66ch" }}>
        <Link to="/" className="btn btn--ghost btn--sm" style={{ marginBottom: 18 }}>
          <ArrowLeftIcon size={15} />
          <span>{isBn ? "হোমে ফিরে যান" : "Back to Home"}</span>
        </Link>
        <h1>{entry.title}</h1>
        {entry.body.map((paragraph) => (
          <p key={paragraph} style={{ fontSize: "1.02rem", lineHeight: 1.72 }}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
};
