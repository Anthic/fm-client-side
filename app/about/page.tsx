import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Galexis | Galexis Spirit",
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
          <p className="text-[15.5px] sm:text-[16.5px] md:text-[17px] leading-[1.78] text-[#2B2B2B] font-normal mb-8 sm:mb-10">
            <strong className="font-bold text-[#111111]">Galexis</strong> is a
            group of multi-dimensional non-physical beings who speak as One
            through me, the trance channel Ginger Chalford Metraux. Galexis came
            through initially because they volunteered to come and help with my
            and Daniel’s healing, understanding, and spiritual development (see{" "}
            <Link
              href="/galexis-story"
              className="text-purple-700 hover:text-purple-900 underline font-medium"
            >
              The Story of Galexis
            </Link>{" "}
            for details). Over the 30-some years of channeling Galexis, they have
            helped us develop intuition, psychic ability, healing ability,
            medical intuition ability, communication skills, and creativity.
          </p>

          {/* Middle Video / Image Card */}
          <div className="w-full mb-10 sm:mb-12 flex justify-center">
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

          {/* Practical Side & Mentors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center mb-8 sm:mb-10">
            {/* Left Column: Description Paragraphs */}
            <div className="md:col-span-7 flex flex-col space-y-5 sm:space-y-6 text-[15px] sm:text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B2B2B]">
              <p>
                But we soon found out that they had a very practical side to
                themselves. We got sage practical advice on all our mundane
                activities as well, when we asked. So we kept asking! Over the
                years, Galexis has helped give us feedback and directions when we
                were stuck or lost, to get us back on our true track, our Soul
                Path. When we attended a workshop with new techniques and
                processes, Galexis helped us to see practically how to apply them
                in daily life.
              </p>

              <p>
                While initially the group identified itself as being composed of
                seven entities, Galexis blended with my and Daniel’s spirit Team,
                guides, Higher Selves, so that they became quite numerous! Galexis
                can call in experts in every field to give sage advice or add a
                useful perspective to what is going on. It’s like having a huge
                group of mentors at our disposal for an ongoing personal workshop!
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

          {/* Remaining Body Paragraphs */}
          <div className="flex flex-col space-y-5 sm:space-y-6 text-[15px] sm:text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B2B2B]">
            <p>
              So it was natural for us to want this exceptionally practically
              applied spirituality to be available to others as well. So Galexis
              accepted this gladly and excitedly, as they love to love and heal
              and share with all the lovely luminous beings we offered Galexis
              to. We found that some of these clients or friends of Galexis were
              functioning at higher levels than we were, so we were delighted to
              see that Galexis could reveal insights and support to people at all
              levels of spiritual development, from beginner to very advanced!
            </p>

            <p>
              They volunteered to take on a Mission to give to whoever requests a
              reading the support (insights and techniques and healing) to enable
              them to step into their greater selves and make sense of the crazy
              world while manifesting better things in their lives too.
            </p>

            <p>
              So here is what Galexis says their Mission to you is, should you
              wish to work with them. They can help you expand your
              consciousness, get answers to your burning questions, or even to be
              a regular psychic when you need precise feedback. You are destined
              to be your truer Luminous Self (a choice made before you incarnated
              here), so Galexis can help you personally move through this Great
              Shift of Awakening on the Planet as humanity moves from 3D
              consciousness to 4D awareness and functioning.
            </p>

            <p>
              They reveal to you paths to the four pillars of your Greater Self -
              the freedom to be yourself in every way, empowered to make positive
              and correct choices for yourself and the greater good, to love and
              be loved at ever greater capacity, and to rely or lean upon your
              Spirit Team, to trust the process knowing that the Universe has
              your back.
            </p>

            <p>
              And they also support you practically in channeling your divine
              nature into your life, i.e. to Love/Touch/Heal, to
              Dream/Create/Manifest, and to Grow/Learn/Know Yourself.
            </p>

            <p>
              When you attend a workshop, whether in person or online, or have a
              reading with Galexis, sometimes over a hundred beings will show up
              for you when I go into trance! You can imagine how busy the field
              is during a workshop. Every one of you has at least 40 spirit
              guides or unseen friends, your Spiritual Team and they blend with
              them all and have a grand party of celebrating your Light every
              time.
            </p>

            <p>
              The basic trainings are available in the{" "}
              <Link
                href="/shop"
                className="text-purple-700 hover:text-purple-900 underline font-medium"
              >
                Shop
              </Link>{" "}
              under{" "}
              <Link
                href="/shop/living-your-magical-life-videos"
                className="text-purple-700 hover:text-purple-900 underline font-medium"
              >
                Living a Magical Life
              </Link>
              , the tune-ups and practical techniques of daily life and healing
              are available in the Love and Healing section.
            </p>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
