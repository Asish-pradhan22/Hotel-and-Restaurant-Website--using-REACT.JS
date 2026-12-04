import { ArrowRight, BedDouble, Utensils, Flower2 } from "lucide-react";
import { Images } from "../assets/image";

const features = [
  {
    icon: BedDouble,
    title: "Comfortable",
    subtitle: "Rooms",
  },
  {
    icon: Utensils,
    title: "Delicious",
    subtitle: "Food",
  },
  {
    icon: Flower2,
    title: "Peaceful",
    subtitle: "Environment",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="h-[200px] flex item-center w-full bg-white !px-[125px] "
    >
      <div className=" grid h-full w-full grid-cols-[320px_320px_1fr] items-center gap-5">

        {/* Image Card */}
        <div className="  shrink-0 rounded-xl bg-white !p-2 shadow-md">
          <img
            src={Images.aboutRoom}
            alt="The Valley Room"
            className="h-[155px] w-[390px] rounded-lg object-cover tansition-ease duration-300 hover:scale-105"
          />
        </div>

        {/* About Content */}
        <div>

          <p className="flex items-center gap-2 text-[17px] font-semibold text-[#176b20]">
            <span className="h-[2px] w-[25px] bg-[#176b20]"></span>
            About Us
          </p>

          <h2 className="font-serif text-[29px] font-bold leading-tight text-[#063b27]">
            The Valley
          </h2>

          <p className="mt-2 text-[14px] leading-[15px] text-gray-800">
            A perfect blend of comfort, luxury and great food.
            Enjoy a relaxing stay and delicious dining experience
            with us.
          </p>

          {/* Learn More Button */}
          <a
            href="#contact"
            className="mt-5 flex h-[30px] w-[110px] !mt-3 items-center justify-center gap-2 rounded-full bg-[#176b20] text-[12px] font-semibold text-white transition hover:bg-[#278d32]"
          >
            Learn More
            <ArrowRight size={13} />
          </a>

        </div>

        {/* Features */}
        <div className="grid w-full grid-cols-3 justify-self-end">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`flex flex-col items-center justify-center text-center ${index !== 0 ? "border-l border-[#eee2c5]" : ""
                  }`}
              >
                <Icon size={37} className="text-[#063b27]" />

                <p className="!mt-2 text-[15px] font-medium leading-4 text-gray-900">
                  {item.title}
                  <br />
                  {item.subtitle}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}