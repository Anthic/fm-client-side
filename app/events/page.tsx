"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  X,
  ExternalLink,
  Check,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface PastEvent {
  id: string;
  month: string;
  day: string;
  year: string;
  dateStr: string;
  timeStr: string;
  title: string;
  excerpt: string;
  fullDescription: string;
}

const pastEvents: PastEvent[] = [
  {
    id: "ask-galexis-2021",
    month: "JUN",
    day: "6",
    year: "2021",
    dateStr: "June 6, 2021",
    timeStr: "3:00 pm - 5:30 pm",
    title: "Ask Galexis",
    excerpt:
      "June 6th, 2021, from 3:00 PM – 5:30 PM Pacific Time. Ask Galexis A Q&A with Galexis Curious? Want to know more about what's going on in the world? In your life? Where we are all heading? Practical magic? Healing relationships, money, and health issues? Exploring Esoteric mysteries? Galexis has some perspectives and answers to ...",
    fullDescription:
      "Join us for an expansive live Q&A session with Galexis. Explore global shifts, esoteric mysteries, and practical magic to elevate your daily reality. Galexis addresses questions submitted by attendees regarding personal transformation, overcoming fear, navigating energetic changes, and grounding into divine alignment.",
  },
  {
    id: "healing-the-destructive-ego-2021",
    month: "MAR",
    day: "28",
    year: "2021",
    dateStr: "March 28, 2021",
    timeStr: "2:00 pm - 6:30 pm",
    title: "Healing the Destructive Ego",
    excerpt:
      "March 28th, 2021, Live online from 2 PM to 6:30 PM Pacific Time. Healing the Destructive Ego Becoming your Authentic Self Are you comfortable being visible? Do you take things personally? Try to not offend anyone? Feel you can't speak your mind freely without triggering rejection? If any of these sound familiar, you have a ...",
    fullDescription:
      "Live online channeled masterclass. Galexis guides you through recognizing and dismantling destructive ego structures. Learn to separate your true essence from fear-based conditioning, cultivate authentic self-expression, and experience unconditional safety in your Divine Core.",
  },
];

type CalendarView = "list" | "month" | "day";

