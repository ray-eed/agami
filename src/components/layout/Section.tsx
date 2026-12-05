import React from "react";

export type BandVariant = "default" | "cream" | "hero" | "white" | "surface" | "subtle" | "stardust" | "gold-soft" | "midnight";

interface SectionProps {
  id?: string;
  variant?: BandVariant;
  compact?: boolean;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  id,
  variant = "default",
  compact = false,
  className = "",
  ariaLabel,
  children,
}) => {
  const variantClass = variant === "default" ? "" : `band--${variant}`;
  const compactClass = compact ? "band--compact" : "";
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`band ${variantClass} ${compactClass} ${className}`.trim()}
    >
      <div className="container">{children}</div>
    </section>
  );
};
