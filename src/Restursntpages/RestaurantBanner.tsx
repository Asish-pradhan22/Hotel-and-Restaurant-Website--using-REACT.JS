import { ArrowRight, Utensils} from "lucide-react";
import {Images} from "../assets/image";

export default function RestaurantBanner() {
  return (
    <section className="relative h-[255px] w-full overflow-hidden">

      {/* Background Image */}
      <img
        src={Images.Restaurantbanner}
        alt="The Valley Restaurant"
        className="absolute inset-0 h-full w-full  object-cover object-center"
      />

      {/* Green Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#063b27]\20 via-[#063b27]/10 via-[38%] to-transparent"></div>

      

      {/* Text Content */}
      <div className="relative z-10 flex h-full items-center !px-[125px]">
        <div className="flex w-[470px] flex-col items-center text-center">

          {/* Top Icon and Lines */}
          <div className="!mb-1 flex items-center gap-3">
            <span className="h-[2px] w-[55px] bg-[#edc568]"></span>

            <Utensils
              size={28}
              className="fill-white text-white"
            />

            <span className="h-[2px] w-[55px] bg-[#edc568]"></span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-[52px] font-bold leading-[1.1] text-white">
            Our <span className="text-[#edc568]">Restaurant</span>
          </h1>

          {/* Sub Heading */}
          <h2 className="!mt-1 font-serif text-[21px] font-bold text-white">
            Delicious Food, Great Mood
          </h2>

          {/* Description */}
          <p className="!mt-2 text-[14px] leading-[20px] text-white">
            Enjoy a delightful dining experience with a variety
            <br />
            of cuisines prepared with fresh ingredients.
          </p>

          {/* Explore Menu Button */}
          <a
            href="#menu"
            className="!mt-3 flex h-[35px] w-[155px] items-center justify-center gap-2 rounded-full bg-[#edc568] text-[13px] font-bold text-[#063b27] transition hover:bg-white"
          >
            Explore Menu
            <ArrowRight size={16} />
          </a>

        </div>
      </div>

      {/* Bottom Curved White Shape */}
      <svg
        className="absolute bottom-0 left-0 h-[20px] w-full"
        viewBox="0 0 1536 24"
        preserveAspectRatio="none"
      >
        <path
          d="M0 5 C180 28 340 24 500 10 C700 -5 850 5 1050 15 C1240 25 1400 20 1536 0 L1536 24 L0 24 Z"
          fill="white"
        />
      </svg>

    </section>
  );
}