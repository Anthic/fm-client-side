"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, X, Sparkles, Headphones, Heart, Maximize2, Settings } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface BlogPost {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  type: "audio" | "video";
  paragraphs: string[];
  image: string;
  duration: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "audio-blog-march-2026",
    title: "Audio blog March 2026",
    date: "March 2026",
    type: "audio",
    paragraphs: [
      "Galexis delivers an in-depth look at 2026's energies and opportunities for consciousness expansion that can lift you above the chaos of destructive change.",
      "This year, your relationship to time can shift from limiting 3D to 4D freedom. The key is your Self, your authentic divine Self. Manifest with more ease than before, and leverage yourself into a more empowered, free, and love-filled life.",
    ],
    image: "/images/b-1.png",
    duration: "24:18",
  },
  {
    id: "the-good-news",
    title: "The Good News",
    date: "February 2026",
    type: "audio",
    paragraphs: [
      "A great reality shift has occurred in the past few weeks that is aligning us to a more beautiful future.",
      "Galexis explains the great shift and discusses how to recognize and respond to the new vibratory frequency you have come to, what the upgrades and downloads have done, and what's ahead.",
    ],
    image: "/images/b-2.png",
    duration: "31:45",
  },
  {
    id: "audio-blog-april-2025",
    title: "Audio Blog April 2025",
    date: "April 2025",
    type: "audio",
    paragraphs: [
      "Galexis details how to take advantage of the amplification power of the Portal now open that can ensure you are vibrationally aligned to and moving towards your beautiful Dream Future.",
      "It’s a great opportunity to initiate a momentum towards your healthy and happy future that can unfold throughout this pivotal year and for years to come.",
    ],
    image: "/images/b-3.png",
    duration: "28:30",
  },
  {
    id: "video-blog-march-2023",
    title: "Video Blog March 2023",
    subtitle: "Receiving Love",
    date: "March 2023",
    type: "video",
    paragraphs: [
      "Open up your channels to receiving from the Divine. Galexis takes you through a visualization on how to amplify love, healing, and magic in your life.",
    ],
    image: "/images/aboutVideo.png",
    duration: "18:42",
  },
];

