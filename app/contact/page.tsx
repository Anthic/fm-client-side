"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-white overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Hero Header Section with Cosmic Nebula Galaxy Background */}
      <div className="relative w-full text-white flex flex-col z-30 bg-[#0d0418]">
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
          <div className="absolute inset-0 bg-[#0d0418]/60 bg-gradient-to-b from-black/40 via-transparent to-[#0a0214]/85" />
        </div>

        {/* Global Navbar */}
        <Navbar />

        {/* Header Title: CONTACT in Cooper Black font */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[50px] font-bold tracking-[0.03em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] font-cooper select-none uppercase">
            CONTACT
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[820px] mx-auto flex flex-col items-center text-center">
          {/* Top 2-Column Info: Location & Email matching screenshot */}
          <div className="w-full max-w-[680px] grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16 items-start justify-center">
            {/* Column 1: Location */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-[75px] h-[75px] flex items-center justify-center">
                <Image
                  src="/images/contact-map.png"
                  alt="Location Map Icon"
                  width={72}
                  height={72}
                  className="object-contain"
                />
              </div>
              <div className="mt-4 font-bold text-gray-900 text-base sm:text-[17px] leading-snug">
                <p>Gainesville, Florida,</p>
                <p>32653, United States</p>
              </div>
            </div>

            {/* Column 2: Email */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-[75px] h-[75px] flex items-center justify-center">
                <Image
                  src="/images/contact-email.png"
                  alt="Email Paper Plane Icon"
                  width={75}
                  height={75}
                  className="object-contain"
                />
              </div>
              <div className="mt-4 font-bold text-gray-900 text-base sm:text-[17px] leading-snug">
                <a
                  href="mailto:Daniel@giniel.com"
                  className="hover:text-purple-600 transition-colors"
                >
                  Daniel@giniel.com
                </a>
              </div>
            </div>
          </div>

          {/* Middle Section: Office Hours & Consultations matching screenshot */}
          <div className="mt-16 sm:mt-20 font-bold text-gray-900 text-base sm:text-[17px] leading-relaxed space-y-1">
            <p>Office hours: M – F, 9:30 AM to 6PM Eastern Time</p>
            <p>Galexis consultations by appointment only.</p>
          </div>

          {/* Bottom Section: Response Time & Spam Prevention Notice matching screenshot */}
          <div className="mt-14 sm:mt-16 text-xs sm:text-[13.5px] text-gray-600 max-w-[660px] leading-relaxed space-y-2">
            <p>
              This is where you can send us a message. We normally reply within one Business day (Mo – Fr). Thank you.
            </p>
            <p>
              We received way too much spam on this page, so please contact us either at Daniel (at){" "}
              <span className="font-medium text-gray-700">giniel.com</span> or call us at (US) three 5 2 – 5 5 four – 4 five 9 four.
            </p>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
