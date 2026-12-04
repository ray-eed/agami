import React from "react";

interface LogoProps {
  size?: number;
}

export const AgamiLogo: React.FC<LogoProps> = ({ size = 34 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="36" height="36" rx="11" fill="#F5F3E7" stroke="#2A3853" strokeWidth="1.8" />
    <circle cx="20" cy="20" r="10.5" fill="#CAC4DB" opacity="0.45" />
    <path
      d="M20 8L22.6 17.4L32 20L22.6 22.6L20 32L17.4 22.6L8 20L17.4 17.4L20 8Z"
      fill="#D3C187"
      stroke="#2A3853"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="20" r="2.6" fill="#2A3853" />
  </svg>
);
