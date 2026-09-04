import React from "react";
import Image from "next/image";

// Sparkle Star Component representing the shining stars on the logo
interface StarProps {
  top: string;
  left: string;
  size?: number; // size in px on desktop
  duration?: string;
  delay?: string;
  className?: string;
}

function ShiningStar({
  top,
  left,
  size = 22,
  duration = "3s",
  delay = "0s",
  className = "",
}: StarProps) {
  return (
    <div
      className={`absolute pointer-events-none z-10 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 ${className}`}
      style={{
        top,
        left,
        ["--shine-duration" as string]: duration,
        ["--shine-delay" as string]: delay,
      }}
    >
      {/* Outer cross flare rays */}
      <div
        className="absolute animate-star-flare pointer-events-none"
        style={{
          width: `${size * 2.2}px`,
          height: `${size * 2.2}px`,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-white/90 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
          fill="currentColor"
        >
          {/* Horizontal and vertical long light beams */}
          <ellipse cx="50" cy="50" rx="48" ry="2.5" fill="url(#flareGradH)" />
          <ellipse cx="50" cy="50" rx="2.5" ry="48" fill="url(#flareGradV)" />
          <defs>
            <radialGradient id="flareGradH" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="40%" stopColor="#e9d5ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="flareGradV" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="40%" stopColor="#e9d5ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Main 4-point Diamond Star */}
      <div
        className="animate-star-shine relative flex items-center justify-center pointer-events-none"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-white drop-shadow-[0_0_10px_rgba(255,255,255,1)] drop-shadow-[0_0_18px_rgba(220,167,255,0.9)]"
          fill="currentColor"
        >
          {/* 4-pointed Sparkle Shape */}
          <path d="M50 0 C50 32, 68 50, 100 50 C68 50, 50 68, 50 100 C50 68, 32 50, 0 50 C32 50, 50 32, 50 0 Z" />
          {/* Inner core bright glow */}
          <circle cx="50" cy="50" r="14" fill="#ffffff" />
        </svg>
      </div>
    </div>
  );
}

// Mapped positions matching the white sparkles directly on the Galexis letters
const starPositions = [
  // 'G' sparkles
  { top: "24%", left: "10.5%", size: 28, duration: "2.8s", delay: "0s" },
  { top: "58%", left: "13.5%", size: 20, duration: "3.4s", delay: "1.2s" },
  { top: "72%", left: "18.5%", size: 16, duration: "2.4s", delay: "0.5s" },

  // 'a' sparkles
  { top: "44%", left: "24.5%", size: 22, duration: "3.1s", delay: "1.7s" },
  { top: "68%", left: "30%", size: 18, duration: "2.6s", delay: "0.9s" },

  // 'l' sparkles
  { top: "18%", left: "36.8%", size: 30, duration: "2.5s", delay: "0.2s" },
  { top: "60%", left: "39%", size: 20, duration: "3.6s", delay: "1.9s" },
  { top: "78%", left: "42%", size: 16, duration: "2.9s", delay: "0.7s" },

  // 'e' sparkles
  { top: "48%", left: "50%", size: 22, duration: "3.2s", delay: "1.4s" },
  { top: "70%", left: "54%", size: 18, duration: "2.7s", delay: "2.1s" },

  // 'x' sparkles
  { top: "25%", left: "60.5%", size: 26, duration: "3.0s", delay: "0.4s" },
  { top: "54%", left: "65.5%", size: 24, duration: "2.8s", delay: "1.8s" },
  { top: "75%", left: "70%", size: 18, duration: "3.5s", delay: "1.0s" },

  // 'i' sparkles (especially the prominent star at the top of 'i')
  { top: "16%", left: "77.8%", size: 32, duration: "2.2s", delay: "0.1s" },
  { top: "62%", left: "78.8%", size: 20, duration: "3.3s", delay: "1.5s" },

  // 's' sparkles
  { top: "42%", left: "88.2%", size: 26, duration: "2.9s", delay: "0.8s" },
  { top: "72%", left: "92.5%", size: 22, duration: "3.7s", delay: "2.0s" },
];

export default function Banner() {
  return (
    <section className="relative w-full flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-0 sm:pt-1 pb-10 sm:pb-14">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Top Header: WELCOME TO with decorative lines */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-2 sm:mb-3 text-purple-200/90">
          <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-purple-300/80 relative flex items-center justify-end">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-300/90 inline-block"></span>
          </div>
          <span className="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-purple-100">
            Welcome To
          </span>
          <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-purple-300/80 relative flex items-center justify-start">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-300/90 inline-block"></span>
          </div>
        </div>

        {/* Galexis Main Logo Heading with Glowing Ethereal Backdrop Aura & Shining Star Sparkles */}
        <div className="relative flex items-center justify-center my-2 sm:my-4">
          {/* Luminous Glow (#DCA7FF99) behind the logo with pulsing animation */}
          <div
            className="absolute -inset-10 sm:-inset-16 rounded-full pointer-events-none -z-10 blur-2xl sm:blur-3xl opacity-85 animate-aura-pulse"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(220, 167, 255, 0.7) 0%, rgba(192, 132, 252, 0.4) 45%, rgba(147, 51, 234, 0) 75%)",
            }}
          />

          {/* Logo Container with Animated Sparkle Overlay */}
          <div className="relative inline-block w-[380px] sm:w-[580px] md:w-[660px]">
            <Image
              src="/images/mainLogo.png"
              alt="Galexis"
              width={660}
              height={240}
              priority
              className="w-full h-auto object-contain drop-shadow-[0_0_28px_rgba(220,167,255,0.75)]"
            />

            {/* Shining Stars positioned on top of the logo stars */}
            {starPositions.map((pos, idx) => (
              <ShiningStar
                key={idx}
                top={pos.top}
                left={pos.left}
                size={pos.size}
                duration={pos.duration}
                delay={pos.delay}
              />
            ))}
          </div>
        </div>

        {/* Advanced Glassmorphic Animated Quote Card */}
        <div className="mt-8 sm:mt-10 relative max-w-2xl w-full group">
          {/* Ambient Glow Aura behind the glass card */}
          <div
            className="absolute -inset-1 rounded-2xl sm:rounded-3xl opacity-60 blur-xl transition duration-500 group-hover:opacity-100 animate-border-glow -z-10"
            style={{
              background:
                "linear-gradient(135deg, rgba(220, 167, 255, 0.35) 0%, rgba(168, 85, 247, 0.2) 50%, rgba(236, 72, 153, 0.25) 100%)",
            }}
          />

          {/* Glass Card Container */}
          <div
            className="relative overflow-hidden rounded-xl sm:rounded-2xl px-6 py-6 sm:px-10 sm:py-7 border transition-all duration-300 backdrop-blur-md sm:backdrop-blur-xl bg-[#140624]/45 hover:bg-[#18082c]/55 hover:scale-[1.01]"
            style={{
              borderColor: "rgba(220, 167, 255, 0.5)",
              boxShadow:
                "0 8px 32px 0 rgba(147, 51, 234, 0.25), inset 0 1px 1px 0 rgba(255, 255, 255, 0.2), inset 0 -1px 1px 0 rgba(220, 167, 255, 0.15)",
            }}
          >
            {/* Animated Sweeping Glass Light Shimmer */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div
                className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-glass-shimmer pointer-events-none"
              />
            </div>

            {/* Quote Text */}
            <p className="relative z-10 text-[15px] sm:text-base md:text-[16.5px] leading-relaxed text-white/95 font-normal tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
              Your time has come. Embrace your Soul Purpose, craft your Magical
              Life, and elegantly navigate through the Chaos years to thrive and
              shine.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
