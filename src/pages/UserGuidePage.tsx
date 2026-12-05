import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Section } from "../components/layout/Section";
import { ArrowRightIcon } from "../components/icons/DomainIcons";

export const UserGuidePage: React.FC = () => {
  const { state, setTourOpen } = useApp();
  const isBn = state.prefs.lang === "bn";
  const [expandedTopics, setExpandedTopics] = useState<Record<number, boolean>>({ 0: true });

  const toggleTopic = (idx: number) => {
    setExpandedTopics((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const topics = isBn
    ? [
        {
          title: "১. আগামী কী?",
          body: "আগামী (Agami — Skills for Life) সব বয়সের শিক্ষার্থীর জন্য একটি অন্তর্ভুক্তিমূলক জীবন-দক্ষতা শেখার প্ল্যাটফর্ম। এটি কাঠামোবদ্ধ পাঠ, অনুশীলন এবং সহায়ক এআই প্রোটোটাইপের মাধ্যমে ব্যবহারিক দক্ষতা শেখায়।",
          link: "/",
          cta: "হোম দেখুন",
        },
        {
          title: "২. শেখার ক্ষেত্র অন্বেষণ (Explore)",
          body: "এক্সপ্লোর পাতায় গিয়ে মানসিক স্বাস্থ্যসহ ৬টি প্রধান ক্ষেত্র, সার্চ বক্স এবং সময়, স্তর, ভাষা ও ধরন অনুযায়ী ফিল্টার ব্যবহার করে আপনার প্রয়োজনীয় পাঠ খুঁজে নিন।",
          link: "/explore",
          cta: "এক্সপ্লোর খুলুন",
        },
        {
          title: "৩. পাঠ খোলা ও সম্পন্ন করা",
          body: "যেকোনো পাঠে ক্লিক করলে লার্নিং স্পেস খুলবে। প্রতিটি পাঠ ৮টি ধাপে সাজানো — 'পড়া হয়েছে' বাটনে ক্লিক করে আপনার অগ্রগতি সংরক্ষণ করুন।",
          link: "/learn/public-speaking-1",
          cta: "নমুনা পাঠ খুলুন",
        },
        {
          title: "৪. কুইজ ও অনুশীলন",
          body: "প্রতিটি পাঠের শেষে অনুশীলন নোট লেখার জায়গা ও ব্যাখ্যাসহ কুইজ রয়েছে। ভুল হলে আবার চেষ্টা করার সুযোগও আছে।",
          link: "/learn/first-aid-1#section-test",
          cta: "কুইজ দেখুন",
        },
        {
          title: "৫. আগামীকে জিজ্ঞাসা (Ask Agami)",
          body: "Ask (উত্তর), Explain (সহজ ব্যাখ্যা), Practise (অনুশীলন) এবং Guide (দিকনির্দেশনা) মোডের মাধ্যমে বিষয়গুলো ঝালিয়ে নিন। এটি একটি ডেমো প্রোটোটাইপ।",
          link: "/ask",
          cta: "আগামীকে জিজ্ঞাসা খুলুন",
        },
        {
          title: "৬. ভয়েস ইনপুট ও ভয়েস আউটপুট",
          body: "সমর্থিত ব্রাউজারে মাইক্রোফোন বাটনে ক্লিক করে কথা বলে প্রশ্ন লিখতে পারবেন এবং 'শুনুন' বাটনের মাধ্যমে উত্তর বা পাঠের সারাংশ শুনতে পারবেন। ব্রাউজার সমর্থন না করলে টাইপিং সম্পূর্ণ বিকল্প হিসেবে কাজ করে।",
          link: "/ask",
          cta: "ভয়েস সুবিধা দেখুন",
        },
        {
          title: "৭. স্পিচ কোচ (Speech Coach)",
          body: "স্পিচ কোচে ইথোস (বিশ্বাসযোগ্যতা), পাথোস (মানবিক সংযোগ), লোগোস (যুক্তি), রেটোরিক্যাল প্রশ্ন ও কাঠামো শিখে নিজের বক্তব্যের খসড়া যাচাই করুন।",
          link: "/ask?tab=speech",
          cta: "স্পিচ কোচ খুলুন",
        },
        {
          title: "৮. ক্যারিয়ার কাউন্সেলর ও একাডেমিক এক্সপ্লোরার",
          body: "আপনার আগ্রহ, শক্তি ও আত্মবিশ্বাস অনুযায়ী প্রোটোটাইপ ক্যারিয়ার কাউন্সেলর ব্যবহার করে সম্ভাব্য পেশাগত দিক, প্রয়োজনীয় দক্ষতা ও পরবর্তী পদক্ষেপ জানুন এবং বিজ্ঞান, ব্যবসায় শিক্ষা, মানবিক ও সৃজনশীল পটভূমির সাথে যুক্ত বিষয় ও শিক্ষার পথ অন্বেষণ করুন।",
          link: "/ask?tab=career",
          cta: "ক্যারিয়ার কাউন্সেলর খুলুন",
        },
        {
          title: "৯. ভাষা, ভয়েস ও থিম পছন্দ",
          body: "উপরের হেডার বা প্রোফাইল পাতা থেকে বাংলা ও ইংরেজি পরিবর্তন করুন, ব্রাউজারে উপলব্ধ ভয়েস ও পড়ার গতি পরীক্ষা করুন এবং লাইট বা ডার্ক থিম বেছে নিন।",
          link: "/profile",
          cta: "সেটিংস খুলুন",
        },
        {
          title: "১০. পড়া ও অ্যাক্সেসিবিলিটি নিয়ন্ত্রণ",
          body: "হেডারের 'পড়া ও সুবিধা' বাটন বা প্রোফাইল থেকে অ্যাপ জুম, লেখার আকার, লাইনের দূরত্ব, হাই কন্ট্রাস্ট, লিংক হাইলাইট এবং রিডিউস মোশন পরিবর্তন করুন।",
          link: "/profile",
          cta: "অ্যাক্সেসিবিলিটি দেখুন",
        },
        {
          title: "১১. পাঠ সংরক্ষণ ও অগ্রগতি (My Learning)",
          body: "যেকোনো পাঠ 'সংরক্ষণ করুন' বাটনে চেপে রাখলে এবং ধাপগুলো পড়লে তা 'আমার শেখা' পাতায় সংরক্ষিত থাকে।",
          link: "/my-learning",
          cta: "আমার শেখা দেখুন",
        },
      ]
    : [
        {
          title: "1. What Agami is",
          body: "Agami (Skills for Life) is an inclusive lifelong-learning platform combining structured everyday lessons, hands-on practice, and clearly labelled AI prototype tools.",
          link: "/",
          cta: "Go to Home",
        },
        {
          title: "2. Exploring learning domains",
          body: "Use Explore to search by topic, browse all six domains (including Mental Health & Well-being), or filter by difficulty, language, duration, and format.",
          link: "/explore",
          cta: "Open Explore",
        },
        {
          title: "3. Opening & completing a lesson",
          body: "Lessons open in Learning Space with an 8-part structure. Mark sections read to track real progress and mark complete when finished.",
          link: "/learn/public-speaking-1",
          cta: "Open sample lesson",
        },
        {
          title: "4. Quizzes & practice activities",
          body: "Each lesson includes a locally saved practice reflection note, checklist, and interactive quiz with explanations and retry.",
          link: "/learn/first-aid-1#section-test",
          cta: "Try a quiz",
        },
        {
          title: "5. Using Ask Agami",
          body: "Switch between Ask, Explain, Practise, and Guide modes. Ask Agami clearly marks pre-written prototype behaviour rather than live AI.",
          link: "/ask",
          cta: "Open Ask Agami",
        },
        {
          title: "6. Voice input & voice output",
          body: "Where supported by your browser, use the Mic button to dictate and the Listen button to hear responses or lesson summaries, with full text fallback.",
          link: "/ask",
          cta: "Try voice controls",
        },
        {
          title: "7. Speech Coach",
          body: "Learn Ethos, Pathos, Logos, rhetorical questions, and organizational patterns, generate a timed outline, and review your written speech draft.",
          link: "/ask?tab=speech",
          cta: "Open Speech Coach",
        },
        {
          title: "8. Career Counselor & Academic Explorer",
          body: "Use Career Counselor (Prototype) to explore your interests, strengths, relevant skills, and potential career directions, and browse study pathways across Science, Business Studies, Humanities, and Creative interests.",
          link: "/ask?tab=career",
          cta: "Open Career Counselor",
        },
        {
          title: "9. Language, voice & theme preferences",
          body: "Switch between Bangla and English anytime, select and test available browser voices and speech speed, and choose Light or Dark mode.",
          link: "/profile",
          cta: "Open Settings",
        },
        {
          title: "10. Reading & accessibility controls",
          body: "Adjust App Zoom, Text Size, Line Height, High Contrast, Highlight Links, and Reduced Motion from the top header or Profile.",
          link: "/profile",
          cta: "Accessibility controls",
        },
        {
          title: "11. Saving lessons & viewing progress",
          body: "Only genuinely started lessons appear under Continue Learning in My Learning, alongside saved lessons, completed checks, and quiz scores.",
          link: "/my-learning",
          cta: "Open My Learning",
        },
      ];

  return (
    <>
      <Section variant="white" compact ariaLabel={isBn ? "ব্যবহার নির্দেশিকা" : "User Guide"}>
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>{isBn ? "সহায়তা ও পরিচিতি" : "Help & Onboarding"}</span>
        </p>
        <h1>{isBn ? "আগামী ব্যবহার নির্দেশিকা" : "Agami User Guide"}</h1>
        <p className="muted workspace-lead" style={{ maxWidth: "62ch", marginBottom: 18 }}>
          {isBn
            ? "নতুন শিক্ষার্থীদের জন্য সহজ বাংলায় আগামীর প্রতিটি সুবিধার নির্দেশনা। চাইলে যেকোনো সময় গাইডেড ট্যুর পুনরায় চালু করতে পারেন।"
            : "A plain-language walkthrough of every Agami feature. You can also launch or restart the interactive guided tour anytime."}
        </p>

        <button type="button" className="btn btn--primary" onClick={() => setTourOpen(true)}>
          {isBn ? "গাইডেড ট্যুর চালু করুন" : "Start / Restart Guided Tour"}
        </button>
      </Section>

      <Section compact ariaLabel="Guide topics">
        <div className="guide-mobile-toolbar">
          <span className="muted" style={{ fontSize: "0.84rem", fontWeight: 600 }}>
            {isBn ? "১১টি নির্দেশিকা ধাপ" : "11 guide sections"}
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() =>
                setExpandedTopics(Object.fromEntries(topics.map((_, idx) => [idx, true])))
              }
            >
              {isBn ? "সব খুলুন" : "Expand all"}
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setExpandedTopics({})}
            >
              {isBn ? "সব গুটিয়ে রাখুন" : "Collapse all"}
            </button>
          </div>
        </div>

        <div className="grid-2 guide-topics-grid">
          {topics.map((item, idx) => {
            const isOpen = Boolean(expandedTopics[idx]);
            return (
              <div
                key={item.title}
                className={`card guide-topic-card ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="guide-topic-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`guide-topic-body-${idx}`}
                  onClick={() => toggleTopic(idx)}
                >
                  <h3>{item.title}</h3>
                  <span className="guide-topic-chevron" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <h3 className="guide-topic-desktop-title">{item.title}</h3>

                <div id={`guide-topic-body-${idx}`} className="guide-topic-body">
                  <p className="muted" style={{ fontSize: "0.93rem", marginBottom: 14 }}>
                    {item.body}
                  </p>
                  <div>
                    <Link to={item.link} className="btn btn--secondary btn--sm">
                      <span>{item.cta}</span>
                      <ArrowRightIcon size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
};
