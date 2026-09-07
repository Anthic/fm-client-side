"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Mail, User } from "lucide-react";
import CustomButton from "./CustomButton";

function FreeGiftFormContent() {
  const searchParams = useSearchParams();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <div className="w-full max-w-[620px] mx-auto mt-10 p-8 sm:p-10 bg-gradient-to-b from-[#FAF5FF] to-[#F3E8FF] border-2 border-[#C084FC]/50 rounded-2xl shadow-[0_12px_40px_rgba(147,51,234,0.12)] text-center animate-in fade-in zoom-in-95 duration-500">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-tr from-[#7E22CE] to-[#A855F7] flex items-center justify-center text-white shadow-[0_4px_16px_rgba(147,51,234,0.35)]">
          <Check className="w-7 h-7 stroke-[3]" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-[#1F0733] mb-3">
          Welcome, {firstName}!
        </h3>
        <p className="text-[15px] sm:text-[16px] text-[#4C1D95] font-medium leading-relaxed max-w-[480px] mx-auto mb-4">
          You have successfully registered to receive your two free gifts.
        </p>
        <p className="text-sm text-[#6B21A8]/80 leading-relaxed max-w-[460px] mx-auto">
          Please check your inbox at <span className="font-semibold text-[#581C87]">{email}</span> for your seminar download &ldquo;The Luminous Human&rdquo; and the transcript of &ldquo;Your Destiny Starts Now&rdquo;.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[620px] mx-auto mt-10 p-6 sm:p-9 bg-white/90 border border-[#E9D5FF] rounded-2xl sm:rounded-3xl shadow-[0_8px_32px_rgba(109,40,217,0.08)] backdrop-blur-sm text-left">

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* First Name Field */}
          <div>
            <label
              htmlFor="firstName"
              className="block text-xs sm:text-[13px] font-semibold text-[#374151] mb-1.5"
            >
              First Name <span className="text-purple-600">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <User className="w-4 h-4" />
              </div>
              <input
                id="firstName"
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="w-full h-12 pl-10 pr-4 bg-[#FDFBFE] text-[#180426] placeholder-[#9CA3AF] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#9333EA]/40 focus:border-transparent text-sm transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Last Name Field */}
          <div>
            <label
              htmlFor="lastName"
              className="block text-xs sm:text-[13px] font-semibold text-[#374151] mb-1.5"
            >
              Last Name <span className="text-purple-600">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <User className="w-4 h-4" />
              </div>
              <input
                id="lastName"
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className="w-full h-12 pl-10 pr-4 bg-[#FDFBFE] text-[#180426] placeholder-[#9CA3AF] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#9333EA]/40 focus:border-transparent text-sm transition-all shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Email Address Field */}
        <div>
          <label
            htmlFor="giftEmail"
            className="block text-xs sm:text-[13px] font-semibold text-[#374151] mb-1.5"
          >
            Email Address <span className="text-purple-600">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              id="giftEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-12 pl-10 pr-4 bg-[#FDFBFE] text-[#180426] placeholder-[#9CA3AF] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#9333EA]/40 focus:border-transparent text-sm transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex justify-center">
          <CustomButton
            type="submit"
            text={isSubmitting ? "Submitting..." : "Sign up for Free Gifts"}
            className="w-full sm:w-auto min-w-[220px] justify-center"
          />
        </div>
      </form>
    </div>
  );
}

export default function FreeGiftForm() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[620px] mx-auto mt-10 h-64 bg-gray-50 rounded-2xl animate-pulse" />
      }
    >
      <FreeGiftFormContent />
    </Suspense>
  );
}