export default function EventsPage() {
  const [currentView, setCurrentView] = useState<CalendarView>("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<PastEvent | null>(null);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(7); // August (0-indexed)
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentDay, setCurrentDay] = useState(4);

  const months = [
    "JANUARY",
    "FEBRUARY",
    "MARCH",
    "APRIL",
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER",
    "OCTOBER",
    "NOVEMBER",
    "DECEMBER",
  ];

  // Month grid matching screenshot 2 (August 2026 grid layout)
  const monthGridDays = [
    // Row 1: July 27 - Aug 2
    { day: 27, isCurrentMonth: false },
    { day: 28, isCurrentMonth: false },
    { day: 29, isCurrentMonth: false },
    { day: 30, isCurrentMonth: false },
    { day: 31, isCurrentMonth: false },
    { day: 1, isCurrentMonth: true },
    { day: 2, isCurrentMonth: true },
    // Row 2: Aug 3 - Aug 9
    { day: 3, isCurrentMonth: true },
    { day: 4, isCurrentMonth: true },
    { day: 5, isCurrentMonth: true },
    { day: 6, isCurrentMonth: true },
    { day: 7, isCurrentMonth: true },
    { day: 8, isCurrentMonth: true },
    { day: 9, isCurrentMonth: true },
    // Row 3: Aug 10 - Aug 16
    { day: 10, isCurrentMonth: true },
    { day: 11, isCurrentMonth: true },
    { day: 12, isCurrentMonth: true },
    { day: 13, isCurrentMonth: true },
    { day: 14, isCurrentMonth: true },
    { day: 15, isCurrentMonth: true },
    { day: 16, isCurrentMonth: true },
    // Row 4: Aug 17 - Aug 23
    { day: 17, isCurrentMonth: true },
    { day: 18, isCurrentMonth: true },
    { day: 19, isCurrentMonth: true },
    { day: 20, isCurrentMonth: true },
    { day: 21, isCurrentMonth: true },
    { day: 22, isCurrentMonth: true },
    { day: 23, isCurrentMonth: true },
    // Row 5: Aug 24 - Aug 30
    { day: 24, isCurrentMonth: true },
    { day: 25, isCurrentMonth: true },
    { day: 26, isCurrentMonth: true },
    { day: 27, isCurrentMonth: true },
    { day: 28, isCurrentMonth: true },
    { day: 29, isCurrentMonth: true },
    { day: 30, isCurrentMonth: true },
    // Row 6: Aug 31 - Sep 6
    { day: 31, isCurrentMonth: true },
    { day: 1, isCurrentMonth: false },
    { day: 2, isCurrentMonth: false },
    { day: 3, isCurrentMonth: false },
    { day: 4, isCurrentMonth: false },
    { day: 5, isCurrentMonth: false },
    { day: 6, isCurrentMonth: false },
  ];

  const filteredPastEvents = pastEvents.filter(
    (e) =>
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-white overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Hero Header Section with Cosmic Nebula Galaxy Background */}
      <div className="relative w-full text-white flex flex-col z-30 bg-[#0d0418]">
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

        {/* Title: EVENTS in Cooper Black font */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[50px] font-bold tracking-[0.03em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] font-cooper select-none uppercase">
            EVENTS
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-8 sm:py-12 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1020px] mx-auto flex flex-col">
          {/* Top Search & Filter Bar */}
          <div className="w-full border border-gray-200/90 rounded-md p-2.5 sm:p-3 bg-white flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 shadow-sm">
            {/* Search Input & Button */}
            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search for events"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded"
                />
              </div>
              <button
                type="button"
                className="bg-[#0000EE] hover:bg-[#0000C8] text-white text-xs sm:text-[13px] font-bold uppercase tracking-wider px-5 sm:px-6 py-2 rounded transition-colors whitespace-nowrap"
              >
                FIND EVENTS
              </button>
            </div>

            {/* View Switcher: List | Month | Day */}
            <div className="flex items-center justify-end gap-4 text-xs sm:text-sm font-medium pr-2">
              <button
                type="button"
                onClick={() => setCurrentView("list")}
                className={`pb-1 transition-all ${
                  currentView === "list"
                    ? "text-black font-bold border-b-2 border-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                List
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("month")}
                className={`pb-1 transition-all ${
                  currentView === "month"
                    ? "text-black font-bold border-b-2 border-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                Month
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("day")}
                className={`pb-1 transition-all ${
                  currentView === "day"
                    ? "text-black font-bold border-b-2 border-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                Day
              </button>
            </div>
          </div>

          {/* Navigation Controls Row */}
          <div className="mt-5 mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Previous / Next Arrows */}
              <button
                type="button"
                onClick={() => {
                  if (currentView === "day") setCurrentDay((d) => Math.max(1, d - 1));
                  else if (currentView === "month")
                    setCurrentMonthIndex((m) => (m === 0 ? 11 : m - 1));
                }}
                className="p-1.5 text-gray-500 hover:text-black transition-colors rounded hover:bg-gray-100"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (currentView === "day") setCurrentDay((d) => Math.min(31, d + 1));
                  else if (currentView === "month")
                    setCurrentMonthIndex((m) => (m === 11 ? 0 : m + 1));
                }}
                className="p-1.5 text-gray-500 hover:text-black transition-colors rounded hover:bg-gray-100"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* View-Specific Reset Pill Button */}
              {currentView === "month" ? (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentMonthIndex(7);
                    setCurrentYear(2026);
                  }}
                  className="border border-gray-300 rounded px-2.5 py-1 text-xs text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  This Month
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentDay(4);
                    setCurrentMonthIndex(7);
                  }}
                  className="border border-gray-300 rounded px-2.5 py-1 text-xs text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Today
                </button>
              )}

              {/* View-Specific Title Indicator */}
              <div className="flex items-center gap-1 font-bold text-xs sm:text-sm text-gray-900 uppercase cursor-pointer hover:text-purple-600 transition-colors">
                {currentView === "list" && <span>UPCOMING</span>}
                {currentView === "month" && (
                  <span>
                    {months[currentMonthIndex]} {currentYear.toString().slice(-2)}
                  </span>
                )}
                {currentView === "day" && (
                  <span>
                    {months[currentMonthIndex]} {currentDay}, {currentYear}
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
            </div>
          </div>

          {/* Gray Notice Banner: THERE ARE NO UPCOMING EVENTS */}
          <div className="w-full bg-[#f4f4f4] rounded py-3.5 px-4 text-center">
            <p className="text-xs sm:text-[13px] font-medium text-[#444444] uppercase tracking-wider">
              THERE ARE NO UPCOMING EVENTS
            </p>
          </div>

          {/* ========================================================================= */}
          {/* VIEW 1: LIST VIEW (Matching Screenshot 1)                                */}
          {/* ========================================================================= */}
          {currentView === "list" && (
            <div className="mt-10 flex flex-col">
              <h2 className="text-2xl sm:text-[26px] font-bold text-gray-900 mb-8">
                Latest Past Events
              </h2>

              <div className="flex flex-col space-y-10 sm:space-y-12">
                {filteredPastEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8 pb-8 border-b border-gray-100 last:border-b-0"
                  >
                    {/* Left Date Badge */}
                    <div className="flex flex-col items-center justify-start text-center min-w-[50px] shrink-0 pt-0.5">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                        {event.month}
                      </span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-none my-0.5">
                        {event.day}
                      </span>
                      <span className="text-[11px] font-medium text-gray-400">
                        {event.year}
                      </span>
                    </div>

                    {/* Right Event Info */}
                    <div className="flex-1 flex flex-col">
                      <p className="text-xs sm:text-sm text-gray-500 font-medium">
                        {event.dateStr} - {event.timeStr}
                      </p>
                      <h3
                        onClick={() => setSelectedEvent(event)}
                        className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 cursor-pointer hover:text-[#5B00FF] transition-colors leading-snug"
                      >
                        {event.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-2.5">
                        {event.excerpt}{" "}
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          className="font-bold text-black uppercase text-xs tracking-wider hover:text-[#5B00FF] transition-colors inline-block"
                        >
                          CONTINUE READING
                        </button>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW 2: MONTH VIEW (Matching Screenshot 2)                               */}
          {/* ========================================================================= */}
          {currentView === "month" && (
            <div className="mt-8 flex flex-col">
              {/* Calendar Days Header */}
              <div className="grid grid-cols-7 text-xs text-gray-500 font-medium pb-2 border-b border-gray-200">
                <div className="pl-1">Mon</div>
                <div className="pl-1">Tue</div>
                <div className="pl-1">Wed</div>
                <div className="pl-1">Thu</div>
                <div className="pl-1">Fri</div>
                <div className="pl-1">Sat</div>
                <div className="pl-1">Sun</div>
              </div>

              {/* Calendar Month Grid */}
              <div className="grid grid-cols-7 border-t border-l border-gray-200">
                {monthGridDays.map((cell, idx) => (
                  <div
                    key={idx}
                    className="min-h-[85px] sm:min-h-[110px] md:min-h-[125px] border-r border-b border-gray-200 p-2 sm:p-2.5 flex flex-col justify-start hover:bg-purple-50/20 transition-colors"
                  >
                    <span
                      className={`text-xs sm:text-sm font-bold ${
                        cell.isCurrentMonth
                          ? "text-gray-900"
                          : "text-gray-400 font-normal"
                      }`}
                    >
                      {cell.day}
                    </span>
                  </div>
                ))}
              </div>

              {/* Subscribe to Calendar Button at Bottom Right (matching screenshot without dropdown list) */}
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  className="border border-[#0000EE] text-[#0000EE] hover:bg-blue-50 font-bold text-xs px-4 py-2 rounded uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <span>SUBSCRIBE TO CALENDAR</span>
                  <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW 3: DAY VIEW (Matching Screenshot 3)                                 */}
          {/* ========================================================================= */}
          {currentView === "day" && (
            <div className="mt-8 flex flex-col">
              <hr className="border-t border-gray-200 mb-6" />

              {/* Previous Day & Next Day Navigation */}
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => setCurrentDay((d) => Math.max(1, d - 1))}
                  className="flex items-center gap-1 text-gray-700 hover:text-black font-medium transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Day</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentDay((d) => Math.min(31, d + 1))}
                  className="flex items-center gap-1 text-gray-400 font-medium cursor-pointer hover:text-gray-600 transition-colors uppercase"
                >
                  <span>NEXT DAY</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Subscribe to Calendar Button at Bottom Right (matching screenshot without dropdown list) */}
              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  className="border border-[#0000EE] text-[#0000EE] hover:bg-blue-50 font-bold text-xs px-4 py-2 rounded uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <span>SUBSCRIBE TO CALENDAR</span>
                  <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Interactive Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-100 flex flex-col">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-semibold text-purple-600 uppercase tracking-widest mb-1">
              {selectedEvent.month} {selectedEvent.day}, {selectedEvent.year}
            </span>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 leading-snug">
              {selectedEvent.title}
            </h3>

            <div className="flex items-center gap-4 py-2.5 border-y border-gray-100 text-xs sm:text-sm text-gray-600 mb-4">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-purple-600" />
                {selectedEvent.timeStr}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-purple-600" />
                Live Online via Zoom
              </span>
            </div>

            <p className="text-sm leading-relaxed text-gray-700 mb-6">
              {selectedEvent.fullDescription}
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
              >
                Close
              </button>
              <Link
                href="/contact"
                onClick={() => setSelectedEvent(null)}
                className="bg-gradient-to-r from-[#5B00FF] to-[#A855F7] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Inquire Recordings
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
