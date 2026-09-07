import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Connecting with Galexis | Galexis Spirit",
  description:
    "Discover how to connect with Galexis through inner realms or schedule a personal private telephone consultation.",
};

export default function ConnectingWithGalexisPage() {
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

        {/* Header Title: Connecting with Galexis in Cooper Black */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Connecting with Galexis
          </h1>
        </div>
      </div>

      {/* Main Content Area (Single continuous page matching screenshot) */}
      <main className="flex-1 w-full bg-white text-[#444444] py-12 sm:py-16 md:py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[780px] mx-auto flex flex-col">
          {/* Main Title Heading */}
          <h2 className="text-xl sm:text-2xl md:text-[26px] font-bold text-[#111111] text-center mb-8 sm:mb-10 tracking-tight">
            There are basically two ways to connect with Galexis:
          </h2>

          {/* Section 1: Inner Realms Connection */}
          <div className="flex flex-col space-y-6 mb-10 sm:mb-12">
            <p className="text-[14.5px] sm:text-[15px] md:text-[15.5px] leading-[1.7] text-[#444444]">
              1. You connect through your imagination and working in your inner
              realms. If you wish to do this, please watch the short video by
              Galexis explaining the procedure.
            </p>

            {/* Video Player Display */}
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-[4px] shadow-sm border border-gray-200/70 bg-black">
              <Image
                src="/images/aboutVideo.png"
                alt="Galexis procedure video"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 780px"
                className="object-contain object-center bg-black"
              />
            </div>
          </div>

          {/* Section 2: Personal Telephone Consultation */}
          <div className="flex flex-col space-y-6 text-[14.5px] sm:text-[15px] md:text-[15.5px] leading-[1.7] text-[#444444]">
            <p>
              2. You can request to have personal telephone consultation with
              Galexis. If that interests you, please read the information below
              and use the{" "}
              <Link
                href="/contact"
                className="underline hover:text-[#9900FF] transition-colors"
              >
                contact us
              </Link>{" "}
              page to request a private reading.
            </p>

            {/* Sub-heading: Information Regarding Private Consultations */}
            <h3 className="text-lg sm:text-[20px] font-bold text-[#111111] pt-4 tracking-tight">
              Information Regarding Your Private Consultations with Galexis
            </h3>

            {/* Section: Consulting with Galexis over the phone */}
            <div className="space-y-3">
              <h4 className="text-[15px] sm:text-[16px] font-bold text-[#222222]">
                Consulting with Galexis over the phone.
              </h4>
              <p>
                All consultations with Galexis are over the phone. At the time of
                the reading please call the phone number mentioned in your
                confirmation. Use this number only for speaking with Galexis.
                You will be asked if you wish the consultation recorded on an
                mp3 sound file or CD. Galexis will set that up, and you will
                begin your consultation.
              </p>
              <p>
                The first consultation with Galexis lasts for an hour and is
                $200. Subsequent sessions are half hours at $100 each
              </p>
            </div>

            {/* Section: What Happens in your first Galexis private consultation hour */}
            <div className="space-y-3 pt-2">
              <h4 className="text-[15px] sm:text-[16px] font-bold text-[#222222]">
                What Happens in your first Galexis private consultation hour.
              </h4>
              <p>
                When you start the consultation, Galexis will ask you for your
                birthday, month, year, and city of birth – also your birth time if
                you know it. They will tune in to your unique soul path with an
                aura scan, and then share something of what they see. Often,
                what they are seeing is what you want to talk about anyway!
              </p>
              <p>
                After the scan, Galexis may mention your spiritual heritage,
                spirit guide/family of souls, life direction/purpose, and any soul
                requirements (i.e. altitude, climate, environment, etc.) for
                maximum emergence – whatever your guides want Galexis to tell
                you. Then they will look at what&apos;s going on in your
                spiritual development and what&apos;s ahead on your probable Life
                Track. This usually takes about 15 minutes of the consultation.
              </p>
            </div>

            {/* Section: About your Questions and what you do in the Session */}
            <div className="space-y-4 pt-2">
              <h4 className="text-[15px] sm:text-[16px] font-bold text-[#222222]">
                About your Questions and what you do in the Session
              </h4>
              <p>
                Then Galexis will ask you for your questions. Have a list of
                questions ready. Galexis does not initiate any topics. This is
                your time. Please do not ask questions that begin with
                &ldquo;When will I..?&rdquo; These questions dealing with
                &ldquo;will&rdquo; are not answerable, since in this Free Will
                Universe, it&apos;s up to you to decide. However, Galexis can
                give you feedback on different options or possibilities you are
                considering that will help you make your decisions. If you want
                energy healings in your consultation, you must ask for it when
                you are asking your questions. Based on your questions, Galexis
                will do medical intuition and give spiritual healing advice by
                looking in your auric field at the specific topic of interest or
                body part.
              </p>
              <p>
                If you want to know something about a spouse or family member,
                new co-worker, or potential love, bring his or her birth
                information (birthday, city) to the consultation (if you can
                find it out.) If you want to know about nutritional supplements,
                have them handy. If you want a reading on you and a crystal, have
                the crystal with you as well
              </p>
              <p>
                In the course of the hour, Galexis may do some energy healing
                and remove psychic blocks, as per your questions. They will give
                you advice/answers for any issues, look at relationships and
                situations, and all the usual human stuff. Their focus however,
                will be for your maximum spiritual awakening and success, as well
                as physical life improvement. So expect to hear some of their
                messages, specifically applied to your situation, as how to get
                to greater freedom, power, love, and alignment with your Divine
                Plan.
              </p>
              <p>
                As the consultation wraps up, Galexis will suggest how to
                connect with them and receive spiritual support, usually at
                bedtime. Galexis will close with the words, &ldquo;wrapping you
                in love and light and see you later! Farewell.&rdquo; After the
                word &ldquo;farewell,&rdquo; say goodbye, and just hang up the
                phone. The channel, Ginger, will not be coming back out of
                trance.
              </p>
            </div>

            {/* Section: Scheduling Subsequent Consultations */}
            <div className="space-y-4 pt-2">
              <h4 className="text-[15px] sm:text-[16px] font-bold text-[#222222]">
                Scheduling Subsequent Consultations:.
              </h4>
              <p>
                If you want more consultations in the future, be sure and inform
                Daniel so that you receive the schedule for the month ahead.
                Contact Daniel at 818-855-1377 or write him at{" "}
                <a
                  href="mailto:daniel@giniel.com"
                  className="underline hover:text-[#9900FF] transition-colors"
                >
                  daniel@giniel.com
                </a>{" "}
                and he will put you on the rotational schedule. As soon as you
                have a reading, your name goes to the bottom of the appointment
                list. As others have readings after you, their name goes below
                you and your name gradually moves up to the top again, and then
                you will receive a new schedule. This may be every other month or
                third month.
              </p>
              <p>
                When you receive a schedule, please e-mail or call Daniel at
                818-855-1377 with your desired and preferred times. The more
                choices you give Daniel, the easier it becomes to find a time for
                you. You&apos;ll want to respond fairly quickly, because the
                schedule usually gets sold out within a few days.
              </p>
              <p>
                If we don&apos;t hear from you in over a year you will be dropped
                from the list.
              </p>
            </div>

            {/* Policies & Details Section */}
            <div className="space-y-4 pt-2">
              <p>
                <strong className="font-bold text-[#222222]">Recording.</strong>{" "}
                Your reading includes an mp3 recording that we will email you, or
                a CD that we will send you by snail mail. However, we cannot
                guarantee the quality or the delivery of the recording.
                (Recorders and channeled entities are not always compatible.)
                Usually, you&apos;ll receive your sound file the next day from
                Daniel. You&apos;ll need to listen to your mp3 recording within a
                couple of weeks or download it into your computer in order to
                save it long term.
              </p>
              <p>
                You cannot get both the CD and the sound file. We recommend the
                mp3 sound file because CD&apos;s can get lost more easily in the
                mail.
              </p>
              <p>
                <strong className="font-bold text-[#222222]">
                  Information.
                </strong>{" "}
                We need to know every phone number you can possibly be reached
                at. Sometimes people forget about their appointment, so Daniel,
                Ginger, or even Galexis will call every number available to catch
                you at your time. If you fail to call, you will be charged for
                that session.
              </p>
              <p>
                <strong className="font-bold text-[#222222]">
                  Payment Options.
                </strong>{" "}
                We accept Visa, MasterCard, check, and PayPal (for Discover,
                AMEX and e-check.) After you respond to the schedule and Daniel
                assigns you a time, he will send you a confirmation. He must
                receive the payment at least 48 hours before your appointment
                time. If we don&apos;t get your payment in time we may cancel
                your reading.
              </p>
              <p>
                <strong className="font-bold text-[#222222]">
                  Cancellation Policy.
                </strong>{" "}
                In case you need to cancel or reschedule your reading, you may do
                so at anytime that is more than 48 hours before your appointment
                without incurring any charges. If you cancel within that 48 hour
                period and we cannot find a replacement for you, we will charge
                you.
              </p>
              <p className="pt-2 font-medium text-[#222222]">
                Well that&apos;s all the details. We hope that you will enjoy
                your time with Galexis.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
