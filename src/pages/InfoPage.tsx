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
            "Agami (আগামী) — Skills for Life is an inclusive lifelong-learning platform focused on practical everyday skills across safety, communication, career readiness, civic awareness, creativity, and foundational knowledge.",
            "Core lessons are designed to remain free and accessible for learners without mandatory sign-ups or paywalls.",
          ],
    },
    accessibility: {
      title: isBn ? "অ্যাক্সেসিবিলিটি বিবৃতি" : "Accessibility Statement",
      body: isBn
        ? [
            "আগামীতে হালকা (Light) বোটানিক্যাল থিমকে ডিফল্ট রাখা হয়েছে এবং পড়া সহজ করতে লেখার আকার, হাই কন্ট্রাস্ট, রিডিউস মোশন ও দ্বিভাষিক (বাংলা/ইংরেজি) নিয়ন্ত্রণ রয়েছে।",
            "প্রতিটি পৃষ্ঠায় কীবোর্ড নেভিগেশন, স্কিপ-টু-কনটেন্ট লিংক এবং রঙের পাশাপাশি লিখিত লেবেল ব্যবহার করা হয়েছে।",
          ]
        : [
            "Agami is built around readable contrast, a calm light botanical default, semantic landmarks, skip-to-content navigation, and clear focus indicators.",
            "From Profile & Accessibility, learners can adjust text scale, high-contrast borders, reduced motion, captions/transcripts preference, optional dark mode, and English / বাংলা language support.",
          ],
    },
    privacy: {
      title: isBn ? "গোপনীয়তা ও প্রোটোটাইপ তথ্য" : "Privacy & Prototype Notice",
      body: isBn
        ? [
            "এই স্ট্যাটিক ফ্রন্টএন্ড প্রোটোটাইপে আপনার পাঠের অগ্রগতি, কুইজের স্কোর ও সেটিংস কেবল আপনার ব্রাউজারের লোকাল স্টোরেজে (localStorage) সংরক্ষিত থাকে — কোনো সার্ভারে পাঠানো হয় না।",
            "'আগামীকে জিজ্ঞাসা' অংশের উত্তরগুলো প্রদর্শনের জন্য তৈরি ডেমো যুক্তিতে কাজ করে এবং কোনো মেডিকেল বা আইনি পেশাদারের বিকল্প নয়।",
          ]
        : [
            "This static frontend prototype stores your lesson progress, saved items, practice notes, and preferences strictly in your browser's localStorage. No personal data is transmitted to external servers or third-party AI APIs.",
            "Ask Agami, the Speech Coach, and the Career Matcher operate on transparent client-side prototype logic and never claim to replace qualified medical, legal, or career professionals.",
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
          <p key={paragraph} style={{ fontSize: "1.05rem", lineHeight: 1.7 }}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
};
