import React from "react";

export interface AvatarOption {
  id: string;
  labelEn: string;
  labelBn: string;
  bg: string;
}

export const DEMO_AVATARS: AvatarOption[] = [
  { id: "star", labelEn: "Celestial Star", labelBn: "নক্ষত্র", bg: "#CAC4DB" },
  { id: "crescent", labelEn: "Lunar Gold", labelBn: "চন্দ্র", bg: "#D3C187" },
  { id: "compass", labelEn: "Explorer", labelBn: "অন্বেষক", bg: "#7B8B9B" },
  { id: "lilac", labelEn: "Creator", labelBn: "সৃজনশীল", bg: "#9D779B" },
];

export const AvatarBadge: React.FC<{ avatarId: string; size?: number }> = ({ avatarId, size = 34 }) => {
  const chosen = DEMO_AVATARS.find((a) => a.id === avatarId) || DEMO_AVATARS[0];
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: chosen.bg,
        border: "1.5px solid var(--midnight)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1F293D",
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {avatarId === "crescent" && <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />}
        {avatarId === "compass" && (
          <>
            <circle cx="12" cy="12" r="9" />
            <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
          </>
        )}
        {avatarId === "lilac" && <path d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3z" />}
        {(avatarId === "star" || !["crescent", "compass", "lilac"].includes(avatarId)) && (
          <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z" />
        )}
      </svg>
    </span>
  );
};
