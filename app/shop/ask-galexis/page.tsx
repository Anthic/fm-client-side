"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Clock, DollarSign, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomButton from "@/components/CustomButton";
import { useCart } from "@/context/CartContext";

interface AskGalexisItem {
  itemNumber: number;
  title: string;
  subtitle: string;
  length: string;
  price: string;
  image: string;
  description: string;
  details?: string[];
}

const askGalexisItems: AskGalexisItem[] = [
  {
    itemNumber: 420,
    title: "Ask Galexis",
    subtitle: "Q & A with Galexis",
    length: "2 hours 20 minutes",
    price: "$19.97",
    image: "/images/ask-galexis.jpg",
    description:
      "A dynamic and inspiring Q&A session with Galexis. Listeners ask heartfelt questions regarding personal spiritual development, shifting consciousness, understanding multi-dimensional dynamics, and practical steps for creating miracles in daily life.",
    details: [
      "Are you looking for a new direction in your life? A new purpose, a new vision? Do you want more joy and happiness, and a more prosperous and peaceful world? If so, you’re right on track for this year 2021, what Galexis calls an “envisioning year.”",
      "A couple of months ago, Galexis suggested doing a seminar on envisioning the future, but said not quite yet. Well, now it’s time. So it’s no wonder that the theme that emerged during this session is about how to generate a luminous, positive future. This Q&A session is actually like a seminar to activate your dreamer self. You’ll want these valuable tips and perspectives to help you not only deal with the world chaos going on, but also your capacity to ”bring the world along with you” into a better place for all.",
      "Utilize the amazing opportunity that this year presents – a new era in your personal life and a new dream emerging from the turbulence and conflicts of the world!",
      "The questions led Galexis to detail about how to receive guidance for the next stage of your journey, to dream your future, and to align your frequency with it – a state of joy and happiness. And how to distinguish your adult dreams from adolescent or child dreams, so that they can be realized. But they also addressed mundane issues, such as money and finances, politics, and the shift to clean energy sources.",
      "The highlight of this session/seminar is a meditation where Galexis takes you on a sweet journey to begin tapping into your own personal luminous future. You’ll want to use this meditative journey more than once, because it will get you on track to your positive Dream Future!",
    ],
  },
  {
    itemNumber: 418,
    title: "Ask Galexis",
    subtitle: "Q&A with Galexis (March 2021)",
    length: "2 hours 15 minutes",
    price: "$19.97",
    image: "/images/ask-galexis.jpg",
    description:
      "Recorded in March 2021 during the global shift. Galexis offers deep insights into navigating chaos with elegance, maintaining your personal vibration, understanding world events from higher dimensions, and aligning with your Soul Purpose.",
  },
  {
    itemNumber: 416,
    title: "Ask Galexis",
    subtitle: "Q&A with Galexis (January 2021)",
    length: "2 hours 20 minutes",
    price: "$19.97",
    image: "/images/ask-galexis.jpg",
    description:
      "Galexis answers in-depth questions on reality creation, building intuitive connection with your Unseen Guides and Spiritual Team, emotional release, and opening portals of love and joy in challenging times.",
  },
  {
    itemNumber: 414,
    title: "Ask Galexis",
    subtitle: "Q&A with Galexis (November 2020)",
    length: "2 hours 10 minutes",
    price: "$19.97",
    image: "/images/ask-galexis.jpg",
    description:
      "A rich, wide-ranging discussion touching on medical intuition, clearing subconscious blocks, manifesting financial flow, and understanding the Great Consciousness Shift into 4D awareness.",
  },
];

