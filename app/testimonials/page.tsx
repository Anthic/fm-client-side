import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Testimonials | Galexis Spirit",
  description:
    "Read inspiring words, gratitude, and heartfelt testimonials from people whose lives have been transformed by Galexis.",
};

interface TestimonialItem {
  quote: string;
  author: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote:
      "“Very uplifting workshop. I count this afternoon as one of the important times in my life. I felt an opening up and clarification of the meditative state.”",
    author: "B.D.L.",
  },
  {
    quote: "“The energy I feel with Galexis is so uplifting and healing!”",
    author: "A.S.",
  },
  {
    quote: "“Galexis is a Goddess-send. Thanks!”",
    author: "J.F.",
  },
  {
    quote:
      "“The transition that I’ve been going through for the past 5 years which includes 'getting out of the box' has been particularly rough at times, and Galexis has been a huge help to me.”",
    author: "K.K.",
  },
  {
    quote:
      "“Just wanted to take a moment to let you know how much of a difference there has been in my life, thanks to Galexis. I could not have done it so elegantly without her help.”",
    author: "R.T.",
  },
  {
    quote:
      "“Words cannot describe this experience. Thank you for offering this gift to us.”",
    author: "M.E.",
  },
  {
    quote:
      "“I appreciate all you have done to assist me, and you have really helped me at a very tough point in my journey. Thanks.”",
    author: "H.R.",
  },
  {
    quote: "“I'm ever grateful to Galexis. My life is turning into a dream!”",
    author: "M.S.",
  },
  {
    quote:
      "“The love, assistance, and encouragement I receive from Galexis is truly immeasurable and amazing.”",
    author: "L.L.",
  },
  {
    quote:
      "“I am writing to express my gratitude for all the wonderful assistance Galexis has given me. Readily do I tell people I wouldn't be having the nice time I currently am, were it not for Galexis’ enlightened help. I'll always consider May 10, 1996 our anniversary and bless that day forever! Galexis deserves a giant medal and it is imbued with my gratitude. Galexis, I love you.”",
    author: "L.L.",
  },
  {
    quote:
      "“I came to this last evening with great physical pain. From the meditation, I allowed a healing and immediately felt relief.”",
    author: "S.A",
  },
  {
    quote: "“Galexis put all the pieces together!”",
    author: "T.L.",
  },
  {
    quote:
      "“I got help and it has started things moving for me. I appreciate it tremendously.”",
    author: "P.R.",
  },
];

export default function TestimonialsPage() {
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

        {/* Header Title: Testimonials in Cooper Black */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Testimonials
          </h1>
        </div>
      </div>

      {/* Main Content Area (Clean White Background matching screenshot) */}
      <main className="flex-1 w-full bg-white text-[#444444] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto w-full flex flex-col space-y-9 sm:space-y-11">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center max-w-[700px] mx-auto"
            >
              <p className="text-[14.5px] sm:text-[15px] md:text-[15.5px] leading-[1.7] text-[#444444] font-normal">
                {item.quote}
              </p>
              <span className="mt-2.5 font-bold italic text-[14px] sm:text-[14.5px] text-[#222222]">
                {item.author}
              </span>
            </div>
          ))}
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
