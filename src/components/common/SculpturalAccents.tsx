import React from "react";

interface CornerHaloProps {
  variant?: "cream" | "lilac" | "gold";
}

/**
 * Quiet, static cropped sculptural halo for inner workspace headers
 * (Explore, Ask Agami, My Learning, Profile) matching the Celestial Radiance 3D aesthetic
 * without distracting from reading or consuming WebGL resources.
 */
export const CornerSculptureHalo: React.FC<CornerHaloProps> = ({ variant = "cream" }) => {
  const accentStop =
    variant === "lilac" ? "#9D779B" : variant === "gold" ? "#D3C187" : "#7B8B9B";

  return (
    <div className="workspace-corner-halo" aria-hidden="true">
      <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`haloPearl-${variant}`} x1="60" y1="20" x2="360" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#F5F3E7" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#CAC4DB" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={`haloGlass-${variant}`} x1="120" y1="210" x2="400" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={accentStop} stopOpacity="0.52" />
            <stop offset="55%" stopColor="#EFEAF6" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#7B8B9B" stopOpacity="0.42" />
          </linearGradient>
          <filter id={`haloBlur-${variant}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>
        <path
          d="M115 210 C125 110, 225 45, 315 88 C375 118, 395 45, 415 15"
          stroke={`url(#haloPearl-${variant})`}
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M165 235 C180 140, 260 95, 345 128 C400 150, 415 100, 430 70"
          stroke={`url(#haloGlass-${variant})`}
          strokeWidth="34"
          strokeLinecap="round"
          filter={`url(#haloBlur-${variant})`}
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
  return (
    <span className={`material-motif material-motif--${variant}`} aria-hidden="true">
      {variant === "lilac-glass" && (
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="mmLilac" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EFEAF6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#9D779B" stopOpacity="0.78" />
            </linearGradient>
          </defs>
          <path d="M12 18 C24 6, 48 14, 52 34 C54 46, 38 54, 24 44 C14 36, 6 26, 12 18 Z" fill="url(#mmLilac)" />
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
            <linearGradient id="mmBlue" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EBF2F7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7B8B9B" stopOpacity="0.82" />
            </linearGradient>
          </defs>
          <ellipse cx="34" cy="30" rx="18" ry="22" transform="rotate(-28 34 30)" fill="url(#mmBlue)" />
        </svg>
      )}
      {variant === "cream-fold" && (
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="mmCream" x1="10" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DDD7C8" />
            </linearGradient>
          </defs>
          <path d="M16 14 C36 8, 52 24, 46 44 C42 54, 28 50, 26 36 C24 24, 10 20, 16 14 Z" fill="url(#mmCream)" />
        </svg>
      )}
      {variant === "stardust-wave" && (
        <svg viewBox="0 0 180 120" fill="none">
          <defs>
            <linearGradient id="mmWave" x1="20" y1="10" x2="170" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#CAC4DB" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#9D779B" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <path
            d="M15 110 C45 55, 110 75, 145 25 C160 4, 185 15, 185 45 L185 125 L15 125 Z"
            fill="url(#mmWave)"
          />
        </svg>
      )}
    </span>
  );
};
