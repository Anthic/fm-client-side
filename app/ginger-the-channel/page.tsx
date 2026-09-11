import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About the Channel | Galexis Spirit",
  description:
    "Ginger Chalford Metraux, Ph.D. is Galexis' channel. Learn about her 50-year journey as a mystic, astrologer, and spiritual teacher.",
};

export default function GingerTheChannelPage() {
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

        {/* Header Title: About the Channel in Cooper Black */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            About the Channel
          </h1>
        </div>
      </div>

      {/* Main Content Area (Clean White Background matching screenshot) */}
      <main className="flex-1 w-full bg-white text-[#444444] py-12 sm:py-16 md:py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[780px] mx-auto flex flex-col">
          {/* Intro Paragraph */}
          <p className="text-[14.5px] sm:text-[15px] md:text-[15.5px] leading-[1.7] text-[#444444] font-normal mb-8 sm:mb-9">
            <strong className="font-bold text-[#111111]">Ginger</strong> Chalford
            Metraux, Ph.D. is Galexis&apos; channel. She walked the metaphysical,
            occult, and mystic path for 50 years, practicing professionally as a
            nationally known astrologer, spiritual life coach, personal
            development teacher, healer, and more. From vast metaphysical
            experiences, studies, trainings, personal inner work, as well as the
            Galexis Material, Ginger is the Mystic Professor who freely shares her
            accumulated knowledge from mysticism to holistic health to practical
            New Life Manifestation.
          </p>

          {/* Two-Column Layout (Left: Early life text | Right: Ginger Photo) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-10 items-start mb-8 sm:mb-9">
            {/* Left Column Text */}
            <div className="md:col-span-6 flex flex-col text-[14px] sm:text-[14.5px] md:text-[15px] leading-[1.7] text-[#444444]">
              <p>
                Ginger was born in Tennessee to strongly religious parents.
                Being deeply spiritual but rebellious by nature, she started her
                journey of self-discovery away from Tennessee and the Christian
                way. Through the decades of her youth and middle years, Ginger
                learned about and practiced Surat Shabd Yoga (Yoga of the Divine
                Sound Current), fasting and high vibration diets, naturopathy and
                nutrition, transactional analysis (TA), art (commercial and
                illustrative), music (both classical and pop, performing and
                writing), NLP (Neuro-Linguistic Programming), the MariEl Healing
                System, Spiritualism and the occult, applied/psychological
                kinesiology, and shamanism.
              </p>
            </div>

            {/* Right Column: High-resolution Photo matching screenshot */}
            <div className="md:col-span-6 flex justify-center items-start">
              <div className="relative w-full aspect-[568/400] overflow-hidden rounded-[2px] shadow-sm border border-gray-200/60 bg-[#f8f8f8]">
                <Image
                  src="/images/ginger.png"
                  alt="Ginger Chalford Metraux, Ph.D."
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Extended Biographical Paragraphs */}
          <div className="flex flex-col space-y-5 sm:space-y-6 text-[14.5px] sm:text-[15px] md:text-[15.5px] leading-[1.7] text-[#444444]">
            <p>
              She studied with Lazaris (see{" "}
              <Link
                href="https://lazaris.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#9900FF] transition-colors"
              >
                Lazaris.com
              </Link>
              ) through workshops starting in January 1980, and for several
              years with Dr. Gregory Antyuhin, a medical intuitive from Russia,
              in his Modern Day Mystery School in Boca Raton, Florida. She began
              channeling directly upon taking the Channeling course offered by
              renowned medium Alexander Murray of New York. As a professional
              counselor, she has received and given psychic healings of various
              kinds, including shamanic style, Quantum Touch, Reiki, Past-Life
              Regression, and more. Her interests include writing, researching,
              and spending time in nature communing with trees and native plants.
            </p>

            <p>
              In 1984, Ginger received her doctorate from Walden University (now
              Excelsior College in Albany, NY). Her doctoral case study was how
              emotional changes affected visual acuity. After that, she began a
              series of classes called Imagix, essentially personal and spiritual
              development trainings, and began sharing her wisdom in informal but
              deep-shifting coaching sessions. For several years, Ginger was a
              prominent national astrologer, speaking as a faculty member at SEAC,
              AFA, and NCGR conferences. She is the author of two astrological
              books, <em>The Inner Personalities of the Chart</em>, a study of
              Transactional Analysis and Astrology, and{" "}
              <em>Pluto, Planet of Magic and Power</em>, a look into the nature
              of personal transformation as symbolized by (the now non-planet)
              Pluto.
            </p>

            <p>
              In the mid-eighties, she and her husband sought to become more
              &ldquo;self sufficient&rdquo; as Light workers, and she found she
              had a gift of channeling. In July 1988, the beings she channeled
              merged into one entity that Daniel originally called &ldquo;The
              Voice.&rdquo; By 1994, she was giving public channelings and at
              that time, Galexis suggested their name to her, that would enable
              a better connection with them and whoever they spoke to.
            </p>

            <p>
              Ginger is married to Daniel Metraux, aka Daniel the Healer, who
              manages the business side of Galexis. They currently live in their
              own peaceful retreat outside Gainesville, Florida on 5 acres,
              mostly woods.
            </p>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
