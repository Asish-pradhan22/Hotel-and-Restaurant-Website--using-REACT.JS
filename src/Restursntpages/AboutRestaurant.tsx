import {
  ChefHat,
  ConciergeBell,
  Users,
  CheckCircle,
} from "lucide-react";

import {Images} from "../assets/image";

const features = [
  {
    name: "Expert Chefs",
    icon: ChefHat,
  },
  {
    name: "Special Menu",
    icon: ConciergeBell,
  },
  {
    name: "Family Friendly",
    icon: Users,
  },
];

const highlights = [
  "Fresh Ingredients",
  "Hygienic Food",
  "Relaxing Ambience",
];

export default function AboutRestaurant() {
  return (
    <section className="relative w-full overflow-hidden bg-[#fffefa] !px-[125px] !py-4">

      <div className="grid min-h-[150px] w-full grid-cols-[420px_1fr_1.2fr] items-center gap-9">

        {/* Left Food Image */}
        <div className="h-[180px] w-full overflow-hidden rounded-2xl">
          <img
            src={Images.vegetables}
            alt="Delicious Restaurant Food"
            className="h-full w-full object-cover trasition duration-600 hover:scale-105"
          />
        </div>

        {/* Center Content */}
        <div className="flex flex-col justify-center">

          {/* Heading */}
          <div className="!mb-2 flex items-center gap-2">
            <span className=" h-[2px] w-[25px] bg-[#8b9e50]"></span>

            <h2 className="font-serif text-[23px] font-bold  text-[#063b27]">
              About Our Restaurant
            </h2>
          </div>

          {/* Description */}
          <p className="text-[14px] leading-[20px] text-gray-800">
            The Valley Restaurant offers a perfect blend of
            local and international cuisines in a cozy and
            elegant atmosphere.
          </p>

          {/* Highlights */}
          <div className="!mt-4 flex items-center gap-4">

            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-1 whitespace-nowrap"
              >
                <CheckCircle
                  size={15}
                  className="shrink-0 text-[#287a24]"
                />

                <span className="text-[12px] font-medium text-[#10251b]">
                  {item}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* Right Features */}
        <div className="relative flex h-[125px] items-center border-l border-[#edc568] ">

          <div className="grid w-full grid-cols-3">

            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.name}
                  className={`flex flex-col items-center justify-center gap-2 ${
                    index !== 0
                      ? "border-l border-[#c9d0bb]"
                      : ""
                  }`}
                >

                  {/* Icon Circle */}
                  <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-[#d5e0b9] bg-[#eff4df]">
                    <Icon
                      size={38}
                      strokeWidth={2.5}
                      className="text-[#063b27]"
                    />
                  </div>

                  {/* Feature Name */}
                  <p className="whitespace-nowrap text-[14px] font-medium text-[#10251b]">
                    {item.name}
                  </p>

                </div>
              );
            })}

          </div>
        </div>

      </div>

    </section>
  );
}