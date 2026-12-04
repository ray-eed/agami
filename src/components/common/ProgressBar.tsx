import React from "react";

interface ProgressBarProps {
  percent: number;
  label?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ percent, label = "Progress" }) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="progress-fill" style={{ width: `${clamped}%` }} />
    </div>
  );
};
