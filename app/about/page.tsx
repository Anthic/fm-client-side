import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Galexis | Galexis Spirit",
  description:
    "Galexis is a group of multi-dimensional non-physical beings who speak as One through the trance channel Ginger Chalford Metraux, Ph.D.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0d0418] overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Hero Header Section with Cosmic Galaxy Background */}
      <div className="relative w-full text-white flex flex-col z-30">
        {/* Background Image covering Navbar and Header */}
        <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
          <Image
            src="/images/banner.jpg"
            alt="Galaxy Cosmic Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Subtle cosmic dark tint to match screenshot */}
          <div className="absolute inset-0 bg-[#0d0418]/50 bg-gradient-to-b from-black/30 via-transparent to-[#0a0214]/75" />
        </div>

        {/* Global Navbar */}
        <Navbar />

        {/* Header Title: Galexis in Cooper Black */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Galexis
          </h1>
        </div>
      </div>

      {/* Main Content Area (Clean White Background) */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-12 sm:py-16 md:py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[880px] mx-auto flex flex-col">
          {/* Intro Paragraph */}
          <p className="text-[15.5px] sm:text-[16.5px] md:text-[17px] leading-[1.78] text-[#2B2B2B] font-normal mb-8 sm:mb-12">
            <strong className="font-bold text-[#111111]">Galexis</strong> is a
            group of multi-dimensional non-physical beings who speak as One
            through the trance channel Ginger Chalford Metraux, Ph.D. Their
            Mission is to support you through the Great Consciousness
            Shift/Evolutionary Portal into your New Life and New World.
          </p>

          {/* Middle Video / Image Card */}
          <div className="w-full mb-10 sm:mb-14 flex justify-center">
            <div className="relative w-full max-w-[760px] aspect-[760/428] rounded-xl overflow-hidden shadow-[0_6px_28px_rgba(0,0,0,0.1)] bg-[#0d0418]">
              <Image
                src="/images/aboutVideo.png"
                alt="Ginger Chalford Metraux, Ph.D. - Galexis Channel"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-contain object-center"
              />
            </div>
          </div>

          {/* Two-Column Section: Text + Cosmic Artwork */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center mb-8 sm:mb-10">
            {/* Left Column: Description Paragraphs */}
            <div className="md:col-span-7 flex flex-col space-y-5 sm:space-y-6 text-[15px] sm:text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B2B2B]">
              <p>
                <strong className="font-bold text-[#111111]">In</strong> seminars
                and private sessions, Galexis is your kind and loving friend who
                speaks with love, inspiring you with the vital information,
                understandings, and revelations you need so that you can claim and
                own your Greater Self, the powerful master of manifestation who
                co-creates with the Divine.
              </p>

              <p>
                <strong className="font-bold text-[#111111]">Galexis</strong> taps
                into extensive knowledge base of the channel, including all her
                personal and professional experiences. Whether in person, over
                the phone, or through recorded seminars, Galexis combines forces
                with the spiritual guides of anyone listening to them. Galexis can
                answer your questions on any and every topic, from the most
                esoteric to the most mundane.
              </p>
            </div>

            {/* Right Column: Cosmic Nebula Artwork */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-[0_6px_24px_rgba(147,51,234,0.18)]">
                <Image
                  src="/images/banner.jpg"
                  alt="Cosmic Nebula Galaxy"
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Concluding Paragraph */}
          <p className="text-[15px] sm:text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B2B2B] font-normal">
            <strong className="font-bold text-[#111111]">Whether</strong> you
            are a healer, teacher, pathfinder, and/or mapmaker, you can use
            Galexis&apos; applied science of magical manifestation to craft the
            fulfilling, joyous life of your Destiny. Galexis can help you find
            and develop your true motivation, passion and purpose that
            you&apos;ll express and share into the world. Let Galexis touch you
            with their wisdom and support you on your unique and glorious life
            path.
          </p>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
