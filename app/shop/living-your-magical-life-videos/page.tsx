"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, DollarSign, X, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomButton from "@/components/CustomButton";
import { useCart } from "@/context/CartContext";

interface VideoProduct {
  id: string;
  itemNumber: string;
  title: string;
  subtitle: string;
  length: string;
  price: string;
  image: string;
  description?: string;
}

const videoProducts: VideoProduct[] = [
  {
    id: "healing-the-destructive-ego",
    itemNumber: "118",
    title: "Healing the Destructive Ego",
    subtitle: "Becoming Your Authentic Self",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/Living Your Magical Life Videos-3.jpg",
    description:
      "A transformative 4-hour seminar with Galexis exploring how to recognize and heal destructive ego patterns, shift self-sabotaging storylines, and align with your genuine Divine Core and Authentic Self.",
  },
  {
    id: "expanding-beyond-your-box",
    itemNumber: "118",
    title: "Healing the Destructive Ego",
    subtitle: "Becoming Your Authentic Self",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/Living Your Magical Life Videos-2.png",
    description:
      "Galexis details how to break free from the matrix of collective conditioning and step outside mental boundaries to experience true creative power and freedom.",
  },
  {
    id: "mind-talk-mindfulness-new-story",
    itemNumber: "119",
    title: "Mind Talk, Mindfulness, and Your New Story",
    subtitle: "Harnessing Your Psyche to Support Your Magical Life",
    length: "Approx. 4 Hours",
    price: "$42.55",
    image: "/images/Living Your Magical Life Videos-1.png",
    description:
      "Learn practical magic tools to retrain internal self-talk, cultivate grounded daily mindfulness, and write an empowered new life storyline supported by the wisdom of Galexis.",
  },
];

