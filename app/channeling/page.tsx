import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "A Note from Ginger | Galexis Spirit",
  description:
    "Learn about channeling from Ginger Chalford Metraux, Ph.D. — a personal note on conscious mediumship, higher awareness, and connection with Galexis.",
};

export default function ChannelingPage() {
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
          {/* Subtle cosmic dark tint to match screenshot */}
          <div className="absolute inset-0 bg-[#0d0418]/50 bg-gradient-to-b from-black/30 via-transparent to-[#0a0214]/75" />
        </div>

        {/* Global Navbar */}
        <Navbar />

        {/* Header Title: A Note from Ginger in Cooper Black */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            A Note from Ginger
          </h1>
        </div>
      </div>

      {/* Main Content Area (Clean White Background matching screenshot) */}
      <main className="flex-1 w-full bg-white text-[#444444] py-12 sm:py-16 md:py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[780px] mx-auto flex flex-col">
          {/* Two-Column Layout (Left: Intro text | Right: Channeling Nature Sanctuary Photo) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-10 items-start mb-8 sm:mb-9">
            {/* Left Column Text */}
            <div className="md:col-span-6 flex flex-col text-[14px] sm:text-[14.5px] md:text-[15px] leading-[1.7] text-[#444444]">
              <p>
                A person who enables another being or group to speak to others
                through them is called a medium or channel. The activity of
                channeling is one of the strangest things a person can
                experience, believe me! I didn&apos;t know what to expect when it
                happened for me. However, channeling is entirely normal and
                natural for human beings. We all &ldquo;channel&rdquo; higher
                aspects of ourselves when we have flashes of intuition and
                insight. Those of us who are psychic or very creative are perhaps
                more open to the experience, but it is learnable for everyone.
              </p>
            </div>

            {/* Right Column: High-resolution Channeling Photo matching screenshot */}
            <div className="md:col-span-6 flex justify-center items-start">
              <div className="relative w-full aspect-[568/400] overflow-hidden rounded-[2px] shadow-sm border border-gray-200/60 bg-[#f8f8f8]">
                <Image
                  src="/images/channeling.png"
                  alt="Channeling Nature Sanctuary"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Extended Content Paragraphs */}
          <div className="flex flex-col space-y-5 sm:space-y-6 text-[14.5px] sm:text-[15px] md:text-[15.5px] leading-[1.7] text-[#444444]">
            <p>
              Channeling that I do is conscious. I am aware of the energies
              moving through me, what Galexis is saying (sometimes I hear the
              words or see them written just before they come through my mouth!),
              and I enjoy sitting back and listening to the conversation. A
              spiritual medium is a person who fully surrenders their
              consciousness to their guides or spirits. It may not always appear
              voluntary! In mediumship, the medium is entirely taken over by the
              entity or energies coming through. Most true mediums are &ldquo;out
              cold&rdquo; and have no idea what the being or energy is
              transmitting. However, if the partnership between the channel and
              the incoming spirit being is voluntary, with a conscious agreement,
              then a medium who goes all the way out is a full trance channel.
              Often this agreement is made prior to the lifetime. Good examples
              are Jach Pursel who channels Lazaris and Edgar Cayce.
            </p>

            <p>
              The advantage of mediumship is that the medium cannot have any
              personal spin on what comes through or get ego involved. As a
              channel, I have the challenge of keeping my reactions and
              responses to what Galexis is saying out of the way. I have to shut
              up and relax. This is the hardest part of being a channel – keeping
              the ego from butting in! Many channels as well as mediums have been
              fooled by mischievous spirits who appeal to their egos or have a
              &ldquo;personal&rdquo; agenda, and thus channeling has developed a
              poor reputation! Hollywood and evangelicals want this to be what
              all channeling is! Hollywood can make money off of channeling,
              making fun of it, and the fundamentalists can rant and rail that
              Hollywood is working for the devil!
            </p>

            <p>
              But good channeling, that is, of a loving light spirit (or a group
              as in my case), can open access to the wealth of information in the
              subconscious and unconscious minds of those listening, allowing a
              higher resonance of love and light to heal and uplift everyone (and
              luckily, also the channel!).
            </p>

            <p>
              The disadvantage of mediumship is that if the medium doesn&apos;t
              do their own personal spiritual work and keep their own personal
              vibration high, the entity coming through may not be a truly
              enlightened good one. The advantage of being a conscious channel,
              is that I get to listen and learn in depth as I hear Galexis&apos;
              wise messages to people.
            </p>

            <p>
              In order to channel, be a spiritual medium, or gain intuitive
              insights, you must enter a super-receptive state known as a
              &ldquo;trance.&rdquo; When you are in a trance, your normal,
              logical consciousness gets out of the way for a while. In its
              place, expanded awareness/consciousness flows through, expressing
              itself in some form. This expression can be through creating
              artwork, writing, or speaking. When I channel Galexis, my conscious
              mind takes a back seat and opens to allow Galexis&apos; greater
              information to come available. I feel a light descend into my head
              that vibrates and then words effortlessly come out of my mouth.
            </p>

            <p>
              If the trance state is light, it can be experienced as intuition
              or hunches, creative inspiration, or magnified awareness. Everyone
              is psychic and capable of a light trance. Good psychics sometimes
              don&apos;t even think they go into a trance, but they do. It&apos;s
              just a shift of awareness into an altered state where they can
              receive and share useful information from their subconscious minds
              as well as their entity friends (also known as &ldquo;Unseen
              Friends&rdquo; or &ldquo;Guides.&rdquo;)
            </p>

            <p>
              If you are getting inspiration or intuitive knowledge that you
              might not normally know, such as details about a stranger&apos;s
              life, this is psychic ability. If you talk with spirits or get
              messages from them and share them with other people by saying,
              &ldquo;my guide says this,&rdquo; then you are what is called a
              &ldquo;mental medium.&rdquo; If your conscious mind takes a back
              seat and a spirit speaks through your mouth words that you are not
              thinking, you are a channel. I have an agreement with Galexis to
              work together with them in conscious partnership. I experience a
              light to medium trance level.
            </p>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
