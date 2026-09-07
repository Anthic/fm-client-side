import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Galexis' Mission | Galexis Spirit",
  description:
    "Learn about Galexis' Mission to support you through the Great Consciousness Shift into your New Life and New World.",
};

export default function GalexisMissionPage() {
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
          {/* Subtle cosmic dark tint matching the design */}
          <div className="absolute inset-0 bg-[#0d0418]/50 bg-gradient-to-b from-black/30 via-transparent to-[#0a0214]/75" />
        </div>

        {/* Global Navbar */}
        <Navbar />

        {/* Header Title: Galexis' Mission in Cooper Black */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Galexis&apos; Mission
          </h1>
        </div>
      </div>

      {/* Main Content Area (Clean White Background) */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-12 sm:py-16 md:py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[880px] mx-auto flex flex-col">
          {/* Section 1: Intro Paragraph */}
          <p className="text-[14.5px] sm:text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B2B2B] font-normal mb-8 sm:mb-10">
            Galexis came through initially because they were asked to come and
            help with Daniel and Ginger&apos;s healing and understanding (see{" "}
            <Link
              href="/galexis-story"
              className="underline hover:text-[#9900FF] transition-colors"
            >
              The Story of Galexis for details
            </Link>
            ). They also agreed, with the full support of the channel, to
            assist in two conscious purposes. One, to help the channel Ginger
            and her husband Daniel develop intuition, psychic ability, healing
            ability, communication skills, and creativity. Additionally, to
            assist them in fulfilling their personal dreams.
          </p>

          {/* Section 2: Two-Column (Left Text + Right Image galexisMission.png) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start mb-10 sm:mb-14">
            {/* Left Column: Two Paragraphs */}
            <div className="md:col-span-7 flex flex-col space-y-5 sm:space-y-6 text-[14.5px] sm:text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B2B2B]">
              <p>
                Galexis second purpose is to help those people who are willing
                to be supported to fulfill their two missions. Many of us Light
                Workers have incarnated on the planet at this time to witness
                and participate in a grand consciousness shift, often called
                simply The Shift. The first mission for every one of us is
                personal realization, or the remembering of who we are as
                divine beings. This enables us to wrap up our birth and death
                cycles, so that we can return to Divine Union (Home).
              </p>

              <p>
                To help us in this journey Home, Galexis works with us
                individual &ldquo;missionaries&rdquo; to heal our limitations,
                step free of the pain and limitation of our pasts, and become the
                greater beings we truly are. They then help us express our true
                natures through the three divine channels: one, loving, touching,
                and healing; two, creating with passion and pleasure; and three,
                learning, expanding, and growing our Selves. As we heal, change,
                and love ourselves and others more, we reclaim our powerful
                birthright as divine reality creators.
              </p>
            </div>

            {/* Right Column: galexisMission.png Image */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/galexisMission.png"
                  alt="Galexis Mission Sunrise Wildflowers"
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Middle Video / Image Card */}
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

          {/* Section 4: Concluding Paragraph */}
          <p className="text-[14.5px] sm:text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B2B2B] font-normal">
            The second mission is optional, although most of us Light Workers
            choose it (or have chosen it and that&apos;s why we&apos;re here). As
            we become strong as ourselves, we then naturally wish to share our
            radiance and express more of who we are to the world. We begin to
            dream of more positive cultural and global change. Second missions
            are often focused on helping to expand and accelerate the evolution
            of humanity as a consciousness from a level three culture (one of
            order/hierarchy and rule of law) to a level four culture (one of
            individual sovereignty and the rule of love). This can be done
            through educating individuals, publishing information, and teaching
            groups. Or it can be done quietly, meditating for social and
            environmental healing through sending love and high vibration energy
            to world trouble spots, national leaders, positive political action
            movements, and worthwhile causes. As we establish a great life based
            upon freedom, love, safety, abundance, and personal empowerment (not
            ego), we can choose what form will express our global mission best
            for us and develop it. Whether we teach thousands or simply touch the
            people we meet with compassion, Galexis is there supporting our
            work. As we expand ourselves, we change our personal reality and
            thus our outer world as well!
          </p>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
