"use client";

import React from "react";

export function SantaHatIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Red Hat Body */}
      <path
        d="M10 38C12 18 25 7 42 11C50 13 55 20 56 27C49 23 41 24 38 30C34 36 22 39 10 38Z"
        fill="url(#santaHatRed)"
      />
      {/* Highlight */}
      <path
        d="M17 31C20 19 29 13 40 15"
        stroke="#FF7A8A"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Pom-pom */}
      <circle cx="55" cy="29" r="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
      {/* Fluffy White Brim */}
      <rect
        x="6"
        y="34"
        width="38"
        height="11"
        rx="5.5"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="1.2"
      />
      <defs>
        <linearGradient id="santaHatRed" x1="10" y1="10" x2="54" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E11D48" />
          <stop offset="1" stopColor="#9F1239" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function HollySprigIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Leaf */}
      <path
        d="M23 18C18 11 10 10 4 14C7 17 7 21 5 24C11 25 18 23 23 18Z"
        fill="#0F8A5F"
      />
      <path d="M21 18L9 17" stroke="#34D399" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      {/* Right Leaf */}
      <path
        d="M25 18C30 11 38 10 44 14C41 17 41 21 43 24C37 25 30 23 25 18Z"
        fill="#0B6E4F"
      />
      <path d="M27 18L39 17" stroke="#34D399" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      {/* Berries */}
      <circle cx="24" cy="16" r="3.6" fill="#E11D48" />
      <circle cx="20.5" cy="21" r="3.3" fill="#BE123C" />
      <circle cx="27.5" cy="21" r="3.3" fill="#E11D48" />
      {/* Berry shine */}
      <circle cx="23" cy="15" r="1" fill="#FDA4AF" />
      <circle cx="19.8" cy="20.1" r="0.9" fill="#FDA4AF" />
      <circle cx="26.8" cy="20.1" r="0.9" fill="#FDA4AF" />
    </svg>
  );
}

export function SnowflakeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
      <path d="M12 5l2-2M12 5l-2-2M12 19l2 2M12 19l-2 2M5 12l-2-2M5 12l-2 2M19 12l2-2M19 12l2 2" />
    </svg>
  );
}

const FAIRY_BULBS = [
  { x: 45, y: 12, color: "#E11D48", glow: "rgba(225,29,72,0.55)", delay: "0s" },
  { x: 115, y: 17, color: "#F59E0B", glow: "rgba(245,158,11,0.55)", delay: "0.4s" },
  { x: 185, y: 13, color: "#10B981", glow: "rgba(16,185,129,0.55)", delay: "0.8s" },
  { x: 255, y: 18, color: "#FDE047", glow: "rgba(253,224,71,0.6)", delay: "1.2s" },
  { x: 325, y: 12, color: "#E11D48", glow: "rgba(225,29,72,0.55)", delay: "0.2s" },
  { x: 395, y: 17, color: "#38BDF8", glow: "rgba(56,189,248,0.55)", delay: "0.7s" },
  { x: 465, y: 13, color: "#F59E0B", glow: "rgba(245,158,11,0.55)", delay: "1.1s" },
  { x: 535, y: 18, color: "#10B981", glow: "rgba(16,185,129,0.55)", delay: "0.5s" },
  { x: 605, y: 12, color: "#E11D48", glow: "rgba(225,29,72,0.55)", delay: "0.9s" },
  { x: 675, y: 17, color: "#FDE047", glow: "rgba(253,224,71,0.6)", delay: "0.3s" },
  { x: 745, y: 13, color: "#10B981", glow: "rgba(16,185,129,0.55)", delay: "1.3s" },
];

