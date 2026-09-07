import React from "react";
import Image from "next/image";



export default function Banner() {
  return (
    <section className="relative w-full flex-1 flex flex-col items-center justify-start text-center px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 md:pt-[100px] pb-12 sm:pb-16">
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

        {/* Galexis Main Logo Heading */}
        <div className="relative flex items-center justify-center my-2 sm:my-4">
          {/* Luminous Glow (#DCA7FF99) behind the logo with pulsing animation */}
          <div
            className="absolute -inset-10 sm:-inset-16 rounded-full pointer-events-none -z-10 blur-2xl sm:blur-3xl opacity-85 animate-aura-pulse"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(220, 167, 255, 0.7) 0%, rgba(192, 132, 252, 0.4) 45%, rgba(147, 51, 234, 0) 75%)",
            }}
          />

          {/* Logo Container */}
          <div className="relative inline-block w-[380px] sm:w-[580px] md:w-[660px]">
            <Image
              src="/images/mainLogo.png"
              alt="Galexis"
              width={660}
              height={240}
              priority
              className="w-full h-auto object-contain drop-shadow-[0_0_28px_rgba(220,167,255,0.75)]"
            />
          </div>
        </div>

        {/* Advanced Glassmorphic Animated Quote Card */}
        <div className="mt-16 sm:mt-20 md:mt-[120px] relative max-w-2xl w-full group">
          {/* Ambient Glow Aura behind the glass card */}
          <div
            className="absolute -inset-1  opacity-60 blur-xl transition duration-500 group-hover:opacity-100 animate-border-glow -z-10"
            style={{
              background:
                "linear-gradient(135deg, rgba(220, 167, 255, 0.35) 0%, rgba(168, 85, 247, 0.2) 50%, rgba(236, 72, 153, 0.25) 100%)",
            }}
          />

          {/* Glass Card Container */}
          <div
            className="relative overflow-hidden px-6 py-6 sm:px-10 sm:py-7 border transition-all duration-300 backdrop-blur-md sm:backdrop-blur-xl bg-[#140624]/45 hover:bg-[#18082c]/55 hover:scale-[1.01]"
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
