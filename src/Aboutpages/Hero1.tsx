import {Images} from "../assets/image";
import { ArrowRight} from "lucide-react";

export default function Hero1() {
  return (
    <section className="relative  w-full overflow-hidden bg-[#fffdf2] bg-gradient-to-r from-[#063b27]/100 via-[#063b27]/70 to-transparent">

    
      {/* Main Container */}
      <div className="relative flex min-h-[430px] items-center">

        {/* Left Content */}
        <div className="relative z-10 w-full !px-[125px]  md:w-[55%] !md:pl-[100px] !md:pr-8 !lg:pl-[125px]">

          {/* About Us Heading */}
          <div className="!mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] flex-1 bg-[#d6a526]"></span>

            <div className="rounded-full bg-[#063b27] !px-10  font-serif text-2xl italic text-white">
              About Us
            </div>

            <span className="h-[3px] flex-1 bg-[#d6a526]"></span>

          </div>

          {/* Hotel Name */}
          <h1 className="text-center font-serif text-4xl font-bold italic leading-tight md:text-6xl lg:text-6xl">

            <span className="text-white">
              The
            </span>{" "}

            <span className="text-[#d6a526]">
              Valley
            </span>

          </h1>

          {/* Leaf Icon */}
          <div className="my-3 flex items-center justify-center gap-3">

            <div className="h-[2px] w-12 bg-[#d6a526]"></div>

            <span className="font-serif text-3xl font-bold italic text-white">
              Hotel and Restaurant
            </span>

            <div className="h-[2px] w-12 bg-[#d6a526]"></div>

          </div>

          {/* Description */}
          <p className="!mt-5 text-center text-base leading-8 text-white md:text-lg">

            Welcome to The Valley Hotel and Restaurant, where comfort
            meets elegance. We offer luxurious stays, delicious cuisine,
            and warm hospitality to make your experience truly special.

          </p>

          {/* Learn More Button */}
          <div className="!mt-8 flex justify-center">

            <button className="flex items-center gap-4 rounded-full border-2 border-[#d6a526] bg-[#063b27] !px-6 !py-2 text-lg text-white shadow-lg transition hover:bg-[#edc568] hover:text-[#063b27]">

              Learn More

              <ArrowRight className="h-6 w-6" />

            </button>

          </div>

        </div>

        {/* Right Hotel Image */}
        <div className="absolute right-0 top-0 hidden h-full w-[52%] overflow-hidden rounded-l-[48%] border-l-[8px] border-[#d6a526] md:block">

          <img
            src={Images.bg}
            alt="The Valley Hotel and Restaurant"
            className="h-full w-full object-cover"
          />

        </div>

      </div>

    </section>
  );
}