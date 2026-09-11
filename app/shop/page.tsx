import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Shop | Galexis Spirit",
  description:
    "Explore Galexis spiritual teachings, video seminars, workshop recordings, live Q&A, and private trance channeling sessions.",
};

interface ShopCategory {
  title: string;
  href: string;
  image: string;
  badge: string;
  description: string;
}

const shopCategories: ShopCategory[] = [
  {
    title: "Living your Magical Life",
    href: "/shop/living-your-magical-life-videos",
    image: "/images/Living Your Magical Life Videos-1.png",
    badge: "Video Seminars",
    description:
      "Video seminars and practical techniques guiding you through personal transformation, awakening conscious creation, and designing a magical, fulfilling reality.",
  },
  {
    title: "Magical Money Manifestation",
    href: "/shop/magical-money-manifestation",
    image: "/images/Living Your Magical Life Videos-2.png",
    badge: "Abundance Course",
    description:
      "Five intensive video seminars covering every dimension of attracting, receiving, and materializing monetary abundance and financial momentum with Spirit.",
  },
  {
    title: "Ask Galexis",
    href: "/shop/ask-galexis",
    image: "/images/ask-galexis.jpg",
    badge: "Q & A Sessions",
    description:
      "Recorded live Q&A sessions with Galexis providing candid, deep guidance on health, relationships, global awakening, and multi-dimensional awareness.",
  },
  {
    title: "Workshops",
    href: "/workshops",
    image: "/images/wrokshop.png",
    badge: "Intensive Trainings",
    description:
      "Over 40 intensive half-day, full-day, and weekend masterclasses and trainings designed for accelerated spiritual evolution and psychological mastery.",
  },
  {
    title: "Love and Healing Events",
    href: "/shop/love-and-healing-events",
    image: "/images/Living Your Magical Life Videos-1.png",
    badge: "Healing Activations",
    description:
      "Highlights from 150 live Love and Healing events, sharing powerful energetic activations, sacred heart opening, and spiritual alignment processes.",
  },
  {
    title: "Private Sessions",
    href: "/shop/private-sessions",
    image: "/images/channeling.png",
    badge: "1-on-1 Consultations",
    description:
      "Personalized, one-on-one trance channeling consultations with Galexis and individual spiritual healing appointments with Daniel Metraux.",
  },
];

export default function ShopHubPage() {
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

        {/* Header Title: Shop (first letter capital, others small) */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Shop
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-[#FAFAFC] text-[#2B2B2B] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center">
          {/* Section Introduction */}
          <div className="text-center max-w-2xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              Store Categories
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Spiritual Wisdom & Sacred Teachings
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Explore Galexis&apos; applied science of reality creation, recorded seminars,
              comprehensive workshops, and personal consultation readings.
            </p>
          </div>

          {/* Categories Grid (2 Columns on tablet, 3 Columns on desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {shopCategories.map((category) => (
              <div
                key={category.title}
                className="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Image Container */}
                <Link
                  href={category.href}
                  className="relative w-full h-[220px] bg-[#120224] overflow-hidden block"
                >
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute top-3 right-3 bg-[#160228]/85 text-purple-200 backdrop-blur-md border border-purple-400/30 text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full uppercase">
                    {category.badge}
                  </span>
                </Link>

                {/* Content Container */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-200 leading-snug">
                      <Link href={category.href}>{category.title}</Link>
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mt-2.5">
                      {category.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-gray-100">
                    <Link
                      href={category.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-purple-700 hover:text-purple-900 group/btn transition-colors"
                    >
                      <span>Explore Category</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
