import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Great Products | Galexis",
  description: "Recommended supplements, targeted probiotics, motility aids, and gut restoration products for IBS and SIBO.",
};

export default function GreatProductsPage() {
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

        {/* Header Title in Cooper Black font */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-[0.02em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] font-cooper select-none max-w-4xl leading-tight">
            Great Products
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <article className="max-w-[880px] mx-auto text-[13.5px] sm:text-[14.5px] leading-[1.75] text-[#2D2D2D] space-y-6">
          <p className="text-base sm:text-[16px] font-semibold text-gray-900 pb-2">
            Here are a lot of suggestions about the probiotics that you will want to research for whatever form of IBS/SIBO you may have, as well as general suggestions for good gut health.
          </p>

          {/* Donna Gates */}
          <section className="pt-2 border-t border-gray-100 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Donna Gates,{" "}
              <a
                href="http://www.BodyEcology.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6B21A8] hover:text-[#581C87] underline underline-offset-2"
              >
                BodyEcology.com
              </a>
            </h2>
            <p>
              Fortunately, a few brave souls pioneered the importance of the gut. One of these is Donna Gate. She created coconut kefir, popularized cultured veggies, i.e. using specific strains of fermentation, rather than allowing fermentation by the air. She brought stevia as a sweetener to the US. She calls herself “the Fairy Godmother of Gut Health” as the whole gut movement actually started with her.
            </p>
            <p>
              Her student, Dr. Natasha Campbell-McBride, is famous for creating the GAPS diet, a takeoff on the Body Ecology Diet that Donna originally formulated. Donna’s education on gut health in general is profound. Although she has probiotics and more on her site, I recommend her site for many great gut related products as well as for her in-depth health education. You’ll be able to strengthen and fortify your gut into greater health! So check out everything on her website:{" "}
              <a
                href="http://www.BodyEcology.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2"
              >
                http://www.BodyEcology.com
              </a>
            </p>
          </section>

          {/* Dr. Richard Schulze */}
          <section className="pt-4 border-t border-gray-100 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Dr. Richard Schulze,{" "}
              <a
                href="http://www.herbdoc.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6B21A8] hover:text-[#581C87] underline underline-offset-2"
              >
                http://www.herbdoc.com
              </a>
            </h2>
            <p>
              Dr. Schulze’s focus is detoxing and cleaning out the gut, liver and gallbladder, and more as well as building immunity against viruses and other pathogens you might be exposed to. He is the protégé of a famous herbalist, Dr. John Christopher, and has taken that traditional work into the 21st Century.
            </p>
            <p>
              If you want a “colonic in a bottle” you’ll get his Intestinal Formula #1 and #2. If you have constipation, #1 will get your bowels moving and bring out lots of amazing junk. See pictures of colon and intestine debris on his website – disgusting but impressive! And if you have relentless diarrhea, you might want to try Dr. Schulze’s Intestinal formula #2 – it has clay and other agents designed to pull out parasites and clean up the whole tract. When I got diarrhea from food poisoning about 20 years ago, I used this and really cleaned myself up! I lost my belly fat then too.
            </p>
            <p>
              Dr. Schulze also has great cold and flu remedies. Most have cayenne pepper in them to stimulate motility and get you clear of those baddies fast.
            </p>
          </section>

          {/* Products for SIBO/IBS */}
          <section className="pt-4 border-t border-gray-100 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 pt-1">
              Products for SIBO/IBS
            </h2>

            <div className="space-y-3">
              <h3 className="text-base font-bold text-gray-900">
                Dr. Hawrelak’s List of recommended Probiotics
              </h3>
              <p>
                Several of the speakers on the SIBO/IBS summit recommended various supplements. One of them is a specialist on probiotics. Dr Josh Hawrelak is a San Diego doc who recommends probiotics especially suited for certain forms of IBS. Check out his list at:{" "}
                <a
                  href="https://sibosurvivor.com/best-probiotics-sibo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2 break-all"
                >
                  https://sibosurvivor.com/best-probiotics-sibo/
                </a>
              </p>
              <p>
                There are some great items in here, especially the VSL#3 which seems to reverse IBS in a lot of people.{" "}
                <a
                  href="http://www.vsl3.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2"
                >
                  http://www.vsl3.com
                </a>{" "}
                will have more on this product since Hawrelak’s list refers you to Amazon which has little or no info on the product. You’ll find products on this list specifically for the IBS diarrhea form and also for the IBS constipation form. Note that some products help with intestinal motility and others may target the diarrhea, such as the Doctor’s Best 2 billion that sounds like almost a miracle!
              </p>
            </div>

            <p className="font-semibold text-gray-900 pt-2">
              Besides what is on Hawrelak’s list, I recommend the following:
            </p>

            {/* Saccharomyces Boulardii */}
            <div className="space-y-2 pt-1">
              <h3 className="text-base font-bold text-gray-900">
                Saccharomyces Boulardii
              </h3>
              <p>
                Saccharomyces Boulardii is specifically recommended for what a stool test revealed that I have: Blastocystic hominis, a nasty parasite. But as I did research on the web about it, I found that it alone works for all kinds of bowel issues and helps with the IBS/SIBO.
              </p>
              <p>
                But it works well in combinations with other good guys. A recent research test has shown that probiotics that include S. Boulardii and three others, Bifidobacterium Lactis, Lactobacillum Acidophilus, and L. Plantarum decreased IBS symptoms in over 70% of sufferers in all groups (IBS-d, C, and M). I found that S. Boulardii is an absolute must.
              </p>
              <p>
                There are several sources for this and is easy to find. I have two supplements of this, one called Sacardi. Find it at:{" "}
                <a
                  href="https://www.healthaidamerica.com/sacarditm.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2 break-all"
                >
                  https://www.healthaidamerica.com/sacarditm.html
                </a>
                . It needs to be refrigerated and is pretty potent.
              </p>
              <p>
                Recently, I also got a Jarrow product labelled Saccaromyces Boulardii + MOS. I got it online at Vitamin Shoppe, but you can find it on Amazon and other places. My body likes the Jarrow product when I muscle test, but I’ve just started it. If you look around, you’ll discover that many other products for IBS/SIBO will have multiple strains of probiotics including the Sacc B.
              </p>
            </div>

            {/* Atrantil */}
            <div className="space-y-2 pt-2">
              <h3 className="text-base font-bold text-gray-900">
                Atrantil
              </h3>
              <p>
                This product takes care of a lot of gut issues and reduces gas and bloating. I have appreciated how it keeps the gut calm while simultaneously reducing methane gas produced by the baddies in the gut. Check out Atrantil at:{" "}
                <a
                  href="https://atrantil.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6B21A8] hover:text-[#581C87] font-semibold underline underline-offset-2"
                >
                  https://atrantil.com/
                </a>
              </p>
            </div>

            {/* Liposomal Probiotic (L. Rhamnosus) from PuraTHRIVE */}
            <div className="space-y-2 pt-2">
              <h3 className="text-base font-bold text-gray-900">
                Liposomal Probiotic (L. Rhamnosus) from PuraTHRIVE at{" "}
                <a
                  href="https://purathrive.com/liposomal-probiotic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6B21A8] hover:text-[#581C87] underline underline-offset-2 break-all"
                >
                  https://purathrive.com/liposomal-probiotic/
                </a>
              </h3>
              <p>
                Rhamnosus is a Strain of Good Bacteria Linked With Enhanced Gut Health & Immune Function. It is an antimicrobial, anti-pathogen, and anti-bacterial compound that enables all your probiotics to thrive. It also includes lactoferrin, which is an iron-binding protein found in milk. This product comes in 3 large syringes with 30 doses you squeeze out one at a time for 30 days. As of writing this, I have been taking it for only a little more than a week and found a significant improvement in my gut function. Similarly, my husband found a significant improvement too in just a week’s time. So this starts showing up quickly. Many probiotics take weeks to “show.”
              </p>
            </div>

            {/* Probiotic bacteria that are known to work well */}
            <div className="space-y-2 pt-2">
              <h3 className="text-base font-bold text-gray-900">
                Probiotic bacteria that are known to work well
              </h3>
              <p className="pb-6">
                Various agents for IBS are found in many formulas. You’ll find Rhamnosus, Reuteri, Subtilis, and Plantarum, which should show up on supplements in the mix. I tried Infantis but it made me worse, and is not recommended for SIBO, so I wouldn’t recommend a formula with that in it.
              </p>
            </div>
          </section>
        </article>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