export default function AskGalexisPage() {
  const { addItem } = useCart();
  const [cartSuccess, setCartSuccess] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<AskGalexisItem | null>(null);

  const handleBuyNow = (item: AskGalexisItem) => {
    addItem({
      id: `ask-galexis-${item.itemNumber}`,
      title: item.title,
      category: "Ask Galexis",
      price: 19.97,
      priceString: item.price,
      image: item.image,
    });
    setCartSuccess(`${item.title} (Item #${item.itemNumber})`);
    setTimeout(() => {
      setCartSuccess(null);
    }, 3500);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0d0418] overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Toast Notification */}
      {cartSuccess && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#140224] text-white border border-[#9900FF] px-5 py-3.5 rounded-xl shadow-[0_8px_30px_rgba(153,0,255,0.35)] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#5B00FF] to-[#A855F7] flex items-center justify-center text-white shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <div>
            <p className="text-sm font-semibold">Added to Cart!</p>
            <p className="text-xs text-purple-200/80">{cartSuccess}</p>
          </div>
        </div>
      )}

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

        {/* Header Title: Ask Galexis (first letter capital, others small) */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Ask Galexis
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1020px] mx-auto flex flex-col">
          {/* Top Divider */}
          <div className="border-t border-gray-200 mb-8 sm:mb-10" />

          {/* Product Items List */}
          <div className="flex flex-col space-y-8 sm:space-y-10">
            {askGalexisItems.map((item) => (
              <div
                key={item.itemNumber}
                className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-gray-200/90 last:border-b-0"
              >
                {/* Thumbnail Image Container */}
                <div className="relative w-full sm:w-[260px] md:w-[280px] aspect-[16/10] shrink-0 rounded-lg overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.08)] bg-[#120224]">
                  <Image
                    src={item.image}
                    alt={`${item.title} - Item #${item.itemNumber}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover object-center transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Information Column */}
                <div className="flex-1 flex flex-col items-start text-left">
                  <span className="text-[13px] sm:text-[13.5px] font-normal text-gray-500 tracking-wide">
                    Item Number: {item.itemNumber}
                  </span>

                  <h3 className="text-xl sm:text-[22px] font-bold text-[#111111] mt-0.5 tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-[14px] sm:text-[15px] text-gray-800 font-medium mt-1">
                    {item.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs sm:text-[13.5px] text-gray-600 mt-2.5">
                    <span>
                      <strong className="font-semibold text-gray-700">Length:</strong>{" "}
                      {item.length}
                    </span>
                    <span>
                      <strong className="font-semibold text-gray-700">Price:</strong>{" "}
                      {item.price}
                    </span>
                  </div>

                  {/* Actions: Details & Buy Now buttons using CustomButton */}
                  <div className="mt-5 flex items-center gap-3.5">
                    <CustomButton
                      onClick={() => handleBuyNow(item)}
                      text="Buy Now"
                      size="sm"
                      showDefaultIcon={false}
                      className="px-6 sm:px-7 rounded-lg text-sm sm:text-[14.5px] font-medium"
                    />

                    <CustomButton
                      onClick={() => setSelectedItem(item)}
                      text="Details"
                      variant="outline"
                      size="sm"
                      showDefaultIcon={false}
                      className="px-6 sm:px-7 rounded-lg text-sm sm:text-[14.5px] font-medium"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Details Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-100 flex flex-col text-left">
            <button
              onClick={() => setSelectedItem(null)}
              className="sticky top-0 self-end -mr-2 -mt-2 sm:-mr-3 sm:-mt-3 z-20 text-gray-400 hover:text-gray-700 p-2 rounded-full bg-white/90 hover:bg-gray-100 transition-colors shadow-sm"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[200px] sm:h-[240px] rounded-xl overflow-hidden mb-6 bg-[#120224] shrink-0 shadow-sm">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="text-xs font-semibold tracking-wider text-purple-600 uppercase">
                Item Number: {selectedItem.itemNumber}
              </span>
              <span className="text-sm font-bold text-gray-900 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                {selectedItem.price}
              </span>
            </div>

            <h3 className="text-2xl sm:text-[26px] font-bold text-gray-900 mt-1 leading-snug">
              {selectedItem.title}
            </h3>

            <p className="text-[15px] font-semibold text-purple-900/80 mt-1 mb-4">
              {selectedItem.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-6 py-3 border-y border-gray-100 mb-5 text-xs sm:text-sm text-gray-600">
              <span className="flex items-center gap-1.5 font-medium">
                <Clock className="w-4 h-4 text-purple-600" />
                <strong className="text-gray-700 font-semibold">Length:</strong> {selectedItem.length}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <DollarSign className="w-4 h-4 text-purple-600" />
                <strong className="text-gray-700 font-semibold">Price:</strong> {selectedItem.price}
              </span>
            </div>

            {/* Rich multi-paragraph description from requirements */}
            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-gray-700 mb-6 border-b border-gray-100 pb-6">
              {selectedItem.details && selectedItem.details.length > 0 ? (
                selectedItem.details.map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="leading-relaxed">{selectedItem.description}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 mt-auto">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Close
              </button>
              <CustomButton
                onClick={() => {
                  handleBuyNow(selectedItem);
                  setSelectedItem(null);
                }}
                text="Add to cart"
                size="sm"
                showDefaultIcon={false}
                className="px-7 py-2.5 rounded-lg text-sm font-medium shadow-md"
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
