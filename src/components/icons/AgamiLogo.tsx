import React from "react";
import { useApp } from "../../context/AppContext";
import horizLight from "../../assets/agami-logo-horizontal-light.webp";
import horizDark from "../../assets/agami-logo-horizontal-dark.webp";
import fullLight from "../../assets/agami-logo-full-light.webp";
import fullDark from "../../assets/agami-logo-full-dark.webp";
import symbolLight from "../../assets/agami-symbol-light.webp";
import symbolDark from "../../assets/agami-symbol-dark.webp";

export type AgamiLogoVariant = "horizontal" | "full" | "symbol";

interface AgamiLogoProps {
  /** Lockup variation: 'horizontal' (navbar/drawer), 'full' (footer/tagline), or 'symbol' (icon-only). */
  variant?: AgamiLogoVariant;
  /** Optional explicit rendered height in px; CSS responsive classes apply when omitted. */
  height?: number;
  /** Override theme detection when rendered on a forced light/dark surface. */
  tone?: "auto" | "light" | "dark";
  /** Accessible alt text; defaults to empty when placed inside a labeled brand link. */
  alt?: string;
  className?: string;
}

const VARIANT_META: Record<
  AgamiLogoVariant,
  { light: string; dark: string; width: number; height: number }
> = {
  horizontal: {
    light: horizLight,
    dark: horizDark,
    width: 988,
    height: 294,
  },
  full: {
    light: fullLight,
    dark: fullDark,
    width: 988,
    height: 370,
  },
  symbol: {
    light: symbolLight,
    dark: symbolDark,
    width: 407,
    height: 265,
  },
};

export const AgamiLogo: React.FC<AgamiLogoProps> = ({
  variant = "horizontal",
  height,
  tone = "auto",
  alt = "",
  className = "",
}) => {
  const { state } = useApp();
  const isDark = tone === "auto" ? state.prefs.theme === "dark" : tone === "dark";
  const asset = VARIANT_META[variant];
  const src = isDark ? asset.dark : asset.light;
  const classes = [`agami-logo`, `agami-logo--${variant}`, className].filter(Boolean).join(" ");

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      width={asset.width}
      height={asset.height}
      decoding="async"
      loading="eager"
      draggable={false}
      className={classes}
      style={height !== undefined ? { height: `${height}px`, width: "auto" } : undefined}
    />
  );
};
