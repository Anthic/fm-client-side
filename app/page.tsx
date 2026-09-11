import Image from "next/image";
import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import SoulPathSection from "@/components/SoulPathSection";
import WelcomeVideoSection from "@/components/WelcomeVideoSection";
import CommunitySection from "@/components/CommunitySection";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Hero Section Container (Navbar + Banner) with reduced height matching client requirement */}
      <div className="relative w-full text-white flex flex-col min-h-[650px]">
        {/* Background Image covering Navbar and Banner */}
        <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
          <Image
            src="/images/banner.jpg"
            alt="Galaxy Cosmic Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top sm:object-center "
          />
          {/* Subtle gradient vignette to blend edges cleanly */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0d0418]/60" />
        </div>

        {/* Navbar sitting seamlessly on top of the shared background */}
        <Navbar />

        {/* Main Banner Hero Content */}
        <Banner />
      </div>

      {/* Main Page Sections */}
      <main className="flex-1 flex flex-col">
        {/* Section 2: Create a Magical Life with Galexis */}
        <SoulPathSection />

        {/* Section 3: Welcome Message Video from Ginger Metraux, Ph.D. */}
        <WelcomeVideoSection />

        {/* Section 4: Testimonials / What Our Clients Say Carousel */}
        <TestimonialSection />

        {/* Section 5: Join Our Community / Newsletter */}
        <CommunitySection />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}