export default function LivingYourMagicalLifeVideosPage() {
  const { addItem } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<VideoProduct | null>(null);
  const [cartSuccess, setCartSuccess] = useState<string | null>(null);

  const handleBuyNow = (product: VideoProduct) => {
    addItem({
      id: `living-magical-${product.itemNumber}`,
      title: product.title,
      category: "Living Your Magical Life",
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

        {/* Header Title in Cooper Black font matching client requirement */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Living Your Magical Life Videos
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1000px] mx-auto flex flex-col">
          {/* Description Card */}
          <div className="bg-[#FAF5FF] border border-[#F3E8FF] rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 mb-12 sm:mb-16 shadow-[0_4px_24px_rgba(147,51,234,0.03)] text-center">
            <p className="text-[14px] sm:text-[15px] md:text-[15.5px] leading-[1.75] text-[#4A3E56] font-normal mb-5 text-center">
              The <strong className="font-semibold text-[#1F0733]">&ldquo;Living Your Magical Life&rdquo;</strong> videos cover every vital facet of personal life manifestation. They teach you how to think in practical magic so that you can engage with an alive and friendly reality every-day, and build a life of freedom, empowerment, love, and safety/trust in your Divine Plan. In each seminar, <strong className="font-semibold text-[#1F0733]">Galexis</strong> details the topic in-depth and gives you new tools and techniques, involving grander overviews and perspectives and ways to activate your power on the spot while anchoring you to a brighter future and storyline in the closing meditation.
            </p>

            <p className="text-[14px] sm:text-[15px] md:text-[15.5px] leading-[1.75] text-[#4A3E56] font-normal mb-6 text-center">
              Since many don&apos;t want to take a whole weekend workshop due to time and money constraints, <strong className="font-semibold text-[#1F0733]">Galexis</strong> has condensed a weekend&apos;s worth of information into each 4-hour seminar. To be able to give you this rich information how-to, <strong className="font-semibold text-[#1F0733]">Galexis</strong> sends information through the channel Ginger to write down all the subtopics of a seminar over a period of weeks prior to the event. Together, they create an outline with all the details and info you need to know. <strong className="font-semibold text-[#1F0733]">Galexis</strong> refers to this during the seminar. Once you purchase the seminar, you can listen to it over and over and integrate the material into your life.
            </p>

            {/* Callout Link */}
            <div className="my-5">
              <a
                href="#video-list"
                className="text-[#6B21A8] hover:text-[#581C87] underline font-medium text-[14.5px] sm:text-[16px] transition-colors"
              >
                You can become your Greater Self, a Conscious Reality Creator!
              </a>
            </div>

            {/* Testimonial Quote */}
            <p className="italic text-[#4A3E56] text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-[760px] mx-auto mt-5 mb-2.5">
              &ldquo;And again, many thanks to you, Ginger and Galexis for all the wonderful material that you continue to present. It is much needed, and so authentic! I have always resonated with the energies and wisdom that come through Ginger from Galexis.&rdquo;
            </p>
            <p className="font-bold text-[#1F0733] text-sm tracking-wide">
              J.J.
            </p>
          </div>

          {/* Videos List Section */}
          <div id="video-list" className="flex flex-col divide-y divide-gray-200/80">
            {videoProducts.map((item) => (
              <div
                key={item.id}
                className="py-8 sm:py-10 first:pt-0 last:pb-0 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8 lg:gap-10 transition-colors"
              >
                {/* Left Thumbnail Image */}
                <div className="relative w-full md:w-[320px] h-[180px] sm:h-[190px] flex-shrink-0 rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.08)] bg-purple-50 group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-contain sm:object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Right Details Column */}
                <div className="flex-1 flex flex-col w-full text-left">
                  <span className="text-xs sm:text-[13px] text-gray-500 font-medium tracking-wide mb-1">
                    Item Number: {item.itemNumber}
                  </span>

                  <h2 className="text-xl sm:text-[22px] md:text-2xl font-bold text-[#1F0733] tracking-tight mb-1">
                    {item.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-gray-600 mb-4">
                    {item.subtitle}
                  </p>

                  {/* Metadata Icons: Length & Price */}
                  <div className="flex flex-col space-y-2 mb-6">
                    <div className="flex items-center gap-2.5 text-sm sm:text-[14px] text-gray-700">
                      <div className="w-5 h-5 rounded-full bg-[#180426] flex items-center justify-center text-white shrink-0">
                        <Clock className="w-3 h-3" />
                      </div>
                      <span>
                        <span className="font-semibold text-gray-900">Length:</span>{" "}
                        {item.length}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 text-sm sm:text-[14px] text-gray-700">
                      <div className="w-5 h-5 rounded-full bg-[#180426] flex items-center justify-center text-white shrink-0">
                        <DollarSign className="w-3 h-3" />
                      </div>
                      <span>
                        <span className="font-semibold text-gray-900">Price:</span>{" "}
                        <span className="font-bold text-[#1F0733]">{item.price}</span>
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3.5 mt-auto">
                    <CustomButton
                      onClick={() => handleBuyNow(item)}
                      text="Buy Now"
                      size="sm"
                      showDefaultIcon={false}
                      className="px-6 sm:px-7 rounded-lg text-sm sm:text-[14.5px] font-medium"
                    />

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

      {/* Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-100 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs text-purple-600 font-semibold uppercase tracking-wider">
              Item Number: {selectedProduct.itemNumber}
            </span>

            <h3 className="text-2xl font-bold text-[#1F0733] mt-1 mb-1">
              {selectedProduct.title}
            </h3>

            <p className="text-sm text-gray-500 mb-4">
              {selectedProduct.subtitle}
            </p>

            <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 bg-purple-50">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.title}
                fill
                className="object-cover"
              />
            </div>

            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              {selectedProduct.description}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="text-lg font-bold text-[#1F0733]">
                {selectedProduct.price}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Close
                </button>
                <CustomButton
                  onClick={() => {
                    handleBuyNow(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  text="Buy Now"
                  size="sm"
                  showDefaultIcon={false}
                  className="px-5 py-2 rounded-lg text-sm font-medium"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
