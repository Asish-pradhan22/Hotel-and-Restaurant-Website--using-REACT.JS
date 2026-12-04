import { ArrowRight } from "lucide-react";
import { Images } from "../assets/image";

export default function Hero() {
  return (
    <section className="relative h-[380px] w-full overflow-hidden">

      {/* Background Image */}
      <img
       src={Images.bg}
        alt="The Valley Hotel"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#071c19]/70 via-[#071c19]/30 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center !px-[200px]">

        {/* Text Content */}
        <div>

          {/* Heading */}
          <p className="!mb-3 text-[20px] font-bold text-white md:text-[40px]">
            Welcome to
          </p>

          <h1 className="font-serif text-[50px] font-bold leading-none text-white md:text-[70px]">
            The <span className="text-[#8bbd27]">Valley</span>
          </h1>

          {/* Description */}
          <p className="!mt-2 text-[14px] text-white md:text-[19px]">
            A peaceful escape where comfort meets nature.
          </p>

          {/* Buttons */}
          <div className="flex !py-5 items-center gap-3">

            {/* Explore Rooms */}
            <a
              href="#"
              className="flex !pb-1 h-[45px] w-[142px] items-center justify-center gap-2 rounded-full bg-[#176b20] text-[15px] font-semibold text-white transition hover:bg-[#278d32]"
            >
              Explore Rooms
              <ArrowRight size={16} />
            </a>

            {/* Book Your Stay */}
            <a
              href="#"
              className="flex h-[45px] w-[142px] items-center justify-center rounded-full border border-white text-[15px] font-semibold text-white transition hover:bg-white hover:text-black"
            >
              Book Your Stay
            </a>

          </div>
        </div>
      </div>

    </section>
  );
}