"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, X, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomButton from "@/components/CustomButton";
import { useCart } from "@/context/CartContext";

interface Workshop {
  id: string;
  itemNumber: string;
  title: string;
  length: string;
  price: string;
  image: string;
  description: string;
}

const workshops: Workshop[] = [
  {
    id: "workshop-118-1",
    itemNumber: "118",
    title: "Creating Your Greatest Future",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/wrokshop.png",
    description:
      "A profound 4-hour channeled seminar with Galexis exploring the mechanics of reality creation, dissolving destiny blocks, and aligning your conscious intention with your highest timeline.",
  },
  {
    id: "workshop-118-2",
    itemNumber: "118",
    title: "Creating Your Greatest Future",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/wrokshop.png",
    description:
      "Learn how to step out of collective limitations and consciously construct the future your soul desires with practical multidimensional tools and deep guided meditations.",
  },
  {
    id: "workshop-118-3",
    itemNumber: "118",
    title: "Creating Your Greatest Future",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/wrokshop.png",
    description:
      "Galexis provides keys to anchoring higher vibrational states, releasing self-doubt, and establishing lasting momentum on your personal spiritual path.",
  },
  {
    id: "workshop-118-4",
    itemNumber: "118",
    title: "Creating Your Greatest Future",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/wrokshop.png",
    description:
      "Uncover the spiritual science of manifestation. Discover how emotion, thought forms, and divine resonance merge to draw desired realities directly to you.",
  },
  {
    id: "workshop-118-5",
    itemNumber: "118",
    title: "Creating Your Greatest Future",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/wrokshop.png",
    description:
      "Master the art of conscious reality creation. Overcome subconscious resistance and ground your divine blueprint into daily living.",
  },
  {
    id: "workshop-118-6",
    itemNumber: "118",
    title: "Creating Your Greatest Future",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/wrokshop.png",
    description:
      "A complete deep-dive into spiritual empowerment, connecting with your higher guidance, and manifesting abundance in every area of life.",
  },
];

export default function WorkshopsPage() {
  const { addItem } = useCart();
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [cartSuccess, setCartSuccess] = useState<string | null>(null);

  const handleBuyNow = (workshop: Workshop) => {
    addItem({
      id: `workshop-${workshop.itemNumber}`,
      title: workshop.title,
      category: "Workshops",
      price: 45.0,
      priceString: workshop.price,
      image: workshop.image,
    });
    setCartSuccess(workshop.title);
    setTimeout(() => {
      setCartSuccess(null);
    }, 3500);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0d0418] overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Toast Notification */}
      {cartSuccess && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#140224] text-white border border-[#9900FF] px-5 py-3.5 rounded-xl shadow-[0_8px_30px_rgba(153,0,255,0.3)] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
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
          {/* Cosmic gradient tint matching reference */}
          <div className="absolute inset-0 bg-[#0d0418]/55 bg-gradient-to-b from-black/35 via-transparent to-[#0a0214]/80" />
        </div>

        {/* Global Navbar */}
        <Navbar />

        {/* Header Title: Workshops in Cooper Black font (first letter capital, others small) */}
        <div className="w-full py-14 sm:py-18 md:py-24 px-4 flex items-center justify-center text-center">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-bold tracking-[0.03em] text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.65)] font-cooper select-none">
            Workshops
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-[#FAFAFC] text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1120px] mx-auto flex flex-col">
          {/* Top Intro Notice Box (Soft pastel lavender/lilac matching screenshot) */}
          <div className="w-full bg-[#F3E8FF] border border-[#E9D5FF]/60 rounded-md sm:rounded-lg py-3 sm:py-3.5 px-4 sm:px-6 text-center shadow-sm">
            <p className="text-[13px] sm:text-[14px] md:text-[14.5px] font-medium text-[#2E1A47] leading-relaxed">
              Galexis did about 40 half-day, full day and week-end workshops. The list below is a summary of all the available titles.
            </p>
          </div>

          {/* Workshop Cards Grid (3 Columns on desktop matching screenshot) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mt-8 sm:mt-10">
            {workshops.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(147,51,234,0.08)] transition-all duration-300 overflow-hidden flex flex-col group"
              >
                {/* Card Thumbnail Image */}
                <div className="relative w-full h-[190px] sm:h-[210px] bg-[#520414] overflow-hidden flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 360px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Item Number */}
                    <p className="text-xs text-gray-500 font-normal">
                      Item Number: {item.itemNumber}
                    </p>

                    {/* Title */}
                    <h3 className="text-[16px] sm:text-[17px] font-bold text-gray-900 mt-1 leading-snug">
                      {item.title}
                    </h3>

                    {/* Metadata: Length & Price */}
                    <div className="space-y-1.5 mt-3 text-xs sm:text-[13px] text-gray-600">
                      {/* Length Row with Clock Icon */}
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                          <Clock className="w-2.5 h-2.5 stroke-[2.5]" />
                        </div>
                        <span>
                          Length:{" "}
                          <strong className="font-semibold text-gray-800">
                            {item.length}
                          </strong>
                        </span>
                      </div>

                      {/* Price Row with Dollar Icon */}
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-black text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">
                          $
                        </div>
                        <span>
                          Price:{" "}
                          <strong className="font-bold text-gray-900">
                            {item.price}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Row: Buy Now & Details */}
                  <div className="mt-5 flex items-center gap-3 pt-2">
                    {/* Buy Now Custom Button */}
                    <CustomButton
                      text="Buy Now"
                      size="sm"
                      showDefaultIcon={false}
                      onClick={() => handleBuyNow(item)}
                      className="flex-1 !h-[38px] !rounded-lg text-xs sm:text-sm font-semibold !px-3 shadow-md"
                    />

                    {/* Details Button */}
                    <CustomButton
                      text="Details"
                      variant="outline"
                      size="sm"
                      showDefaultIcon={false}
                      onClick={() => setSelectedWorkshop(item)}
                      className="flex-1 !h-[38px] !rounded-lg text-xs sm:text-sm font-semibold !px-3 shadow-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Interactive Details Modal */}
      {selectedWorkshop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-100 flex flex-col">
            {/* Close Button */}
            <button
              onClick={() => setSelectedWorkshop(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Thumbnail Preview */}
            <div className="relative w-full h-[190px] rounded-xl overflow-hidden mb-5 bg-[#520414]">
              <Image
                src={selectedWorkshop.image}
                alt={selectedWorkshop.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Workshop Meta */}
            <p className="text-xs font-semibold tracking-wider text-purple-600 uppercase mb-1">
              Item #{selectedWorkshop.itemNumber}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 leading-snug">
              {selectedWorkshop.title}
            </h3>

            <div className="flex items-center gap-6 py-3 border-y border-gray-100 mb-4 text-xs sm:text-sm text-gray-600">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-purple-600" />
                {selectedWorkshop.length}
              </span>
              <span className="flex items-center gap-1.5 font-bold text-gray-900">
                <span className="w-4 h-4 rounded-full bg-purple-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                  $
                </span>
                {selectedWorkshop.price}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-gray-600 mb-6">
              {selectedWorkshop.description}
            </p>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedWorkshop(null)}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Close
              </button>
              <CustomButton
                text="Buy Now"
                size="sm"
                showDefaultIcon={false}
                onClick={() => {
                  handleBuyNow(selectedWorkshop);
                  setSelectedWorkshop(null);
                }}
                className="px-6 py-2.5 rounded-lg text-sm font-medium"
              />
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
