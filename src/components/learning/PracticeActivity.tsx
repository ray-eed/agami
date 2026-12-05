import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { PracticeSpec } from "../../data/lessons";
import { Lang } from "../../data/i18n";
import { CheckCircleIcon, SparkIcon } from "../icons/DomainIcons";
import { SpeechOutputBar } from "../voice/VoiceControls";

interface PracticeActivityProps {
  lessonId: string;
  spec: PracticeSpec;
  lang: Lang;
}

export const PracticeActivity: React.FC<PracticeActivityProps> = ({ lessonId, spec, lang }) => {
  const { state, savePracticeEntry } = useApp();
  const isBn = lang === "bn";
  const existing = state.practiceEntries[lessonId];

  const [note, setNote] = useState(existing?.note || "");
  const [checked, setChecked] = useState<number[]>(existing?.checked || []);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setNote(existing?.note || "");
    setChecked(existing?.checked || []);
    setSavedNotice(false);
  }, [lessonId, existing?.note, existing?.checked]);

  const prompt = isBn && spec.promptBn ? spec.promptBn : spec.prompt;
  const placeholder = isBn && spec.placeholderBn ? spec.placeholderBn : spec.placeholder;
  const checklist = isBn && spec.checklistBn ? spec.checklistBn : spec.checklist;

  const toggleCheck = (idx: number) => {
    const next = checked.includes(idx) ? checked.filter((i) => i !== idx) : [...checked, idx];
    setChecked(next);
    savePracticeEntry(lessonId, {
      note,
      checked: next,
      completedAt: next.length === checklist.length ? new Date().toISOString() : existing?.completedAt,
    });
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    savePracticeEntry(lessonId, {
      note,
      checked,
      completedAt: new Date().toISOString(),
    });
    setSavedNotice(true);
  };

  return (
    <div className="card" style={{ backgroundColor: "var(--surface-subtle)" }}>
      <p style={{ fontWeight: 600, marginBottom: 10 }}>{prompt}</p>
      <div style={{ marginBottom: 14 }}>
        <SpeechOutputBar
          text={`${prompt} ${checklist.join(". ")}`}
          itemId={`practice-${lessonId}`}
          contentLang={isBn && spec.promptBn ? "bn" : "en"}
          label={isBn ? "নির্দেশনা শুনুন" : "Listen to instructions"}
          compact
        />
      </div>

      <form onSubmit={handleSaveNote}>
        <label htmlFor={`practice-note-${lessonId}`} style={{ display: "block", fontSize: "0.86rem", marginBottom: 6 }} className="muted">
          {isBn ? "আপনার অনুশীলন নোট (ব্রাউজারে সংরক্ষিত থাকবে)" : "Your practice notes (saved locally in your browser)"}
        </label>
        <textarea
          id={`practice-note-${lessonId}`}
          className="textarea"
          rows={4}
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setSavedNotice(false);
          }}
          placeholder={placeholder}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
          {checklist.map((item, idx) => {
            const isChecked = checked.includes(idx);
            return (
              <label
                key={item}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  cursor: "pointer",
                  fontSize: "0.94rem",
                }}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleCheck(idx)}
                  style={{ marginTop: 4, accentColor: "var(--midnight)", width: 17, height: 17 }}
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginTop: 16 }}>
          <button type="submit" className="btn btn--primary btn--sm">
            {isBn ? "অনুশীলন সংরক্ষণ করুন" : "Save practice note"}
          </button>

          {spec.companionTool === "speech" && (
            <Link to="/ask?tab=speech" className="btn btn--secondary btn--sm">
              <SparkIcon size={15} />
              <span>{isBn ? "স্পিচ কোচে পরীক্ষা করুন" : "Test draft in Speech Coach"}</span>
            </Link>
          )}
          {spec.companionTool === "career" && (
            <Link to="/ask?tab=career" className="btn btn--secondary btn--sm">
              <SparkIcon size={15} />
              <span>{isBn ? "ক্যারিয়ার ম্যাচার ব্যবহার করুন" : "Open Career Matcher"}</span>
            </Link>
          )}

          {savedNotice && (
            <span
              role="status"
              style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: "0.88rem", color: "var(--midnight)", fontWeight: 600 }}
            >
              <CheckCircleIcon size={15} />
              <span>{isBn ? "সংরক্ষিত হয়েছে" : "Saved"}</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
