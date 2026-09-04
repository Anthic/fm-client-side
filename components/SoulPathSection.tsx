
import Image from "next/image";

export default function SoulPathSection() {
  return (
    <section className="relative w-full bg-[#F8D5E5] text-[#200833] pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-10 sm:pb-14 md:pb-16 px-4 sm:px-6 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 md:gap-12 lg:gap-14 xl:gap-16 items-center">
          {/* Left Column: Cosmic Alignment Artwork */}
          <div className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] lg:max-w-none aspect-[1306/1204] rounded-2xl md:rounded-[22px] overflow-hidden shadow-[0_10px_35px_rgba(32,8,51,0.18)] bg-[#1a082b] transition-transform duration-500 hover:scale-[1.015]">
              <Image
                src="/images/homepagesection2.png"
                alt="Create a Magical Life with Galexis - Cosmic Alignment"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 520px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Section Content */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center text-left max-w-2xl lg:max-w-none">
            {/* Main Section Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px] font-bold text-[#200833] leading-[1.18] tracking-[-0.015em] mb-6 sm:mb-7">
              Create a Magical Life with Galexis in Alignment with your Unique Soul Path
            </h2>

            {/* Description Paragraphs */}
            <div className="flex flex-col gap-5 sm:gap-6 text-[15px] sm:text-[15.5px] md:text-[16px] lg:text-[16.5px] leading-[1.72] text-[#5e4b6d] font-normal">
              <p>
                Galexis is a group of multi-dimensional non-physical beings who
                speak as One through the channel Ginger Chalford Metraux, Ph.D.
                They offer you the vital information, understandings, and
                revelations you can use to manage your mundane concerns as well as
                apply your expanded spiritual and dimensional self-awareness. As a
                loving friend, they provide you with the practical tools of
                Self-Knowing so you can consciously apply your truth and
                authenticity into all that you do and are.
              </p>

              <p>
                Whether you are a beginner or advanced metaphysician, you can
                use Galexis&apos; wisdom to go further, to become more, and
                ascend to the next level of conscious awareness, freedom, and
                power.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
