import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Various Nutritional Products Sources | Galexis",
  description: "Recommended nutritional supplements, digestive aids, enzymes, and longevity products from trusted sources.",
};

const nutritionalProducts = [
  {
    id: "rgardens-vitamin-o",
    title: "RGarden’s Vitamin O",
    image: "/images/v1.jpg",
    imageAlt: "RGarden's Vitamin O Bottles",
    imageHeight: "h-[190px] sm:h-[210px]",
    paragraphs: [
      "Possibly the most important supplements for your digestion are pro-biotics and nutritional enzymes. RGarden stands for “our garden,” i.e. the flora and fauna that inhabit our gut and that process our food for us.",
      'While their enzymes and such are great, they also carry a supplement called "Vitamin O," which is amazing. Daniel-the-Healer recommends it for all his clients in the winter, and Galexis may suggest it too. That’s because Vitmain O can stop or reduce a sore throat, cold, or flu due to any rhinovirus. Spray it up your nose to clear out debris. Mist it and breathe it into your throat and lungs to counteract infections there. And overall, you gain more oxygen into your system that boosts your vitality in any season.',
    ],
    linkText: "http://www.rgarden.com",
    linkUrl: "http://www.rgarden.com",
  },
  {
    id: "body-biotics",
    title: "Body Biotics by Body Biotics International",
    image: "/images/v2.png",
    imageAlt: "Body Biotics Bottle",
    imageHeight: "h-[200px] sm:h-[220px]",
    paragraphs: [
      "Body Biotics features soil-based organisms (SBOs) that function as probiotics, helping you also digest and assimilate food. Since we humans don’t eat dirt on our vegetables, we are missing nature’s support system for digestion. But never fear. BB’s group of organisms are custom cultured to match and replace the friendly bacterial strains that have gone missing from our food sources, allowing your body to easily metabolize food and receive the broad spectrum of dynamic health benefits nature intended. BB is a staple long-term for a good diversity of symbiotic organisms for your gut.",
      "Body Biotics takes care of many digestive problems, and can even help heal gum problems. I’ve known people to heal from all sorts of maladies by just adding BB to their supplements with each meal.",
      'If you decide to purchase one or more bottles from the website, please indicate "Giniel Inc." as your referral source and give them our ID# as 6859. Thanks! You’ll be glad you are taking Body Biotics!',
    ],
    linkText: "http://www.BodyBiotics.com/",
    linkUrl: "http://www.BodyBiotics.com/",
  },
  {
    id: "life-extension",
    title: "Life Extension Foundation’s Anti-Aging Products and Knowledge",
    image: "/images/v2.jpg",
    imageAlt: "Life Extension Foundation Products",
    imageHeight: "h-[190px] sm:h-[210px]",
    paragraphs: [
      "They have been on the cutting edge of nutritional and anti-aging research for decades. When I read about a specific chemical they have isolated and tested for great benefit, that reverses some nasty aging issue, it generally takes about two years before everyone else is advertising it! You get the latest research here, which clarifies what is really working and what isn’t.",
      "I recommend joining Life Extension because you get discounts on supplements as well as a monthly magazine packed with the latest research and promising products. And an extra perk is their extraordinarily HUGE database of past issues with numerous articles and information, studies, and wisdom on just about every health issue out there affecting an older population.",
      "They also offer amazing blood tests that you can order directly rather than have to go through a local doctor. And with the results, they have an educated and medical staff that can help you with the interpretation of the results if you so desire. I’ve ordered hormone panels, and even a neurotransmitter panel. Very fun and revealing!",
      "I am pleased with the quality of their supplements and impressed with their concepts, breadth of knowledge, and health support.",
    ],
    linkText: "http://www.LEF.org",
    linkUrl: "http://www.LEF.org",
  },
  {
    id: "lucky-vitamin",
    title: "Lucky Vitamin",
    image: "/images/v3.png",
    imageAlt: "Lucky Vitamin Logo",
    imageHeight: "h-[170px] sm:h-[190px]",
    paragraphs: [
      "Lucky Vitamin is an online discount nutritional house that carries over 900 product lines. We like them for their deep discounts, good service and free shipping on orders over $49. They don’t have specialty products that only health practitioners can carry, but they offer just about everything you might find at your local natural foods supermarkets at 40% off!",
    ],
    linkText: "http://refer.luckyvitamin.com/s/z2i4i",
    linkUrl: "http://refer.luckyvitamin.com/s/z2i4i",
  },
  {
    id: "dr-schulze",
    title: "Dr. Schulze's Herbal Supplements",
    image: "/images/v4.jpg",
    imageAlt: "Dr. Schulze's Herbal Supplements",
    imageHeight: "h-[220px] sm:h-[250px]",
    paragraphs: [
      "Dr. Schulze is the famous Dr. Christopher’s protégé, and over the decades since Dr. Christopher died, has developed a line of herbal supplements specifically designed for colon cleansing, liver and gallbladder detoxing, male and female hormone balance, and much more.",
      "I used his Intestinal Formula #1 for 2 – 3 years without ill effects to get rid of my chronic constipation. For those with loose bowels or who take enough of formula #1 (along with other parasite cleanses and detox formulas) to get bowels moving strongly, you can take Intestinal Formula #2 that pulls out lots of embedded gunk you don’t want to hold onto from your small and large intestines!",
      "And if you want great help and protection during cold and flu season, he has a line of herbal immune system boosters. They are nasty tasting and are spiked with cayenne, as most of his stuff is. He thinks cayenne is one of the most important herbs for increasing metabolism, circulation, et al. However, as much as I despise his Cold and Flu concoctions, I have to admit that they work fast and clear up sore throats and flu symptoms with great speed and efficacy!",
      "Learn more about herbal medicine, try out some good stuff, and subscribe to his blog.",
    ],
    linkText: "https://www.HerbDoc.com",
    linkUrl: "https://www.HerbDoc.com",
  },
];

export default function VariousNutritionalProductsPage() {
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

        {/* Header Title: Various Nutritional Products Sources in Cooper Black font */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-[0.02em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] font-cooper select-none max-w-4xl leading-tight">
            Various Nutritional Products Sources
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1020px] mx-auto flex flex-col divide-y divide-gray-200/90">
          {nutritionalProducts.map((item) => (
            <section
              key={item.id}
              className="py-8 sm:py-12 first:pt-0 flex flex-col sm:flex-row items-start gap-6 sm:gap-8 md:gap-10"
            >
              {/* Product Image on Left with standard responsive card frame */}
              <div className="relative w-full sm:w-[260px] md:w-[280px] lg:w-[300px] shrink-0 bg-[#FBFBFC] rounded-lg border border-gray-100 p-4 flex items-center justify-center shadow-sm">
                <div
                  className="relative w-full h-[180px] sm:h-[200px] flex items-center justify-center"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                    className="object-contain"
                    priority={item.id === "rgardens-vitamin-o"}
                  />
                </div>
              </div>

              {/* Product Details on Right */}
              <div className="flex-1 w-full flex flex-col items-start text-left">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
                  {item.title}
                </h2>

                <div className="mt-3 space-y-3 text-xs sm:text-[13.5px] md:text-[14px] text-gray-700 leading-[1.7]">
                  {item.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="mt-4">
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2 transition-colors break-all"
                  >
                    {item.linkText}
                  </a>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
