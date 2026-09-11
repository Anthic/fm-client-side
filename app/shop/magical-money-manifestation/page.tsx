"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, DollarSign, X, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomButton from "@/components/CustomButton";
import { useCart } from "@/context/CartContext";

interface ManifestationProduct {
  id: string;
  itemNumber: string;
  title: string;
  subtitle: string;
  length: string;
  price: string;
  image: string;
  description: string;
}

const manifestationProducts: ManifestationProduct[] = [
  {
    id: "part-five",
    itemNumber: "414",
    title: "Magical Money Manifestation Part Five",
    subtitle: "Money and You; Going Deeper",
    length: "3 hours 15 minutes",
    price: "US$59.97",
    image: "/images/Living Your Magical Life Videos-3.jpg",
    description:
      "Go deeper into your relationship with money and consciousness. In this 3-hour 15-minute seminar, Galexis reveals how to identify and dissolve hidden energetic blocks, align your spiritual path with financial reality, and cultivate an unshakeable resonance of wealth and divine flow.",
  },
  {
    id: "part-four",
    itemNumber: "412",
    title: "Magical Money Manifestation Part Four",
    subtitle: "Building and Sustaining a Life of Abundance Consciousness",
    length: "4 hours and 10 minutes",
    price: "US$59.97",
    image: "/images/Living Your Magical Life Videos-3.jpg",
    description:
      "Learn how to build sustainable abundance consciousness that endures over time. Galexis guides you through establishing strong financial channels, maintaining energetic momentum, and living as a conscious reality creator who welcomes continuous prosperity.",
  },
  {
    id: "part-three",
    itemNumber: "411",
    title: "Magical Money Manifestation Part Three",
    subtitle: "Bringing Money and Resources into Manifestation",
    length: "3 hours and 40 minutes",
    price: "US$59.97",
    image: "/images/Living Your Magical Life Videos-3.jpg",
    description:
      "Discover practical metaphysical tools to magnetize resources, financial opportunities, and tangible currency into your physical experience. Galexis shares profound exercises to shift collective scarcity beliefs into personal financial freedom.",
  },
  {
    id: "part-two",
    itemNumber: "410",
    title: "Magical Money Manifestation Part Two",
    subtitle: "Aligning Your Spiritual Path with Your Financial Reality",
    length: "3 hours and 50 minutes",
    price: "US$59.97",
    image: "/images/Living Your Magical Life Videos-3.jpg",
    description:
      "Bridge the perceived gap between spirituality and material wealth. Galexis unpacks how to relate to the Spirit of Money as an alive, supportive, and conscious collaborator in fulfilling your soul mission on Earth.",
  },
  {
    id: "part-one",
    itemNumber: "409",
    title: "Magical Money Manifestation Part One",
    subtitle: "Connecting with Money & Clearing Collective Scarcity",
    length: "4 hours and 0 minutes",
    price: "US$59.97",
    image: "/images/Living Your Magical Life Videos-3.jpg",
    description:
      "The foundational masterclass of the Magical Money Manifestation series. Discover how money operates in the multi-dimensional universe, how to disconnect from collective economic panic, and how to open the door to magical financial flow.",
  },
];

