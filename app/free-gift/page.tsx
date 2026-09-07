import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FreeGiftForm from "@/components/FreeGiftForm";

export const metadata: Metadata = {
  title: "Free Gift | Galexis Spirit",
  description:
    "By requesting these two free gifts, you consent to being added to the GINIEL (GINger and danIEL) mail list. Receive 'The Luminous Human, Your New Blueprint' seminar and 'Your Destiny Starts Now' talk.",
};

export default function FreeGiftPage() {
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
          {/* Subtle cosmic dark tint matching home page */}
          <div className="absolute inset-0 bg-[#0d0418]/50 bg-gradient-to-b from-black/30 via-transparent to-[#0a0214]/75" />
        </div>

        {/* Global Navbar */}
        <Navbar />

        {/* Header Title: Free Gift in Cooper Black, Uppercase and lowercase */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Free Gift
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#1a1a1a] py-16 sm:py-20 md:py-24 px-6 sm:px-8 lg:px-12 flex items-center justify-center">
        <div className="max-w-[960px] mx-auto flex flex-col items-center text-center">
          {/* Paragraph 1: GINIEL mail list consent */}
          <p className="text-[15.5px] sm:text-[17px] md:text-[18px] leading-[1.65] sm:leading-[1.7] text-[#1a1a1a] font-semibold tracking-[-0.01em]">
            By requesting these two free gifts, you consent to being added to
            the <span className="text-[#8A2BE2] font-bold">GINIEL</span> (
            <span className="text-[#1D4ED8] font-bold">GIN</span>ger and dan
            <span className="text-[#1D4ED8] font-bold">IEL</span>) mail list.
            Every Communication with you will include an Unsubscribe Link.
          </p>

          {/* Paragraph 2: Two free gifts description */}
          <p className="mt-8 sm:mt-10 md:mt-12 text-[15.5px] sm:text-[17px] md:text-[18px] leading-[1.65] sm:leading-[1.7] text-[#1a1a1a] font-semibold tracking-[-0.01em]">
            If you sign up you will receive two FREE gifts: The Love and Healing
            Seminar &ldquo;The Luminous Human, Your New Blueprint&rdquo; and the
            transcript of the Galexis talk &ldquo;Your Destiny Starts Now.&rdquo;
          </p>

          {/* Free Gift Signup Form with First Name, Last Name, and Email */}
          <FreeGiftForm />
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
