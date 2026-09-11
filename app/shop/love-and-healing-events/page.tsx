"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Clock, DollarSign, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomButton from "@/components/CustomButton";
import { useCart } from "@/context/CartContext";

interface LoveHealingItem {
  itemNumber: number;
  title: string;
  length: string;
  price: string;
  image: string;
  description: string;
}

const loveHealingItems: LoveHealingItem[] = [
  {
    itemNumber: 294,
    title: "Giving and Receiving: The Flow of Life",
    length: "Approximately 2 hours.",
    price: "US$15.97",
    image: "/images/Living Your Magical Life Videos-1.png",
    description:
      "A profound Love and Healing event exploring the delicate balance between giving and receiving. Galexis guides you through deep meditative processes to release unconscious blocks against receiving love, abundance, and divine nourishment, restoring the natural, joyful flow of life.",
  },
  {
    itemNumber: 243,
    title: "Healing the Heart & Embracing Joy",
    length: "Approximately 2 hours.",
    price: "US$15.97",
    image: "/images/Living Your Magical Life Videos-3.jpg",
    description:
      "Galexis leads energetic activations focused on soothing emotional wounds, releasing past grief, and reconnecting with childlike wonder. Experience the upliftment of sacred heart frequencies that dissolve loneliness and fear.",
  },
  {
    itemNumber: 218,
    title: "The Sacred Heart: Anchoring Unconditional Love",
    length: "Approximately 2 hours.",
    price: "US$15.97",
    image: "/images/Living Your Magical Life Videos-2.png",
    description:
      "A guided healing journey to expand your Heart Center. Learn how to hold a steady resonance of unconditional love for yourself and others, transforming relationships and creating an inner sanctuary of peace.",
  },
  {
    itemNumber: 185,
    title: "Deep Cell Rejuvenation & Vital Energy",
    length: "Approximately 2 hours.",
    price: "US$15.97",
    image: "/images/Living Your Magical Life Videos-1.png",
    description:
      "Tap into high-vibrational energetic healing with Galexis. This session focuses on clearing toxic emotional residues from the cellular memory, restoring vitality, physical stamina, and spiritual alignment.",
  },
];

export default function LoveAndHealingEventsPage() {
  const { addItem } = useCart();
  const [cartSuccess, setCartSuccess] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<LoveHealingItem | null>(null);

  const handleBuyNow = (item: LoveHealingItem) => {
    addItem({
      id: `love-healing-${item.itemNumber}`,
      title: item.title,
      category: "Love and Healing Events",
      price: 15.97,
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

        {/* Header Title: Love and Healing Events (first letter capital, others small) */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Love and Healing Events
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1020px] mx-auto flex flex-col">
          {/* Pink Alert Box */}
          <div className="w-full bg-[#DF738D] text-white py-3.5 sm:py-4 px-5 sm:px-8 rounded-sm sm:rounded shadow-sm mb-8 sm:mb-10 text-left">
            <p className="text-[13.5px] sm:text-[14.5px] md:text-[15px] font-semibold leading-relaxed">
              From March 2010 to February 2013 Galexis did about 150 live Love and Healing events. Below you will find the most important recordings and processes.
            </p>
          </div>

          {/* Divider Line */}
          <div className="border-t border-gray-200 mb-8 sm:mb-10" />

          {/* Product Items List */}
          <div className="flex flex-col space-y-8 sm:space-y-10">
            {loveHealingItems.map((item) => (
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

                  <h3 className="text-xl sm:text-[22px] font-bold text-[#111111] mt-1 tracking-tight">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs sm:text-[13.5px] text-gray-600 mt-3">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-100 flex flex-col text-left">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[180px] rounded-xl overflow-hidden mb-5 bg-[#120224]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
            </div>

            <p className="text-xs font-semibold tracking-wider text-purple-600 uppercase mb-1">
              Item #{selectedItem.itemNumber}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 leading-snug">
              {selectedItem.title}
            </h3>

            <div className="flex items-center gap-6 py-3 border-y border-gray-100 mb-4 text-xs sm:text-sm text-gray-600">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-purple-600" />
                {selectedItem.length}
              </span>
              <span className="flex items-center gap-1.5 font-bold text-gray-900">
                <DollarSign className="w-4 h-4 text-purple-600" />
                {selectedItem.price}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-gray-600 mb-6">
              {selectedItem.description}
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
              >
                Close
              </button>
              <CustomButton
                onClick={() => {
                  handleBuyNow(selectedItem);
                  setSelectedItem(null);
                }}
                text="Buy Now"
                size="sm"
                showDefaultIcon={false}
                className="px-6 py-2.5 rounded-lg text-sm font-medium"
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