export default function MagicalMoneyManifestationPage() {
  const { addItem } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<ManifestationProduct | null>(null);
  const [cartSuccess, setCartSuccess] = useState<string | null>(null);

  const handleBuyNow = (product: ManifestationProduct) => {
    addItem({
      id: `magical-money-${product.itemNumber}`,
      title: product.title,
      category: "Magical Money Manifestation",
      price: 19.97,
      priceString: product.price,
      image: product.image,
    });
    setCartSuccess(product.title);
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

        {/* Header Title in Cooper Black font matching client requirement and screenshot */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Magical Money Manifestation
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[960px] mx-auto flex flex-col">
          {/* Box 1: Overview Seminar Box (Rose/Pink background with white text matching screenshot) */}
          <div className="bg-[#DF738D] text-white rounded-xl p-6 sm:p-7 md:p-8 shadow-sm">
            <p className="text-[13.5px] sm:text-[14.5px] md:text-[15px] leading-[1.65] font-normal">
              The <strong className="font-bold">&ldquo;Magical Money Manifestation&rdquo;</strong> includes five video seminars that cover every aspect of creating and materializing money into your reality. You&apos;ll discover how to connect with money, work with the Spirit of Money and the Collective, create financial channels through which to receive your abundance, build momentum and overcome money challenges, step into and hold the resonance of a very wealthy person (that attracts more money to you), and align your spiritual path with your financial path. Since many don&apos;t want to take a whole weekend workshop due to time and money constraints, <strong className="font-bold">Galexis</strong> has condensed a weekend&apos;s worth of information into each 4-hour seminar. To be able to give you this rich information how-to, <strong className="font-bold">Galexis</strong> sends information through the channel Ginger to write down all the subtopics of a seminar over a period of weeks prior to the event. Together, they create an outline with all the details and info you need to know. <strong className="font-bold">Galexis</strong> refers to this during the seminar. Once you purchase one or more seminars, you can listen to them over and over and integrate the material into your life. You can become your Greater Self, a Conscious Reality Creator, allowing abundance and prosperity into your consciousness. <strong className="font-bold">From there, money then can materialize magically in your life!</strong>
            </p>
          </div>

          {/* Box 2: Testimonial Box (Rose/Pink background with dark charcoal text matching screenshot) */}
          <div className="bg-[#DF738D] text-[#1a1a1a] rounded-xl p-6 sm:p-7 md:p-8 mt-5 shadow-sm">
            <h2 className="text-base sm:text-lg font-bold mb-2">
              Magical Money Manifestation Series.
            </h2>
            <div className="text-[13.5px] sm:text-[14.5px] md:text-[15px] font-semibold leading-[1.6] space-y-1">
              <p>
                &ldquo;This MMM class is proving to be the MOST transformational work I have done in 44 years of consciousness work.... and, especially in regards to MONEY.
              </p>
              <p>Thank you, Galexis, Ginger, Daniel and everyone attending the MMM classes.</p>
              <p>I know we are shifting a huge issue for billions of people.</p>
              <p>
                Money is my friend and I am glad we are now best friends.&rdquo;{" "}
                <span className="italic font-bold">J.W.</span>
              </p>
            </div>
          </div>

          {/* Divider */}
          <hr className="border-t border-gray-200/90 my-8 sm:my-10" />

          {/* Video Products List matching Screenshot */}
          <div className="flex flex-col divide-y divide-gray-200/90">
            {manifestationProducts.map((item) => (
              <div
                key={item.id}
                className="py-8 sm:py-9 first:pt-0 last:pb-0 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8"
              >
                {/* Left Thumbnail Image (Using /images/Living Your Magical Life Videos-3.jpg as requested) */}
                <div className="relative w-full md:w-[280px] h-[170px] sm:h-[180px] flex-shrink-0 rounded-lg overflow-hidden bg-white group flex items-center justify-center border border-gray-100 shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Right Product Information */}
                <div className="flex-1 w-full flex flex-col justify-start">
                  <p className="text-xs sm:text-[13px] text-gray-500 font-medium">
                    Item Number: {item.itemNumber}
                  </p>
                  <h3 className="text-lg sm:text-[20px] font-bold text-[#111827] mt-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] font-medium text-gray-800 mt-1">
                    {item.subtitle}
                  </p>

                  {/* Metadata: Length & Price */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs sm:text-sm text-gray-600 mt-2.5">
                    <span>
                      <strong className="font-semibold text-gray-700">Length:</strong>{" "}
                      {item.length}
                    </span>
                    <span>
                      <strong className="font-semibold text-gray-700">Price:</strong>{" "}
                      {item.price}
                    </span>
                  </div>

                  {/* Actions Row: Buy Now & Details */}
                  <div className="mt-5 flex items-center gap-3.5">
                    {/* Buy Now Button */}
                    <CustomButton
                      onClick={() => handleBuyNow(item)}
                      text="Buy Now"
                      size="sm"
                      showDefaultIcon={false}
                      className="px-6 sm:px-7 rounded-lg text-sm sm:text-[14.5px] font-medium"
                    />

                    {/* Details Button */}
                    <CustomButton
                      onClick={() => setSelectedProduct(item)}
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

      {/* Interactive Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-100 flex flex-col">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Thumbnail Preview */}
            <div className="relative w-full h-[180px] rounded-xl overflow-hidden mb-5 bg-purple-50">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Product Meta */}
            <p className="text-xs font-semibold tracking-wider text-purple-600 uppercase mb-1">
              Item #{selectedProduct.itemNumber}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 leading-snug">
              {selectedProduct.title}
            </h3>
            <p className="text-sm font-semibold text-gray-700 mb-4">
              {selectedProduct.subtitle}
            </p>

            <div className="flex items-center gap-6 py-3 border-y border-gray-100 mb-4 text-xs sm:text-sm text-gray-600">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-purple-600" />
                {selectedProduct.length}
              </span>
              <span className="flex items-center gap-1.5 font-bold text-gray-900">
                <DollarSign className="w-4 h-4 text-purple-600" />
                {selectedProduct.price}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-gray-600 mb-6">
              {selectedProduct.description}
            </p>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Close
              </button>
              <CustomButton
                text="Buy Now"
                size="sm"
                showDefaultIcon={false}
                onClick={() => {
                  handleBuyNow(selectedProduct);
                  setSelectedProduct(null);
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
