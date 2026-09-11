"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, X, BookOpen, Sparkles, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ModalContent {
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  isWide?: boolean;
}

export default function ResourcesPage() {
  const [activeModal, setActiveModal] = useState<ModalContent | null>(null);

  const greenCandleModal: ModalContent = {
    title: "Green Candle Ritual",
    subtitle: "A Metaphysical Programming Technique for Material Abundance",
    isWide: true,
    content: (
      <div className="space-y-4 text-xs sm:text-sm text-[#2D2D2D] leading-[1.7] max-h-[60vh] overflow-y-auto pr-2">
        <p>
          This ritual was given to me in a private session by Lazaris of Concept Synergy (see contact information below). Money, he says, is no better or worse as a vibration than anything else on the planet; grass, cats, cars, hats, or people. The Green Candle Ritual can help get you in touch with the vibration of money, for then it is easier to attract and draw it and also other resources into your life. This ritual has had tremendous success in my life and in the lives of those I&apos;ve given it to! I hope it will do the same for you!
        </p>
        <p>
          Note: This technique doesn&apos;t work well for manipulative purposes, in which another individual is cheated, robbed, or hurt in any way. If you visualize that, this meditation may turn on you, giving you a taste of your own medicine! Making money is a joyful activity in which the one giving it is as pleased as the one receiving it, and BOTH stand to gain from the transaction. Do not forget this! Investing is a powerful way to multiply wealth, offering opportunities for growth and prosperity. Choosing the{" "}
          <a
            href="https://www.theinvestorscentre.co.uk/trading/best-cfd-trading-platform-uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6B21A8] hover:text-[#581C87] font-bold underline underline-offset-2"
          >
            best cfd platform
          </a>{" "}
          can enhance investment strategies, providing avenues for financial success and fulfillment. In addition, if you&apos;re looking for{" "}
          <a
            href="https://thechildrensisa.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6B21A8] hover:text-[#581C87] font-bold underline underline-offset-2"
          >
            top ISA options for kids
          </a>
          , visit this website at thechildrensisa.com and learn more about it. It provides valuable resources and information to help you make informed decisions for your child&apos;s financial future. By exploring various options, you can ensure that your child has the best opportunities for saving and investing.
        </p>
        <p>
          1. Obtain 4 tapered candles, 2 white ones, and 2 green ones. Put them in individual candleholders that are movable. Have available a large metal or ceramic bowl, matches, a pen or pencil, and piece of paper.
        </p>
        <p>
          2. Place the two white candles approximately 2 feet apart on a table. Sit facing them and looking down the middle between them. Then put the two green candles in front of the white ones, closer to you, but inside the visual field of the white ones.
        </p>

        <div className="py-3 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[420px] aspect-[500/400] overflow-hidden rounded shadow-sm border border-gray-100">
            <Image
              src="/images/jadu.jpg"
              alt="Basic Ritual Set-up"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-contain"
            />
          </div>
        </div>

        <p>
          3. Sit comfortably, relax, and put yourself in a calm mood. Think briefly about the channel(s) through which you expect to receive your money. If your mind has objections of any sort, take note of them. Hopefully, you&apos;ve processed some of the expected objections already and have a sense of being ready to receive some abundance.
        </p>
        <p>
          4. Light the candles in counter-clockwise order, starting with the back right white candle. Move then to the back left white candle, front left green candle, and finally the front right green candle.
        </p>
        <p>
          5. As you relax and watch the flames, imagine money coming in smoothly, easily, with no unhappiness or loss to anyone. Picture the actual product or service you are offering in exchange for money. Then imagine someone enthusiastically buying it and handing you the money for it, which you just as enthusiastically accept. Feel good about who you&apos;re working with. Receive your money. As intensely as possible, FEEL bill(s) being counted in your palm, or a check made out to you in the correct amount placed in your hand. See the paper clearly in your mind&apos;s eye. The stronger you can graphically imagine this, the more powerfully your subconscious will get the message to manifest this process in your daily life. FEEL how EASY it is to get money in this manner.
        </p>
        <p>
          6. Now go through step five again, and repeat this step from start to finish until you feel VERY comfortable with it, both physically and emotionally. Keep checking your response. For example, note your breathing; if you&apos;re holding it in, you are still tense with the idea of receiving money. However, sooner or later, you&apos;ll start to feel a relaxing “smooth” sensation in your chest or some “letting go” feeling. This signals that the imaging you&apos;re doing has reached your subconscious. You&apos;ll know what I mean when you feel it. Wait for this before you go on, as this step endows confidence.
        </p>
        <p>
          7. Take your piece of paper and write, “I am now allowing myself to have financial abundance with safety and joy to all involved.” Then in a sacred spirit, sign your name beneath. If you have changed or added names since childhood, sign your previous name(s) too, in the style you used to write it (them). This signature binds the contract you have just put together with your subconscious.
        </p>
        <p>
          8. Crumple the paper and light it on one of the candles. Let it burn out completely in the bowl. Just watch it, quietly. If there is any part of the paper that has not completely burned, i.e. that is not totally black, see that it is burned. Once this is completed, put out the candles in clockwise order, reversing the procedure given in step 4 above (i.e. starting with the front right candle, and ending with the back right candle.)
        </p>
        <p>
          9. Think no more about the meditation or the pictures you sent your subconscious to produce for you. Let them go into your world and get to work. Get up and go about your business. Keep your mind occupied with other things, so you don&apos;t start worrying that the meditation may fail. Know and trust that your request is being worked upon and let the “magic” happen. If your resolve gets weak and you lose your confidence and “smooth” energy, do this meditation again in a few hours.
        </p>
        <p>
          If you are serious about obtaining money in your life, I suggest that you do this meditation twice a day for 3 days, then once a day for the next 3 days. After that, let the frequency drop to every other day. When two or three weeks have passed, and you are noticing the good results, reduce the frequency. Don&apos;t stop when your success begins to come in. After your manifestation “catches” the momentum, then you can stop, or do this ritual for something else. You&apos;ll know you&apos;re in the momentum when you easily expect more success and have no worry or “charge” about receiving the money.
        </p>
        <p>
          You create your own reality. If you don&apos;t see the meditation producing results, look at your own limiting beliefs and feelings concerning receiving and having money. Understand them and forgive yourself for having had them so you don&apos;t criticize or shame yourself about it any longer. Decide on the specific new beliefs and feelings you want as replacements. Claim them for yourself and welcome them into your psyche with whatever technique you choose before you return to this ritual.
        </p>
        <p>
          This ritual comes to you from Ginger Metraux, Ph.D. For more information about Lazaris, contact Concept Synergy, call (800) 678-2356, or visit the website at{" "}
          <a
            href="http://www.lazaris.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2"
          >
            http://www.lazaris.com
          </a>
          . Enjoy!
        </p>
      </div>
    ),
  };

  const nutritionalModal: ModalContent = {
    title: "Recommended Nutritional Sources",
    subtitle: "Cellular Support & Vitality",
    content: (
      <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
        <p>
          Galexis emphasizes supporting the physical vehicle to hold higher frequencies of Light and Consciousness. High-integrity nourishment directly enhances intuition and psychic receptivity.
        </p>
        <div className="bg-purple-50/80 p-4 rounded-xl border border-purple-100 space-y-2">
          <h4 className="font-bold text-purple-900">Key Pillars of Nutritional Support:</h4>
          <p className="text-purple-800">
            • Organic, clean whole foods free from chemical additives.
          </p>
          <p className="text-purple-800">
            • Professional-grade gut biome restoration supplements.
          </p>
          <p className="text-purple-800">
            • Mitochondrial and nervous system cellular cofactors.
          </p>
        </div>
        <p>
          For customized consultation or specific brand inquiries mentioned during private sessions, please contact our community desk.
        </p>
      </div>
    ),
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-white overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Hero Header Section with Cosmic Nebula Galaxy Background */}
      <div className="relative w-full text-white flex flex-col z-30 bg-[#0d0418]">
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
          <div className="absolute inset-0 bg-[#0d0418]/60 bg-gradient-to-b from-black/40 via-transparent to-[#0a0214]/85" />
        </div>

        {/* Global Navbar */}
        <Navbar />

        {/* Header Title: Resources in Cooper Black font */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] font-cooper select-none">
            Resources
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[960px] mx-auto flex flex-col divide-y divide-gray-200/90">
          {/* ========================================================================= */}
          {/* Item 1: Lazaris' Green Candle Ritual (r-1.jpg)                            */}
          {/* ========================================================================= */}
          <section className="py-8 sm:py-12 first:pt-0 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-10 lg:gap-12">
            {/* Image Thumbnail */}
            <div className="relative w-full md:w-[320px] lg:w-[340px] h-[200px] sm:h-[220px] shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 shadow-sm group">
              <Image
                src="/images/r-1.jpg"
                alt="Lazaris' Green Candle Ritual"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Details */}
            <div className="flex-1 w-full flex flex-col justify-start">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gray-900 leading-snug">
                Lazaris&apos; Green Candle Ritual
              </h2>
              <p className="text-xs sm:text-[13px] text-gray-500 font-medium mt-1">
                A Material Abundance Ritual
              </p>

              <div className="mt-4 text-xs sm:text-sm text-gray-700">
                <span>To read the whole ritual please </span>
                <Link
                  href="/resources/green-candle-ritual"
                  className="text-[#6B21A8] hover:text-[#581C87] font-bold underline underline-offset-2 transition-colors"
                >
                  click here
                </Link>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* Item 2: Lazaris (r-2.png)                                                 */}
          {/* ========================================================================= */}
          <section className="py-8 sm:py-12 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-10 lg:gap-12">
            {/* Image Thumbnail */}
            <div className="relative w-full md:w-[320px] lg:w-[340px] h-[200px] sm:h-[220px] shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 shadow-sm group">
              <Image
                src="/images/r-2.png"
                alt="Lazaris Portal Landscape"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Details */}
            <div className="flex-1 w-full flex flex-col justify-start">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gray-900 leading-snug">
                Lazaris
              </h2>

              <div className="mt-3 space-y-3 text-xs sm:text-[13px] md:text-[13.5px] text-gray-600 leading-[1.65]">
                <p>
                  Lazaris is a multi-dimensional being that speaks through his only channel, Jach Pursel. Lazaris comes from beyond our Universe and has never been human. However, he brings love and compassion and total wisdom to our human experience, as if he knows it intimately.
                </p>
                <p>
                  Over the past 40 years, Lazaris has taught workshops that share spiritual life-changing processes of leading edge and life-changing information known as the Lazaris Material. Mapping the psyche, connecting us with the Goddess, and leading us in adventures beyond the known, Lazaris has guided leading thinkers and teachers of spirituality worldwide.
                </p>
                <p>
                  All of these workshops have been recorded, and on the Lazaris website you can find these pearls of wisdom and healing available to you. Too many streaming video seminars, talks on sound files, and monthly blendings (resonance builders) to count! Included in every recording is one or more profound and beautiful visualization/meditation. Each meditation moves you through an issue and anchors into you a higher understanding, empowered awareness, love, and spiritual truth.
                </p>
              </div>

              <div className="mt-4">
                <a
                  href="http://www.lazaris.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6B21A8] hover:text-[#581C87] font-semibold text-xs sm:text-sm underline underline-offset-2 transition-colors"
                >
                  http://www.lazaris.com
                </a>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* Item 3: NeuroCranial Restructuring (NCR) (r-3.png)                         */}
          {/* ========================================================================= */}
          <section className="py-8 sm:py-12 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-10 lg:gap-12">
            {/* Image Thumbnail */}
            <div className="relative w-full md:w-[320px] lg:w-[340px] h-[210px] sm:h-[230px] shrink-0 rounded-lg overflow-hidden bg-white border border-gray-100 shadow-sm flex items-center justify-center p-2 group">
              <Image
                src="/images/r-3.png"
                alt="NeuroCranial Restructuring Skull"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Details */}
            <div className="flex-1 w-full flex flex-col justify-start">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gray-900 leading-snug">
                NeuroCranial Restructuring (NCR)
              </h2>

              <div className="mt-3 space-y-3 text-xs sm:text-[13px] md:text-[13.5px] text-gray-600 leading-[1.65]">
                <p>
                  NCR is a comprehensive technique for freeing and balancing the cranial bones from the inside out, bringing greater vigor, balance, and comfort to the whole physical body structure. With each session and series, you get improved brain function, a more symmetrical face (a natural face lift!), and a better overall body balance and stability! This system is done by qualified practitioners who work painlessly through your nasal passages.
                </p>
                <p>
                  Created and refined from Nasal Specific Therapy over 25 years ago, Dr. Dean Howell has brought this natural osteopathic protocol several octaves and light years up to be a most amazingly precise and powerful healing tool for all structural conditions, as well as for repair to those who have suffered brain impairments (such as stroke), accidents, and scoliosis.
                </p>
                <p>
                  Dr. Howell travels and gives treatment series in LA, Seattle, NYC/New Jersey, and other cities in the US and abroad. He has trained several practitioners who offer NCR. Dr. Low Amaroli provides NCR in Miami. To learn more, see before and after pictures, and see how many conditions this protocol addresses and how NCR may support you, go to{" "}
                  <a
                    href="http://www.DrDeanHowell.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline"
                  >
                    http://www.DrDeanHowell.com
                  </a>
                  , if you can work with Dr. Howell, you can sign up for him onsite. Or, to find a practitioner near you click on{" "}
                  <a
                    href="http://www.ncrdoctors.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline"
                  >
                    http://www.ncrdoctors.com
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* Item 4: Quantum Touch (r-4.png)                                           */}
          {/* ========================================================================= */}
          <section className="py-8 sm:py-12 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-10 lg:gap-12">
            {/* Image Thumbnail */}
            <div className="relative w-full md:w-[320px] lg:w-[340px] h-[190px] sm:h-[210px] shrink-0 rounded-lg overflow-hidden bg-black border border-gray-100 shadow-sm flex items-center justify-center p-3 group">
              <Image
                src="/images/r-4.png"
                alt="Quantum Touch Energy"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Details */}
            <div className="flex-1 w-full flex flex-col justify-start">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gray-900 leading-snug">
                Quantum Touch
              </h2>

              <div className="mt-3 space-y-3 text-xs sm:text-[13px] md:text-[13.5px] text-gray-600 leading-[1.65]">
                <p>
                  This is an energy healing method Galexis really likes because it&apos;s easy to learn and anyone can do it. It does not involve bodywork but a specific way of harnessing the love energy of the Universe to direct it for healing. Richard Gordon distilled the essence of spiritual energy healing and teaches it in his book &ldquo;Quantum Touch&rdquo;. I (the channel for Galexis) and my husband Daniel are both practitioners of Quantum Touch. In the 2nd level, we learned how to heal simply through sight, and so Daniel can heal people all over the world via Skype! It&apos;s fast and amazing. QT for me is way beyond Reiki, more powerful, easier, and faster.
                </p>
                <p>
                  Richard is gifted at distilling the essence of energy healing and teaching it to anyone, no matter their metaphysical or health system background. I&apos;d recommend the book for an intro. Level two is also out as a book where you can get the techniques and apply them right away.
                </p>
                <p>
                  On the website, you&apos;ll find listings for the in-person training events. I recommend them, because each one is filled with magic and miracles! There are trainings held around the world. Hopefully, you can find one near to you where you can learn from the extraordinary group of healers who are the QT teachers.
                </p>
              </div>

              <div className="mt-4">
                <a
                  href="http://www.QuantumTouch.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6B21A8] hover:text-[#581C87] font-semibold text-xs sm:text-sm underline underline-offset-2 transition-colors"
                >
                  http://www.QuantumTouch.com
                </a>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* Item 5: IBS, SIBO and Gut Healing (r-5.png)                               */}
          {/* ========================================================================= */}
          <section className="py-8 sm:py-12 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-10 lg:gap-12">
            {/* Image Thumbnail */}
            <div className="relative w-full md:w-[320px] lg:w-[340px] h-[190px] sm:h-[210px] shrink-0 rounded-lg overflow-hidden bg-black border border-gray-100 shadow-sm group">
              <Image
                src="/images/r-5.png"
                alt="Gut Healing Anatomy"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Details */}
            <div className="flex-1 w-full flex flex-col justify-start">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gray-900 leading-snug">
                IBS, SIBO and Gut Healing
              </h2>

              <div className="mt-3 space-y-1 text-xs sm:text-[13px] md:text-[13.5px] text-gray-600 leading-[1.65]">
                <p>IBS = Irritable Bowel Syndrome</p>
                <p>SIBO = Small Intestinal Bacteria Overgrowth</p>
              </div>

              {/* Numbered Resource Links */}
              <ol className="mt-4 space-y-2 text-xs sm:text-sm font-semibold">
                <li>
                  <Link
                    href="/ibs-sibo-and-gut-healing-information"
                    className="text-[#6B21A8] hover:text-[#581C87] underline underline-offset-2 transition-colors"
                  >
                    1. Article on SIBO
                  </Link>
                </li>
                <li>
                  <Link
                    href="/great-people-great-education"
                    className="text-[#6B21A8] hover:text-[#581C87] underline underline-offset-2 transition-colors"
                  >
                    2. Great People, Great Education
                  </Link>
                </li>
                <li>
                  <Link
                    href="/great-products"
                    className="text-[#6B21A8] hover:text-[#581C87] underline underline-offset-2 transition-colors"
                  >
                    3. Great Products
                  </Link>
                </li>
              </ol>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* Item 6: Various Nutritional Products (r-6.png)                            */}
          {/* ========================================================================= */}
          <section className="py-8 sm:py-12 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-10 lg:gap-12">
            {/* Image Thumbnail */}
            <div className="relative w-full md:w-[320px] lg:w-[340px] h-[200px] sm:h-[220px] shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 shadow-sm group">
              <Image
                src="/images/r-6.png"
                alt="Nutritional Products Shelves"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Details */}
            <div className="flex-1 w-full flex flex-col justify-start">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gray-900 leading-snug">
                Various Nutritional Products
              </h2>

              <p className="mt-3 text-xs sm:text-[13px] md:text-[13.5px] text-gray-600 leading-[1.65]">
                Galexis often times recommends nutritional supplements by different sources.
              </p>

              <div className="mt-4 text-xs sm:text-sm text-gray-700">
                <Link
                  href="/various-nutritional-products-sources"
                  className="text-[#6B21A8] hover:text-[#581C87] font-bold underline underline-offset-2 transition-colors"
                >
                  Click here
                </Link>
                <span> for more details.</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Interactive Detail Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className={`relative w-full ${
              activeModal.isWide ? "max-w-4xl max-h-[92vh]" : "max-w-lg"
            } bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-100 flex flex-col`}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug pr-8 font-cooper">
              {activeModal.title}
            </h3>
            {activeModal.subtitle && (
              <p className="text-xs sm:text-sm text-purple-700 font-semibold mt-1">
                {activeModal.subtitle}
              </p>
            )}

            <div className="mt-4 mb-4 overflow-y-auto">{activeModal.content}</div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              {activeModal.isWide ? (
                <Link
                  href="/resources/green-candle-ritual"
                  onClick={() => setActiveModal(null)}
                  className="text-xs sm:text-sm text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2"
                >
                  Open in dedicated page &rarr;
                </Link>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="bg-gradient-to-r from-[#5B00FF] to-[#A855F7] text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
