import Image from "next/image";
import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full  text-white flex flex-col overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Background Image covering both Navbar and Banner */}
      <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <Image
          src="/images/banner.jpg"
          alt="Galaxy Cosmic Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top sm:object-center"
        />
        {/* Subtle gradient vignette to blend edges cleanly */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0d0418]/60" />
      </div>

      {/* Navbar sitting seamlessly on top of the shared background */}
      <Navbar />

      {/* Main Banner Hero Content */}
      <main className="flex-1 flex flex-col">
        <Banner />
      </main>
    </div>
  );
}