export default function BlogPage() {
  const [playingPost, setPlayingPost] = useState<BlogPost | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(35);
  const [activeVideoModal, setActiveVideoModal] = useState<BlogPost | null>(null);

  const handleTogglePlay = (post: BlogPost) => {
    if (post.type === "video") {
      setActiveVideoModal(post);
      return;
    }

    if (playingPost?.id === post.id) {
      setIsPlaying(!isPlaying);
    } else {
      setPlayingPost(post);
      setIsPlaying(true);
      setPlaybackProgress(15);
    }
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

        {/* Header Title: BLOG in Cooper Black font */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[50px] font-bold tracking-[0.03em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] font-cooper select-none uppercase">
            BLOG
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[780px] mx-auto flex flex-col space-y-12 sm:space-y-16">
          {blogPosts.map((post) => (
            <React.Fragment key={post.id}>
              {/* Blog Post Item */}
              <article className="flex flex-col items-center text-center">
                {/* Post Title */}
                <h2 className="text-2xl sm:text-[28px] md:text-[30px] font-bold text-gray-900 leading-snug">
                  {post.title}
                </h2>

                {/* Optional Subtitle */}
                {post.subtitle && (
                  <p className="italic text-gray-500 text-sm sm:text-base font-medium mt-1">
                    {post.subtitle}
                  </p>
                )}

                {/* Post Paragraphs */}
                <div className="mt-3.5 mb-7 space-y-3 max-w-[720px] text-xs sm:text-[13.5px] md:text-[14px] text-gray-600 leading-[1.7] font-normal">
                  {post.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Featured Audio/Video Media Container */}
                {post.type === "video" ? (
                  /* Video Post Player Presentation (Matching Screenshot 2) */
                  <div
                    onClick={() => setActiveVideoModal(post)}
                    className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] group bg-white cursor-pointer border border-gray-100"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 800px) 100vw, 780px"
                      className="object-contain group-hover:scale-101 transition-transform duration-500"
                    />

                    {/* Top Right Heart Icon matching screenshot */}
                    <div className="absolute top-4 right-4 w-7 h-7 rounded-md bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-colors">
                      <Heart className="w-3.5 h-3.5" />
                    </div>
                  </div>
                ) : (
                  /* Audio Post Player Presentation */
                  <div className="relative w-full aspect-[800/530] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] group bg-black">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 800px) 100vw, 780px"
                      className="object-cover group-hover:scale-102 transition-transform duration-500"
                    />

                    {/* Dark subtle overlay on hover */}
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-300" />

                    {/* Center Soft Lilac Play Button (Matching Screenshots) */}
                    <button
                      type="button"
                      onClick={() => handleTogglePlay(post)}
                      aria-label={`Play ${post.title}`}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/75 hover:bg-white/95 backdrop-blur-md flex items-center justify-center text-[#9900FF] shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:scale-110 active:scale-95 transition-all duration-300 z-10"
                    >
                      {playingPost?.id === post.id && isPlaying ? (
                        <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-current text-[#7A00FF]" />
                      ) : (
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current translate-x-0.5 text-[#E6B8FF]" />
                      )}
                    </button>

                    {/* Corner Accent Badge */}
                    <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full border-2 border-pink-400/80 bg-black/30 backdrop-blur-sm flex items-center justify-center text-pink-300 pointer-events-none">
                      <Play className="w-5 h-5 fill-current" />
                    </div>
                  </div>
                )}
              </article>

              {/* Signature Vibrant Blue-to-Purple Glowing Gradient Divider (Matching Screenshots) */}
              <div className="w-full py-2 flex items-center justify-center">
                <div className="h-[4.5px] w-full rounded-full bg-gradient-to-r from-[#0700FF] via-[#7A00FF] to-[#DCA7FF] shadow-[0_2px_12px_rgba(122,0,255,0.45)]" />
              </div>
            </React.Fragment>
          ))}
        </div>
      </main>

      {/* Interactive Video Player Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-[#0f041d] border border-purple-500/50 rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col">
            <button
              onClick={() => setActiveVideoModal(null)}
              className="absolute top-4 right-4 text-gray-300 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors z-20"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              {activeVideoModal.title}
            </h3>
            {activeVideoModal.subtitle && (
              <p className="text-sm italic text-purple-300 mb-4">
                {activeVideoModal.subtitle}
              </p>
            )}

            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <Image
                src={activeVideoModal.image}
                alt={activeVideoModal.title}
                fill
                className="object-contain"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                  <Play className="w-8 h-8 fill-current translate-x-0.5" />
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-purple-200/90 mt-4 leading-relaxed">
              {activeVideoModal.paragraphs[0]}
            </p>
          </div>
        </div>
      )}

      {/* Floating Audio Player Bar when an Audio Blog is Playing */}
      {playingPost && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-xl bg-[#140224]/95 text-white border border-[#9900FF]/60 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-[0_12px_40px_rgba(153,0,255,0.35)] animate-in fade-in slide-in-from-bottom-6 duration-300 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#5B00FF] to-[#A855F7] flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-purple-300 font-medium">Now Playing</p>
                <h4 className="text-sm font-bold truncate text-white">
                  {playingPost.title}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-9 h-9 rounded-full bg-white text-purple-900 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current translate-x-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setPlayingPost(null);
                  setIsPlaying(false);
                }}
                className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close player"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress Timeline */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-purple-300 font-mono">
              {isPlaying ? "08:14" : "00:00"}
            </span>
            <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden relative cursor-pointer">
              <div
                className="h-full bg-gradient-to-r from-[#0700FF] via-[#7A00FF] to-[#DCA7FF] rounded-full transition-all duration-300"
                style={{ width: `${playbackProgress}%` }}
              />
            </div>
            <span className="text-[11px] text-purple-300 font-mono">
              {playingPost.duration}
            </span>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
