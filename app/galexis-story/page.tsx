"use client";

import React, { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface StoryPart {
  partNumber: number;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: (string | React.ReactNode)[];
}

const storyParts: StoryPart[] = [
  {
    partNumber: 1,
    title: "DECIDING TO CHANNEL",
    image: "/images/galex-story.png",
    imageAlt: "Deciding to Channel - River stream in lush forest",
    paragraphs: [
      "Daniel and I were both focused on our spiritual and emotional development for years, starting before we even met. We both were spiritual rebels and felt religious traditions to be too confining. We wanted a life with direct experience of divine energy and personal happiness, and we didn’t see that we could find it in an institution or hierarchy. So we began looking into channeled information.",
      "Daniel had found the channeled entity Lazaris shortly before we met, and we both started seriously studying with him in 1980. We signed up for private readings with Lazaris and asked many questions about our personal development. His answers were so enlightening that every couple of months, we’d fly out of Miami where we lived to a city in California for a weekend with him. There, we’d experience many enlightening personal and spiritual breakthroughs, and learn what I call the “map of the psyche.”",
      "While the readings we had with Lazaris were remote and via the phone, we also had readings with local channels in South Florida, such as Mataare. Talking to channeled beings and listening to them speak became natural and comfortable for us. However, in 1983, Shirley MacLaine’s “Out on a Limb” hit the best seller list and channeling became rather hip! By the late ‘80’s, hippies had turned en masse into New Agers and engendered a kind of spiritual, non-religious movement.",
      "Thus, channels began to be more popular. Soon, we found it not so easy to obtain a space in Lazaris’ or Mataare’s schedule. That’s when we realized that we were too dependent on outside input. Thus, we decided to become more emotionally and spiritually self-reliant. We would seek to get answers to our questions on our own. So we decided to practice our psychic abilities. One of us would try to tune in to our own spiritual helpers, guides, or personal intuition to receive answers to the questions the other one would ask on what we were curious about.",
      "I remember lying down and visualizing my guides and saying hello to them. Once I felt I was connected enough, Daniel asked me questions that could be answered by a yes or a no. When he asked his question, I looked to see if my guides were nodding their heads up and down for yes or left and right for no. I didn’t hear any answers at first, only visual cues. At other times, Daniel would lie down and I would ask him for answers. If you’ve ever done muscle testing (kinesiology), this is similar, but much, much slower!",
      "Although both of us could, with some patience, get yes and no answers, I began to “see” additional pictures and “hear” words and phrases. I was developing my psychic ability! As we continued to practice, I began to get more contextual information, such as conditions for the yes or no answers, or other side issues to consider. Sometimes the guides would show me the projected futures for Daniel or I regarding the different options we were considering. Daniel wasn’t getting this additional information, so naturally I became the person lying down every time!",
      "Over time, I received more and more complex interpretations of the answers. Although this was helpful in answering a few of our many questions, it didn't go deep enough. I noticed that if I had any issue, anxiety, or concern about the answer, or I thought it significant or important, I would have too much difficulty getting any information. Often, the information would be shallow, partial, distorted or inaccurate in some way. This, I realized, was my ego getting in the way of my receptivity.",
    ],
  },
  {
    partNumber: 2,
    title: "LEARNING TO CHANNEL",
    image: "/images/galex-story.png",
    imageAlt: "Learning to Channel - Mountain river and mossy rocks",
    paragraphs: [
      "In an effort to improve the depth and quality of the connection with my guides and the information I was receiving, I attended a class series in channeling on Miami Beach given by the renowned trance medium, Alexander Murray of New York City. What I had been doing, Alexander pointed out, was called mental channeling. He urged me and the other students to go farther and let spirit guides speak directly through us.",
      "To do that, we needed to connect with our “Gatekeeper,” a guide that made sure we were safe and kept the negative entities (astrals) out, as well as one who could provide some check on the negative ego. A gatekeeper is part of the Spiritualist tradition, and I’d known about it for decades. However, I didn’t know mine and at first wanted to stay a mental medium, or be a psychic only. But when he gave us the chance to be a direct channel in the last class of the series, I decided to let go of any resistance and allow myself to go for whatever happened.",
      "On that day, Alexander, channeling his gatekeeper, relaxed us and prepared us. Although I felt quiet within, I had chosen to allow this and was still a little nervous and excited. We went down, deeper into relaxation. Suddenly, a beam of light descended into my head and I felt a clear light vibration flowing through my brain, pure and clean. This was startling, but really cool. Then I heard a disembodied voice speaking, vibrating loudly inside this beam of light while my lips moved! It was mine, but not mine. The voice introduced itself as my gatekeeper, Irene. She offered to help me tune in, to bring others through to speak through me, and basically protect my energy field throughout the process.",
      "After the class, I kept practicing this direct channeling with Daniel. Irene would talk a little and then open up the floor for another spirit to speak. Several of the guides that Mataare had channeled for me began to visit our sessions and speak. Sun Bear, Lao Tsu, and Philos were what are called “Universal Guides” because they speak through many people around the world. These three had been my favorites at Mataare’s and now I began to feel their different presences and energies coming through me. Each one would move my body into a specific position and the volume and accent would be unique. For example, Sun Bear always started with a vigorous “Ho!” Other spirit friends and personal helpers for me (and also those who worked with Daniel) began to show up over the months. Sometimes Irene would have a lot to say, too before she’d give up the floor to another guide.",
      "Although each session was interesting, and I could bring through several guides in an evening, the experience was time consuming and tiring. That’s because, between each guide, I’d have to come back out of trance. Then I would have to start over and re-enter the trance state for the next one.",
      "Coming in and out was hard as I had to transition my attention out of and then back into myself through some vibrational levels. This exhausted me. Since I was already suffering from chronic fatigue at the time, I found myself reluctant to do sessions. Nevertheless, my ability as a channel grew and the information Daniel received became clearer and more precise. He felt the caring and loving energy of the guides more deeply.",
    ],
  },
  {
    partNumber: 3,
    title: "THE VOICE APPEARS",
    image: "/images/galex-strory 2.jpg",
    imageAlt: "The Voice Appears - Forest road pathway",
    paragraphs: [
      "We continued to visit with beings through other channels. I desired this, as the messages I channeled for my more important issues were still often sabotaged by my own ego concerns and distractions. However, in early August 1988, in a channeling with Mataare, he commented that there was someone who especially wanted to come through me and work with me. I was pleased and thought it was probably yet another friendly guide.",
      "But only a couple of weeks later, as I was channeling for Daniel, suddenly the energy within me became unusually still and profound. Slowly, a few words came through as a powerful presence emerged. The voice was deeper, more resonant and distinct from all the other guides. When Daniel asked, \"What is your name?\" The entity said, \"We are a group and we do not have a name.\"",
      "The group went on to say that they had decided amongst themselves to make it easier for me to channel. Instead of having to go back and forth for each one to speak and get so tired, they told Daniel “we will speak as One. We’ll all be here and instead of the channel leaving and returning, we’ll just ‘pass the microphone’ so to speak around between us and take turns speaking. That way, we can help the channel increase her energy rather than lose it.”",
      "By the next session, they still didn’t have a name, so Daniel decided to call them \"the Voice.\" Over time, the Voice revealed that their members were all of our favorite guides, plus others I had never channeled individually. And I was pleased to notice that I did gain a little energy each time I channeled. The Voice attuned my body to handle greater and greater frequencies, and I noticed a corresponding improvement in the depth of my trance as well as the quality of the information. The ego interference was greatly reduced as long as I was relaxed and staying out of the way.",
      "At first, Daniel could still perceive a difference in the accents, speaking styles, and body postures as one guide gave another one the \"microphone.\" All this felt strange to me, and I would sometimes tense up. Was all of this real? Can I trust what is happening? Can I truly allow more energy to go through me?",
      "The Voice calmed my fears. They suggested that I would feel more secure if they took on an accent that I couldn't imitate. Any accent would work, I knew, because I could never do accents. I was jealous of those people who could.",
      "So the Voice started speaking in an accent, not unlike the weird accents that other woo-woo channels used. This did convince me, because the vibration in my head would come into my tongue and position it in a way I never did. While I thought the accent was a bit hokey and sometimes still do, it worked to convince me that someone or something beyond my own self was at work. I was able to relax more with the channeling process and open up. Even now, as I go into trance, I can feel my mouth moving into its “Galexis” position so that their accent can come through.",
      "Still, I would tire out in between sessions, and then resist channeling the next time, even though I felt better afterward. Maybe I was like Edgar Cayce, who kept having all sorts of problems and issues when he didn’t do his readings. Was I being pushed into doing this somehow? Was this my destiny? I resisted. I didn’t want to channel. I wanted to be creative, to do music, art, and writing. I wanted Daniel to do the channeling instead. But I was too tired to create and it seemed that my creativity had been lost. It took all my energy just to do my minimal daily tasks.",
      "During this time period, my pain from fibromyalgia and my fatigue arising from poor sleep quality had taken their toll on me. Essentially, I could not work. My astrology practice and my nutritional MLM felt too demanding. But I wished to be productive. It was maddening to see week after week go by without having accomplished much of anything. But, I realized, I could channel. It required no effort from me. I just sat down and drifted off. And I could be glad that what I was doing was of service. Could there be an easier job for me?",
    ],
  },
  {
    partNumber: 4,
    title: "CHANNELING PUBLICLY: A NEW PHASE",
    image: "/images/galex-stroy 3.jpg",
    imageAlt: "Channeling Publicly - Sunlit path through forest",
    paragraphs: [
      "By early 1994, my resistance to channeling was more than counterbalanced by the information we were receiving. It had become so specific and transformational that both of us were experiencing exciting leaps of spiritual awareness and emotional healing. We then decided to share the Voice, partly because material this good would be helpful, a gift for other people, and partly because I was ready to do something useful with my life. After offering my channeling to friends upon occasion and receiving enthusiastic feedback, we decided to take the Voice public.",
      "On March 7th, 1994, I channeled the Voice publicly for the first time. Attending were some close friends we’d asked to come be with me. They were those I felt could be supportive, safe to be with, and if I did something stupid, they wouldn’t hold it against me. They could give me good feedback as all of them had attended Lazaris seminars or other channeled events.",
      "It was an odd thing being a channel, sitting with everyone’s eyes on me, and knowing that it was time for me to relax and mostly disappear. I didn’t know what odd things my body might be liable to do while I wasn’t paying attention. I certainly didn’t want to do all the head loop-de-loops that Esther Hicks did when she went into trance to bring forth Abraham, or some of the twitches and weird breathing other channels did before their entities came through.",
      "The event went well. I did no odd things with my body. so we scheduled another channeling, and then another. I felt comfortable enough to suggest that my friends might invite others to come. We opened up our house for a free channeling one night each week. Large crowds of people showed up, most of whom we didn’t know. They filled every chair and space in our living room, crowding together like sardines. The Voice would begin with a short talk and then answer questions from the group.",
      "I indeed made mistakes, or people asked questions that no answer came for. It was awkward, but hey, it was a free event, and most of the answers were really good. Over the following months, the quality of the information improved. I became more secure in being in trance in front of people and trusting the Voice to do what they had to do. The Voice explained themselves as a group that spoke as One, and although they had started out as a small core group of 7, they’d kept adding members, including several ascended masters and other indefinable trans-dimensional beings. People were fascinated.",
    ],
  },
  {
    partNumber: 5,
    title: "NAME THAT ENTITY!",
    image: "/images/galex-story 4.png",
    imageAlt: "Name That Entity - Lush Green Forest",
    paragraphs: [
      "After a couple of years of this “practice,” the Voice began speaking to a few private clients. The Voice must have felt their difficulty relating to a disembodied group, because they told us it was time for a name. “The Voice,\" they said, was too distant and remote.",
      "They did not immediately reveal a new name. They said they were working on it, but were hindered by the dilemma of choosing a gender orientation. They had males, females, and even some non-gender-specific beings in the group. So, in a sense of whimsy - after all, it’s not good to take life too seriously - Daniel and I decided to hold a \"Name That Entity\" contest.",
      "We told all our friends and clients that the best name would bring the winner a free private channeling. Several people submitted names, and we shared them with the Voice. Our favorite was “Luminon,” but Galexis nixed it as still too remote. But before the contest was over, the Voice spoke to me internally, while I was doing the laundry one afternoon. I heard distinctly the name \"Galexis.\"",
      "I guess the Voice had found a name that could not be pegged to either gender definitively. The question of gender has indefinitely remained for later determination. Many years later, we still call Galexis “they” because they have yet to decide upon a gender! However, they have told us that calling Galexis a “she” is okay, since the channel (me) is a she. A few clients do that today.",
      "From that point onward, Galexis was able to create and build a deeper connection with our private channeling clients. Many became the “friends of Galexis,” and some still are close to Galexis today. Galexis became warmer, closer, and more personal, developing beautiful and loving relationships with clients they call friends.",
    ],
  },
  {
    partNumber: 6,
    title: "WE AND GALEXIS GROW TOGETHER",
    image: "/images/galexs-story 5.png",
    imageAlt: "We and Galexis Grow Together - Sunlit Grove with Trees and Fence",
    paragraphs: [
      "As I have grown through the years, I’ve realized how any channel, especially one who doesn’t go completely under, is the “bottleneck” for the information. My focus has been to keep myself as ego-clear as I can, get out of the way as much as I can, and give Galexis free rein to love, touch, heal, and care for their friends.",
      "With this approach, Galexis has more fun, and I do too. My health began to improve slowly, with occasional dips into unpleasant valleys, but coming back up to always higher peaks. For that, I am immensely grateful.",
      "Galexis is still plural today, made up of many who speak as One. Galexis not only has what I’d call their essential seven-member group, but they also call in experts in various fields who tap my brain, memory, and Universal library better than I could do! Sometimes, Galexis numbers in the hundreds. That’s when they have what they call “parties,” where they join with the spirit helpers and higher aspects of those to whom they are speaking.",
      "Especially when I sit down in front of a larger group, I have felt the air thicken with spirit as so many eager beings show up, ready to love and play.",
      "I feel so fortunate, lucky, grateful, and amazed to be having this experience. My life is more and more magical and going beyond the limits of what I could have imagined only a few years ago. I go quickly and easily into trance now. I make some private requests of Galexis as part of my induction. One is that I receive a healing so that I have greater health with each channeling. Then Galexis takes over and my mouth contorts to speak with their pronunciation. After they say “farewell,” I come out of trance. My eyes open and I return feeling more alert and refreshed than before. Now I no longer have debilitating fatigue, and my health continues to improve with Galexis' help.",
      "In 2006, it seemed, that we were called to go further than before. At that time, Daniel and I were living in a beautiful home in Plantation, Florida. It was on an acre, filled with native plant areas and bird and butterfly gardens. Although we had thought that this was the oasis for our lives, a hurricane blew through and uprooted our magical Avocado tree and thus closed its Faerie portal. The message was, “You are done here.” Galexis said, “Your Destiny is calling.”",
      "So Daniel and I sold our house, put our stuff in storage, bought a big 5th Wheel RV, and purchased a huge truck to tow it. Then we hit the road. We traveled all over the USA, looking for wherever destiny called us. We followed our noses around the country twice, visiting powerful energy sites, bright and loving people, and giving Galexis workshops here and there.",
      (
        <span key="p-california">
          After two years, we realized that California was the place to be. The
          LA area had the best climate for us thin-blooded tropical Floridians.
          When we looked for a place to rent, magic opened up for us. We found a
          wondrous great white house on top of a mountain in Topanga, a charming
          ex-hippie community of boomers like ourselves. The house had great
          ocean and mountain views, and possibilities. In January of 2008, we
          moved from South Florida to California and moved in. For the story of
          our journey, along with pictures, see our personal website{" "}
          <Link
            href="https://www.giniel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#9900FF] transition-colors font-medium"
          >
            https://www.giniel.com
          </Link>
          .
        </span>
      ),
      (
        <span key="p-community-workshops">
          After a few years, we moved more into the city where we began giving
          workshops in our home as well as having community gatherings. We had all
          the resources to stage a sit-down dinner for 40 complete with plates
          and flatware! Galexis and I began writing together, putting together
          workshops that were like intensives, cramming them into a few hours
          each. We’d host local brilliant people for evenings we called “Genius
          nights.” Community began to develop. It was fun, enlightening, and
          expansive. Daniel’s healing business got established along with his free
          weekly Spiritual Healing Services that he continues to hold. People
          started experiencing greater and near miraculous healings, which are
          even getting greater to this day. (To enjoy the free healing, go to{" "}
          <Link
            href="http://Ihealyourpain.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#9900FF] transition-colors font-medium"
          >
            http://Ihealyourpain.com
          </Link>
          . Create an account, and you receive an email reminder the day before.
          As with the Galexis email list, we will not share your email with
          anyone else beyond me, Daniel, and Galexis).
        </span>
      ),
      "Most of the time in California, we were suffering locally from drought. We saw our landscape plants shrivel and die in the 115-degree temperatures that the San Fernando Valley enduring in the summer. I missed the humidity and the greenery of the Eastern coast of the US. So did Daniel. While I loved the Santa Monica mountains we lived upon, and the Pacific Ocean was wonderful, I wanted big trees, especially oaks, not coastal scrub. So we asked our Spiritual Team, our guides, to help us find the next place to live.",
      "It took two or three years, and in those years, came the Pandemic. Masked or isolated, we could have no gatherings, and our community fell apart. Many moved away. We stopped offering workshops, and researched the place to go.",
      "Then major magic happened. After living in Southern California for 13 years, we were guided to Gainesville, a small city, a college town for University of Florida, inland too, not on the coast, with weather much more like Georgia than the Miami tropical climate we had enjoyed. We knew no one there, but through one amazing synchronicity after another, we ended up in a beautiful spot, a large house on 5 acres of land, private and not far out of town, and mostly woods -lots of tall trees, pines, oaks, and gums. Lots of greenery and nature spirits too.",
      "For those of you who know astrology, this place is my “Neptune Line,” which is perfect for peace, channeling, creativity, and meditation. My consciousness is expanding beautifully along with all the downloads, and Galexis is growing in number and presence, to offer even more information from higher levels of consciousness than before.",
      "Galexis reaches out to you, inviting you to share this spiritual adventure with us. They lend us a hand to lift us through and above the impendences and challenges of becoming grander divine beings! And they can do this for you too. If you feel called, connect with us. The New World is taking shape. We know you want to participate in it, celebrate it, be all you can be. Galexis is sharing the keys needed to do just that. This is a most exciting time to be alive!",
      "And the story of Galexis continues…",
    ],
  },
];

function StoryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const pageParam = parseInt(searchParams.get("page") || "1", 10);
  const [currentPage, setCurrentPage] = useState<number>(
    isNaN(pageParam) || pageParam < 1 || pageParam > storyParts.length
      ? 1
      : pageParam
  );

  useEffect(() => {
    const validPage =
      isNaN(pageParam) || pageParam < 1 || pageParam > storyParts.length
        ? 1
        : pageParam;
    setCurrentPage(validPage);
  }, [pageParam]);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > storyParts.length) return;
    setCurrentPage(newPage);
    router.push(`/galexis-story?page=${newPage}`, { scroll: true });
  };

  const currentPart = storyParts[currentPage - 1] || storyParts[0];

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

        {/* Header Title: The Story of Galexis in Cooper Black */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            The Story of Galexis
          </h1>
        </div>
      </div>

      {/* Main Content Area (Clean White Background matching screenshot) */}
      <main className="flex-1 w-full bg-white text-[#444444] py-12 sm:py-16 md:py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[780px] mx-auto flex flex-col">
          {/* Section Heading */}
          <h2 className="text-2xl sm:text-[28px] md:text-[32px] font-bold text-[#1f0b35] text-center mb-8 sm:mb-10 tracking-tight uppercase">
            {currentPart.title}
          </h2>

          {/* Featured Landscape Image */}
          <div className="relative w-full aspect-[16/10] sm:aspect-[640/380] overflow-hidden rounded-[2px] shadow-sm border border-gray-200/60 mb-8 sm:mb-10 bg-[#f8f8f8]">
            <Image
              src={currentPart.image}
              alt={currentPart.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 780px"
              className="object-cover object-center"
            />
          </div>

          {/* Story Paragraphs */}
          <div className="flex flex-col space-y-5 sm:space-y-6 text-[14.5px] sm:text-[15px] md:text-[15.5px] leading-[1.7] text-[#444444]">
            {currentPart.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Pagination Navigation Controls */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-gray-200 flex items-center justify-between">
            {/* Prev Page Button */}
            {currentPage > 1 ? (
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded border border-purple-200 bg-purple-50/50 text-purple-900 text-sm font-medium hover:bg-purple-100 hover:border-purple-300 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Page
              </button>
            ) : (
              <div />
            )}

            {/* Page Number Indicators */}
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              {storyParts.map((part) => {
                const isActive = part.partNumber === currentPage;
                return (
                  <button
                    key={part.partNumber}
                    type="button"
                    onClick={() => handlePageChange(part.partNumber)}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-xs sm:text-sm font-medium transition-colors flex items-center justify-center ${
                      isActive
                        ? "bg-[#6A0DAD] text-white shadow-sm"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    aria-label={`Go to page ${part.partNumber}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {part.partNumber}
                  </button>
                );
              })}
            </div>

            {/* Next Page Button */}
            {currentPage < storyParts.length ? (
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded border border-purple-200 bg-purple-50/50 text-purple-900 text-sm font-medium hover:bg-purple-100 hover:border-purple-300 transition-colors"
              >
                Next Page
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default function GalexisStoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0d0418] flex items-center justify-center text-white">
          Loading Story of Galexis...
        </div>
      }
    >
      <StoryContent />
    </Suspense>
  );
}
