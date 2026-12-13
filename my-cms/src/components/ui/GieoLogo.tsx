import React from "react";
import Image from "next/image";

export function GieoLogo({
  src,
  variant = "dark",
  className = "h-8 w-auto",
}: {
  src?: string;
  variant?: "dark" | "light";
  className?: string;
}) {
  if (src) {
    return (
      <span className={`relative inline-block w-36 shrink-0 ${className}`}>
        <Image src={src} alt="GIEO & Partner" fill unoptimized className="object-contain object-left" />
      </span>
    );
  }

  const textColor = variant === "light" ? "#FFFFFF" : "#050C19";
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 140 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        aria-label="GIEO & Partner"
      >
        <defs>
          <linearGradient id="gieoLeaf" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00C9EF" />
            <stop offset="100%" stopColor="#1240FF" />
          </linearGradient>
        </defs>
        {/* G */}
        <path
          d="M22 10C14.8 10 9 15.8 9 23C9 30.2 14.8 36 22 36C27.5 36 32.1 32.6 33.9 27.8H22.5V22.5H39.5V23.5C39.5 33.4 31.8 41 22 41C11.8 41 3.5 32.9 3.5 23C3.5 13.1 11.8 5 22 5C27.4 5 32.3 7.2 35.6 10.9L31.4 14.7C29 11.9 25.7 10 22 10Z"
          fill={textColor}
        />
        {/* I */}
        <rect x="45" y="13" width="6" height="27" rx="1.5" fill={textColor} />
        {/* Cyan-Blue Leaf */}
        <path
          d="M45 9C45 5.2 49.5 2 58 2H68C64.5 7 58.5 10 51 10H45V9Z"
          fill="url(#gieoLeaf)"
        />
        {/* E */}
        <path
          d="M58 23C58 15.8 63.8 10.5 71.5 10.5C78.8 10.5 84 15.4 84 22.8V24.8H64C64.8 29.2 68.1 31.8 72.4 31.8C75.7 31.8 78.3 30.5 80.2 28.4L83.6 32C80.9 35.1 76.9 36.8 72.1 36.8C63.8 36.8 58 31.1 58 23ZM78.2 20.6C77.5 16.9 74.8 14.9 71.4 14.9C67.6 14.9 64.9 17.1 64.1 20.6H78.2Z"
          fill={textColor}
        />
        {/* O */}
        <path
          d="M107 10.5C116.2 10.5 123 16.8 123 23.8C123 30.8 116.2 37 107 37C97.8 37 91 30.8 91 23.8C91 16.8 97.8 10.5 107 10.5ZM107 15.8C101.2 15.8 97 19.3 97 23.8C97 28.3 101.2 31.7 107 31.7C112.8 31.7 117 28.3 117 23.8C117 19.3 112.8 15.8 107 15.8Z"
          fill={textColor}
        />
      </svg>
    </div>
  );
}