export function NavbarFairyLights() {
  return (
    <div
      className="pointer-events-none absolute -bottom-[15px] left-8 right-8 h-6 overflow-visible hidden sm:block"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 790 28"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        {/* Subtle draped wire */}
        <path
          d="M0 4 Q 95 20, 195 7 T 395 10 T 595 8 T 790 4"
          fill="none"
          stroke="rgba(15, 118, 110, 0.28)"
          strokeWidth="1.5"
        />
        {FAIRY_BULBS.map((bulb, i) => (
          <g key={i} transform={`translate(${bulb.x}, ${bulb.y})`}>
            {/* Socket */}
            <rect x="-2" y="-4" width="4" height="3.5" rx="0.8" fill="#1E293B" opacity="0.6" />
            {/* Soft glow halo */}
            <circle
              cx="0"
              cy="3"
              r="7"
              fill={bulb.glow}
              className="christmas-twinkle"
              style={{ animationDelay: bulb.delay, transformOrigin: "0px 3px" }}
            />
            {/* Bulb */}
            <ellipse
              cx="0"
              cy="3"
              rx="3"
              ry="4.2"
              fill={bulb.color}
              className="christmas-twinkle"
              style={{ animationDelay: bulb.delay, transformOrigin: "0px 3px" }}
            />
            {/* Highlight */}
            <circle cx="-0.9" cy="1.5" r="0.9" fill="#FFFFFF" opacity="0.8" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HangingOrnament({
  color = "red",
  stringHeight = 64,
  size = 44,
  delay = "0s",
  className = "",
}: {
  color?: "red" | "gold" | "green";
  stringHeight?: number;
  size?: number;
  delay?: string;
  className?: string;
}) {
  const palette = {
    red: { start: "#FB7185", mid: "#E11D48", end: "#881337", accent: "#FDE68A" },
    gold: { start: "#FEF08A", mid: "#F59E0B", end: "#B45309", accent: "#FFFFFF" },
    green: { start: "#34D399", mid: "#0F8A5F", end: "#064E3B", accent: "#FDE68A" },
  }[color];

  const gradId = `ornament-${color}-${size}-${stringHeight}`;

  return (
    <div
      className={`pointer-events-none flex flex-col items-center christmas-sway ${className}`}
      style={{ animationDelay: delay }}
      aria-hidden="true"
    >
      {/* Delicate gold string */}
      <div
        className="w-[1.5px] bg-gradient-to-b from-amber-300/60 via-amber-400/80 to-amber-500"
        style={{ height: `${stringHeight}px` }}
      />
      {/* Bauble SVG */}
      <svg
        width={size}
        height={size + 10}
        viewBox="0 0 56 66"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_10px_18px_rgba(0,0,0,0.12)]"
      >
        {/* Ring */}
        <circle cx="28" cy="5" r="3.5" stroke="#D97706" strokeWidth="2" />
        {/* Cap */}
        <rect x="21" y="7" width="14" height="7" rx="2.5" fill="#F59E0B" />
        <rect x="22.5" y="8.5" width="11" height="2" rx="1" fill="#FEF08A" opacity="0.7" />
        {/* Main Sphere */}
        <circle cx="28" cy="38" r="24" fill={`url(#${gradId})`} />
        {/* Decorative band */}
        <path
          d="M5.5 34C14 39 42 39 50.5 34"
          stroke={palette.accent}
          strokeWidth="2"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        {/* Star motif */}
        <path
          d="M28 29L29.7 33.8L34.5 35.5L29.7 37.2L28 42L26.3 37.2L21.5 35.5L26.3 33.8L28 29Z"
          fill={palette.accent}
          opacity="0.85"
        />
        {/* Glossy highlight */}
        <ellipse
          cx="19"
          cy="27"
          rx="5.5"
          ry="9"
          transform="rotate(-24 19 27)"
          fill="#FFFFFF"
          opacity="0.32"
        />
        <defs>
          <radialGradient
            id={gradId}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(20 26) rotate(52) scale(38)"
          >
            <stop stopColor={palette.start} />
            <stop offset="0.52" stopColor={palette.mid} />
            <stop offset="1" stopColor={palette.end} />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

interface FlakeSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  kind: "dot" | "star";
}

const SNOWFLAKES: FlakeSpec[] = [
  { left: "4%", size: 12, duration: "11s", delay: "0s", drift: "26px", opacity: 0.75, kind: "star" },
  { left: "9%", size: 6, duration: "9s", delay: "-3s", drift: "-18px", opacity: 0.6, kind: "dot" },
  { left: "15%", size: 10, duration: "13s", delay: "-7s", drift: "22px", opacity: 0.7, kind: "star" },
  { left: "21%", size: 7, duration: "10s", delay: "-1.5s", drift: "-24px", opacity: 0.55, kind: "dot" },
  { left: "28%", size: 14, duration: "14s", delay: "-5s", drift: "30px", opacity: 0.65, kind: "star" },
  { left: "34%", size: 6, duration: "8.5s", delay: "-2s", drift: "-16px", opacity: 0.5, kind: "dot" },
  { left: "41%", size: 11, duration: "12s", delay: "-8s", drift: "20px", opacity: 0.65, kind: "star" },
  { left: "48%", size: 5, duration: "9.5s", delay: "-4s", drift: "-22px", opacity: 0.55, kind: "dot" },
  { left: "54%", size: 13, duration: "13.5s", delay: "-6s", drift: "25px", opacity: 0.7, kind: "star" },
  { left: "61%", size: 7, duration: "10.5s", delay: "-0.8s", drift: "-20px", opacity: 0.6, kind: "dot" },
  { left: "68%", size: 11, duration: "12.5s", delay: "-9s", drift: "28px", opacity: 0.7, kind: "star" },
  { left: "74%", size: 6, duration: "9s", delay: "-3.5s", drift: "-18px", opacity: 0.55, kind: "dot" },
  { left: "80%", size: 14, duration: "14.5s", delay: "-6.5s", drift: "24px", opacity: 0.75, kind: "star" },
  { left: "86%", size: 6, duration: "10s", delay: "-2.5s", drift: "-26px", opacity: 0.6, kind: "dot" },
  { left: "92%", size: 12, duration: "11.5s", delay: "-5.5s", drift: "18px", opacity: 0.75, kind: "star" },
  { left: "96%", size: 7, duration: "9.8s", delay: "-1.2s", drift: "-14px", opacity: 0.55, kind: "dot" },
];

export function HeroSnowfall() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-[5]"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="christmas-snowflake absolute -top-6 text-[#60A5FA]/65"
          style={
            {
              left: flake.left,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--flake-drift": flake.drift,
              "--flake-opacity": flake.opacity,
            } as React.CSSProperties
          }
        >
          {flake.kind === "star" ? (
            <span
              className="block"
              style={{ width: flake.size, height: flake.size }}
            >
              <SnowflakeIcon className="w-full h-full drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" />
            </span>
          ) : (
            <span
              className="block rounded-full bg-white shadow-[0_0_8px_rgba(147,197,253,0.9)]"
              style={{ width: flake.size, height: flake.size }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
