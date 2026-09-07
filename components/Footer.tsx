"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import CustomButton from "./CustomButton";



export default function Footer() {
  return (
    <footer className="relative w-full text-white overflow-hidden isolate selection:bg-purple-500 selection:text-white">
      {/* Background Image with Light/Subtle Overlay */}
      <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <Image
          src="/images/footer.png"
          alt="Galexis Footer Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Very light subtle overlay so the footer artwork is clearly visible */}
        <div className="absolute inset-0 bg-black/15 bg-gradient-to-b from-transparent via-transparent to-[#05010b]/50" />
      </div>

      {/* Background Ambient Glows & Sacred Geometry Watermark */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">

        {/* Ambient Purple/Magenta Radial Nebula Glow */}
        <div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(13, 3, 26, 0) 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.35) 0%, rgba(13, 3, 26, 0) 70%)",
          }}
        />

        {/* Sacred Geometry Flower of Life Watermark on Bottom Right */}
        <div className="absolute -bottom-16 -right-16 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] opacity-[0.07] pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full stroke-purple-200 fill-none" strokeWidth="0.75">
            <circle cx="100" cy="100" r="40" />
            <circle cx="100" cy="60" r="40" />
            <circle cx="100" cy="140" r="40" />
            <circle cx="65.36" cy="80" r="40" />
            <circle cx="134.64" cy="80" r="40" />
            <circle cx="65.36" cy="120" r="40" />
            <circle cx="134.64" cy="120" r="40" />
            <circle cx="100" cy="20" r="40" />
            <circle cx="100" cy="180" r="40" />
            <circle cx="30.72" cy="60" r="40" />
            <circle cx="169.28" cy="60" r="40" />
            <circle cx="30.72" cy="140" r="40" />
            <circle cx="169.28" cy="140" r="40" />
            <circle cx="100" cy="100" r="80" />
          </svg>
        </div>
      </div>

      {/* Main Footer Content Grid */}
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 xl:gap-12 items-start">
          {/* Column 1: Brand Logo & Description */}
          <div className="lg:col-span-4 flex flex-col items-start">
            {/* Logo Container */}
            <div className="relative inline-block w-[160px] sm:w-[175px] mb-4 group">
              <Link href="/" aria-label="Galexis Home" className="block">
                <Image
                  src="/images/mainLogo.png"
                  alt="Galexis Logo"
                  width={175}
                  height={64}
                  className="w-full h-auto object-contain drop-shadow-[0_0_18px_rgba(220,167,255,0.65)]"
                />
              </Link>
            </div>

            {/* Brand Description */}
            <p className="text-[13.5px] sm:text-[14px] leading-[1.68] text-[#9D8BAE] font-normal max-w-[310px]">
              GALEXIS is a group of beings who speak as One through the channel
              Ginger Metraux, Ph.D. These beings come from various levels, planes,
              dimensions, and planetary systems.
            </p>
          </div>

          {/* Column 2: Quick Links (2-column layout) */}
          <div className="lg:col-span-5 sm:pl-2">
            <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#DCA7FF] tracking-wide mb-4 sm:mb-5">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-x-6 sm:gap-x-8">
              <ul className="flex flex-col space-y-2.5 sm:space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/free-gift"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    Free Gift
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    Shop
                  </Link>
                </li>
              </ul>
              <ul className="flex flex-col space-y-2.5 sm:space-y-3">
                <li>
                  <Link
                    href="/blog"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    Galexis Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/events"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-[13.5px] sm:text-[14px] text-white/80 hover:text-white transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Contact Info & Action */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <div className="flex flex-col space-y-3.5 sm:space-y-4 mb-5">
              {/* Address */}
              <div className="flex items-start gap-2.5 sm:gap-3 text-[13.5px] sm:text-[14px] text-white/85 leading-snug">
                <MapPin className="w-4 h-4 text-[#DCA7FF] shrink-0 mt-0.5" />
                <span>Gainesville, Florida, 32653, United States</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5 sm:gap-3 text-[13.5px] sm:text-[14px] text-white/85">
                <Mail className="w-4 h-4 text-[#DCA7FF] shrink-0" />
                <a
                  href="mailto:Daniel@giniel.com"
                  className="hover:text-white hover:underline transition-colors duration-200"
                >
                  Daniel@giniel.com
                </a>
              </div>
            </div>

            {/* Custom Contact Us Button */}
            <CustomButton
              href="/contact"
              text="Contact Us"
              showDefaultIcon={false}
              size="sm"
              className="h-10 px-6 rounded-[12px] font-medium text-sm shadow-[0_4px_16px_rgba(153,0,255,0.35)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Copyright Bar */}
      <div className="w-full bg-[#05010B] border-t border-purple-900/30 py-4 sm:py-5 px-4 text-center">
        <p className="text-[12px] sm:text-[13px] text-[#867694] font-normal tracking-wide">
          Galexis Spirit © All Rights Reserved 2006 – 2026 Giniel, Inc., Gainesville FL 32653, USA
        </p>
      </div>
    </footer>
  );
}
