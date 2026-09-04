"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import CustomButton from "./CustomButton";

export default function CommunitySection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isFlying, setIsFlying] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    // Trigger right-side flight animation inside button
    setIsFlying(true);

    setTimeout(() => {
      setIsFlying(false);
      setSubmitted(true);
      setEmail("");
    }, 650);
  };

  return (
    <section className="relative w-full bg-[#F8D7E8] text-[#1E0231] py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Eyebrow Header with 4-Point Stars */}
        <div className="flex items-center justify-center gap-2 mb-3 sm:mb-3.5">
          <span className="text-[11.5px] sm:text-[12.5px] md:text-[13px] font-semibold tracking-[0.24em] uppercase text-[#D233D5] select-none">
            ✦ &nbsp;JOIN OUR COMMUNITY&nbsp; ✦
          </span>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold text-[#140224] tracking-[-0.02em] mb-4 sm:mb-4.5">
          Join us!
        </h2>

        {/* Description Text */}
        <p className="max-w-[760px] text-center text-[14.5px] sm:text-[15.5px] md:text-[16px] leading-[1.65] text-[#5B4769] font-normal mb-7 sm:mb-8">
          When you sign up for our mailing list, you&apos;ll get access to
          Galexis&apos; blogs as soon as they are posted, and hear about online
          events with Galexis. You&apos;ll also receive two freebies. Your privacy
          is assured and we will not share your information with anyone beyond
          Ginger, Galexis, and Daniel.
        </p>

        {/* Free Gifts Info Card */}
        <div className="w-full max-w-[700px] bg-[#9900FF0D] sm:bg-[#9900FF0D] backdrop-blur-xs border border-[#9900FF40] rounded-[20px] p-6 sm:p-7 md:p-8 text-left shadow-[0_4px_24px_rgba(30,2,49,0.03)] mb-6 sm:mb-7 transition-all duration-300">
          <h3 className="text-[15px] sm:text-base font-semibold text-[#180426] mb-3.5 tracking-[-0.01em]">
            To sign up for our mail list and receive two free gifts:
          </h3>

          <ul className="flex flex-col space-y-3">
            {/* Gift Item 1 */}
            <li className="flex items-start sm:items-center gap-3 text-sm sm:text-[14.5px] md:text-[15px] text-[#6C6372] leading-snug">
              <span
                className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-sm mt-0.5 sm:mt-0"
                style={{
                  background:
                    "linear-gradient(90deg, #0700FF 0%, #7A00FF 30%, #9900FF 60%, #DCA7FF 100%)",
                }}
              >
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
              <span>
                The Love and Healing Seminar:{" "}
                <span className="italic font-normal">
                  &ldquo;Becoming the Luminous Human&rdquo;
                </span>
              </span>
            </li>

            {/* Gift Item 2 */}
            <li className="flex items-start sm:items-center gap-3 text-sm sm:text-[14.5px] md:text-[15px] text-[#6C6372] leading-snug">
              <span
                className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-sm mt-0.5 sm:mt-0"
                style={{
                  background:
                    "linear-gradient(90deg, #0700FF 0%, #7A00FF 30%, #9900FF 60%, #DCA7FF 100%)",
                }}
              >
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
              <span>
                A transcript of a Galexis talk:{" "}
                <span className="italic font-normal">
                  &ldquo;Your Destiny Starts Now&rdquo;
                </span>
              </span>
            </li>
          </ul>
        </div>

        {/* Email Subscription Form Row */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[700px] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5"
        >
          {/* Email Input Field */}
          <div className="relative flex-1">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full h-[52px] sm:h-[54px] px-6 bg-white text-[#180426] placeholder-[#9CA3AF] rounded-[14px] sm:rounded-[16px] border border-[#E8D4E4] shadow-[0_2px_10px_rgba(0,0,0,0.03)] text-sm sm:text-[15px] focus:outline-none focus:ring-2 focus:ring-[#9900FF]/40 focus:border-transparent transition-all"
            />
          </div>

          {/* Reusable Custom Gradient Button with Loop Flight */}
          <CustomButton
            type="submit"
            flying={isFlying}
            text={submitted ? "Thank you!" : "Sign up Here"}
            className="shrink-0"
          />
        </form>

        {/* Success message confirmation */}
        {submitted && (
          <p className="mt-3 text-xs sm:text-sm font-medium text-[#7a1bbd] animate-in fade-in duration-300">
            ✨ Welcome to our community! Please check your inbox for your free gifts.
          </p>
        )}
      </div>
    </section>
  );
}
