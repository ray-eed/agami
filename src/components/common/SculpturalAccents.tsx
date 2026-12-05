import React, { useId } from "react";

interface CornerHaloProps {
  variant?: "cream" | "lilac" | "gold";
}

/**
 * Quiet, static cropped sculptural halo for inner workspace headers
 * (Explore, Ask Agami, My Learning, Profile) matching the Celestial Radiance 3D aesthetic
 * without distracting from reading or consuming WebGL resources.
 */
export const CornerSculptureHalo: React.FC<CornerHaloProps> = ({ variant = "cream" }) => {
  const uid = useId();
  const pearlId = `${uid}-pearl`;
  const glassId = `${uid}-glass`;
  const blurId = `${uid}-blur`;

  const accentStop =
    variant === "lilac" ? "#9D779B" : variant === "gold" ? "#D3C187" : "#7B8B9B";

  return (
    <div className="workspace-corner-halo" aria-hidden="true">
      <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={pearlId} x1="60" y1="20" x2="360" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#F5F3E7" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#CAC4DB" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={glassId} x1="120" y1="210" x2="400" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={accentStop} stopOpacity="0.52" />
            <stop offset="55%" stopColor="#EFEAF6" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#7B8B9B" stopOpacity="0.42" />
          </linearGradient>
          <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>
        <path
          d="M115 210 C125 110, 225 45, 315 88 C375 118, 395 45, 415 15"
          stroke={`url(#${pearlId})`}
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M165 235 C180 140, 260 95, 345 128 C400 150, 415 100, 430 70"
          stroke={`url(#${glassId})`}
          strokeWidth="34"
          strokeLinecap="round"
          filter={`url(#${blurId})`}
        />
        <ellipse
          cx="295"
          cy="128"
          rx="96"
          ry="58"
          transform="rotate(-24 295 128)"
          stroke="#D3C187"
          strokeWidth="2.4"
          opacity="0.85"
        />
      </svg>
    </div>
  );
};

export type MaterialMotifVariant = "lilac-glass" | "gold-ring" | "blue-drop" | "cream-fold" | "stardust-wave";

/**
 * Miniature physical-material corner motif for featured Domain & Ask Agami tool cards.
 */
export const MaterialCornerMotif: React.FC<{ variant: MaterialMotifVariant }> = ({ variant }) => {
  const uid = useId();
  const gradId = `${uid}-grad`;

  return (
    <span className={`material-motif material-motif--${variant}`} aria-hidden="true">
      {variant === "lilac-glass" && (
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EFEAF6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#9D779B" stopOpacity="0.78" />
            </linearGradient>
          </defs>
          <path d="M12 18 C24 6, 48 14, 52 34 C54 46, 38 54, 24 44 C14 36, 6 26, 12 18 Z" fill={`url(#${gradId})`} />
        </svg>
      )}
      {variant === "gold-ring" && (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="34" cy="30" r="20" stroke="#D3C187" strokeWidth="5.5" />
          <circle cx="34" cy="30" r="20" stroke="#FFFDF5" strokeWidth="1.5" strokeDasharray="18 44" />
        </svg>
      )}
      {variant === "blue-drop" && (
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id={gradId} x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EBF2F7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7B8B9B" stopOpacity="0.82" />
            </linearGradient>
          </defs>
          <ellipse cx="34" cy="30" rx="18" ry="22" transform="rotate(-28 34 30)" fill={`url(#${gradId})`} />
        </svg>
      )}
      {variant === "cream-fold" && (
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id={gradId} x1="10" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DDD7C8" />
            </linearGradient>
          </defs>
          <path d="M16 14 C36 8, 52 24, 46 44 C42 54, 28 50, 26 36 C24 24, 10 20, 16 14 Z" fill={`url(#${gradId})`} />
        </svg>
      )}
      {variant === "stardust-wave" && (
        <svg viewBox="0 0 180 120" fill="none">
          <defs>
            <linearGradient id={gradId} x1="20" y1="10" x2="170" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#CAC4DB" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#9D779B" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <path
            d="M15 110 C45 55, 110 75, 145 25 C160 4, 185 15, 185 45 L185 125 L15 125 Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      )}
    </span>
  );
};

/**
 * Lightweight static vector representation of the 3-ribbon hero sculpture,
 * used both during async Three.js chunk hydration and as a WebGL fallback.
 */
export const StaticSculptureFallback: React.FC<{ theme: "light" | "dark" }> = ({ theme }) => {
  const uid = useId();
  const ivoryId = `${uid}-ivory`;
  const lavenderId = `${uid}-lavender`;
  const blueId = `${uid}-blue`;
  const isDark = theme === "dark";

  return (
    <div className="sculpture-fallback" aria-hidden="true">
      <svg viewBox="0 0 520 460" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={ivoryId} x1="90" y1="140" x2="350" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F1EEDF" />
            <stop offset="100%" stopColor="#E3DEC8" />
          </linearGradient>
          <linearGradient id={lavenderId} x1="140" y1="80" x2="360" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? "#B7A3C9" : "#D8CAE6"} />
            <stop offset="100%" stopColor={isDark ? "#8E7CA1" : "#BFAAD2"} />
          </linearGradient>
          <linearGradient id={blueId} x1="110" y1="260" x2="410" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8C9D8" />
            <stop offset="100%" stopColor="#9FB4C7" />
          </linearGradient>
        </defs>
        <ellipse cx="250" cy="396" rx="140" ry="15" fill={isDark ? "#0A0E17" : "#2A3853"} opacity="0.12" />
        <path
          d="M110 155 C75 245, 135 350, 255 355 C315 358, 355 325, 375 280"
          stroke={`url(#${ivoryId})`}
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M250 210 C180 120, 265 60, 330 115 C385 160, 315 225, 250 210 C185 195, 130 275, 185 325 C245 375, 325 305, 250 210 Z"
          stroke={`url(#${lavenderId})`}
          strokeWidth="36"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M95 255 C165 185, 255 135, 395 105"
          stroke={`url(#${blueId})`}
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M295 86 C345 102, 376 138, 374 182"
          stroke="#D8C794"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
