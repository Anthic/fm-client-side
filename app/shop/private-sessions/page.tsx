"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivateSessionsPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0d0418] overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Hero Header Section with Cosmic Nebula Galaxy Background */}
      <div className="relative w-full text-white flex flex-col z-30">
        <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
          <Image
            src="/images/banner.jpg"
            alt="Galaxy Cosmic Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0d0418]/55 bg-gradient-to-b from-black/35 via-transparent to-[#0a0214]/80" />
        </div>

        <Navbar />

        {/* Header Title: Private Sessions */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Private Sessions
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1020px] mx-auto flex flex-col">
          {/* Prominent Pink Notice Box */}
          <div className="w-full bg-[#DF738D] text-white py-5 sm:py-6 px-6 sm:px-8 rounded-lg shadow-sm mb-10 text-left">
            <p className="text-[14px] sm:text-[15.5px] font-bold leading-relaxed">
              Please do not purchase a session without having a confirmed appointment time!
            </p>
            <p className="text-[13.5px] sm:text-[14.5px] font-medium leading-relaxed mt-1.5 opacity-95">
              If you do, your funds will be refunded minus a US$10 transaction fee.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
