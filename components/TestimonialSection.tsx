"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Just wanted to take a moment to let you know how much of a difference there has been in my life, thanks to Galexis. I could not have done it so elegantly without her help.",
    author: "— R.T.",
  },
  {
    id: 2,
    quote:
      "I'm ever grateful to Galexis. My life is turning into a dream!",
    author: "— M.S.",
  },
  {
    id: 3,
    quote:
      "The clarity, love, and multi-dimensional wisdom from Galexis shifted my entire perspective. I now navigate life's challenges with deep peace and certainty.",
    author: "— C.B.",
  },
  {
    id: 4,
    quote:
      "Galexis' teachings opened doors of self-realization I never knew existed. My connection to my soul path has never been clearer.",
    author: "— J.P.",
  },
  {
    id: 5,
    quote:
      "Working with Galexis' wisdom helped me step out of uncertainty into pure confidence and alignment with my authentic divine power.",
    author: "— D.L.",
  },
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const totalSlides = testimonials.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Autoplay functionality
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section className="relative w-full text-white py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-16 overflow-hidden select-none">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full pointer-events-none -z-20">
        <Image
          src="/images/testimonial.png"
          alt="Client Stories Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Gradient Overlays: #320050A6 and #000000B2 as specified by user */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            "linear-gradient(180deg, #320050A6 0%, rgba(38, 2, 60, 0.72) 45%, #000000B2 100%)",
        }}
      />

      {/* Radial soft ambient glow at the top center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 pointer-events-none -z-10 blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, rgba(50, 0, 80, 0) 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold text-white tracking-[-0.015em] mb-3">
            What Our Clients Say?
          </h2>
          <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#DCA7FF]">
            Real Stories, Real Transformation
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative w-full max-w-5xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slider track viewport */}
          <div className="overflow-hidden px-1 py-4">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {testimonials.map((item, index) => {
                // Determine the second item to display in the 2-column desktop pair
                const nextItem =
                  testimonials[(index + 1) % testimonials.length];

                return (
                  <div
                    key={item.id}
                    className="w-full shrink-0 flex flex-col md:flex-row gap-6 md:gap-8 justify-center"
                  >
                    {/* Card 1 */}
                    <div className="flex-1 bg-white/[0.04] backdrop-blur-md rounded-2xl md:rounded-[22px] border border-white/10 p-7 sm:p-9 md:p-10 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-purple-300/30 hover:bg-white/[0.06] hover:shadow-[0_12px_40px_rgba(147,51,234,0.15)] min-h-[220px] md:min-h-[250px]">
                      <div>
                        {/* Quote mark icon */}
                        <div className="mb-4 text-[#F4F3F5]">
                          <svg
                            className="w-8 h-8 fill-current opacity-70"
                            viewBox="0 0 24 24"
                          >
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                          </svg>
                        </div>
                        {/* Quote text */}
                        <p className="text-[15px] sm:text-base md:text-[16.5px] leading-relaxed text-white/90 font-normal">
                          {item.quote}
                        </p>
                      </div>
                      {/* Author */}
                      <div className="text-right mt-6">
                        <span className="text-sm sm:text-base font-medium text-purple-200/80 italic">
                          {item.author}
                        </span>
                      </div>
                    </div>

                    {/* Card 2 (Shown on desktop for 2-column view, hidden on small mobile) */}
                    <div className="hidden md:flex flex-1 bg-white/[0.04] backdrop-blur-md rounded-2xl md:rounded-[22px] border border-white/10 p-7 sm:p-9 md:p-10 flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-purple-300/30 hover:bg-white/[0.06] hover:shadow-[0_12px_40px_rgba(147,51,234,0.15)] min-h-[220px] md:min-h-[250px]">
                      <div>
                        {/* Quote mark icon */}
                        <div className="mb-4 text-[#F4F3F5]">
                          <svg
                            className="w-8 h-8 fill-current opacity-70"
                            viewBox="0 0 24 24"
                          >
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                          </svg>
                        </div>
                        {/* Quote text */}
                        <p className="text-[15px] sm:text-base md:text-[16.5px] leading-relaxed text-[#F4F3F5] font-normal">
                          {nextItem.quote}
                        </p>
                      </div>
                      {/* Author */}
                      <div className="text-right mt-6">
                        <span className="text-sm sm:text-base font-medium text-[#DCA7FF] italic">
                          {nextItem.author}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Read More Client Stories Trigger to Slide Carousel */}
        <div className="mt-8 sm:mt-10 md:mt-12 text-center">
          <button
            type="button"
            onClick={nextSlide}
            className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#DCA7FF] hover:text-white transition-colors duration-200 cursor-pointer drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)] focus:outline-none"
            aria-label="Read next client stories"
          >
            <span>Read More Client Stories</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

