"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export default function WelcomeVideoSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="relative w-full bg-[#F8D5E5] text-[#1E0231] pt-4 sm:pt-6 md:pt-8 lg:pt-10 pb-16 sm:pb-20 md:pb-24 lg:pb-28 px-4 sm:px-6 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Eyebrow Subtitle */}
        <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
          <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.22em] uppercase text-[#9725D6] select-none">
            ✦ &nbsp;A MESSAGE AND WELCOME FROM THE CHANNEL&nbsp; ✦
          </span>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-bold text-[#1E0231] tracking-[-0.015em] mb-8 sm:mb-10 md:mb-12">
          Ginger Metraux, Ph.D.
        </h2>

        {/* Video Card Container */}
        <div className="relative w-full max-w-243 mx-auto group">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative w-full aspect-972/580 cursor-pointer transition-transform duration-300 group-hover:scale-[1.01] focus:outline-none block text-left"
            aria-label="Play welcome message video from Ginger Metraux, Ph.D."
          >
            <Image
              src="/images/samplevideo.png"
              alt="Watch the welcome message from Ginger Metraux, Ph.D."
              fill
              sizes="(max-width: 1024px) 100vw, 972px"
              className="object-contain object-center"
              priority
            />
          </button>
        </div>
      </div>

      {/* Video Modal Preview */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 transition-all duration-300"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-purple-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 text-white hover:bg-black/90 transition-colors"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative aspect-[972/580] w-full flex items-center justify-center bg-neutral-950">
              <Image
                src="/images/samplevideo.png"
                alt="Ginger Metraux Welcome Video"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
