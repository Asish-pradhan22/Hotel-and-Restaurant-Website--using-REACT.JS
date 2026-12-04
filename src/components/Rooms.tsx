import { ArrowRight } from "lucide-react";

import { Images } from "../assets/image";


interface Room {
  name: string;
  description: string;
  image: string;
}

const rooms: Room[] = [
  {
    name: "Deluxe Room",
    description: "Cozy & Comfortable",
    image: Images.deluxe,
  },
  {
    name: "Premium Room",
    description: "More Space & Luxury",
    image: Images.premium,
  },
  {
    name: "Luxury Room",
    description: "Premium Experience",
    image: Images.luxury,
  },
];

export default function Rooms() {
  return (
    <section
      id="rooms"
      className="min-h-[230px] w-full overflow-x-hidden bg-[#f0f4e5] !px-[125px] !py-3"
    >
      {/* Heading */}
      <div className=" flex items-center justify-center gap-3">
        <span className="h-[1px] w-[50px] bg-[#8b9e50]"></span>

        <h2 className=" !mb-1 font-serif text-[28px] font-bold text-[#063b27]">
          Our Rooms
        </h2>

        <span className="h-[1px] w-[50px] bg-[#8b9e50]"></span>
      </div>

      {/* Cards Container */}
      <div className="flex w-full justify-center">

        <div className="grid w-full grid-cols-4 gap-7">

          {/* First Three Room Cards */}
          {rooms.map((room) => (
            <div
              key={room.name}
              className="h-[190px] w-full overflow-hidden rounded-lg bg-white shadow-sm"
            >
              <img
                src={room.image}
                alt={room.name}
                className="h-[110px] w-full object-cover"
              />

              <div className="!px-4 !py-1">
                <h3 className="text-[16px] font-bold text-[#063b27]">
                  {room.name}
                </h3>

                <p className="text-[13px] text-gray-700">
                  {room.description}
                </p>

                <a
                  href="#booking"
                  className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-[#a47b25] transition hover:text-[#176b20]"
                >
                  View Details
                  <ArrowRight size={11} />
                </a>
              </div>
            </div>
          ))}

          {/* Fourth Card */}
          <div className="relative flex h-[190px] w-full items-center overflow-hidden rounded-lg bg-[#063b27] px-5 py-3">

            {/* Background Image */}
            <img
              src={Images.leaves}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-50"
            />

            {/* Card Content */}
            <div className="relative z-10 !pl-4">

              <h3 className=" font-serif text-[23px] font-bold text-white">
                Stay in Comfort
              </h3>

              <p className="!mt-1 text-[15px] leading-4 text-white">
                Experience the best stay
                <br />
                at The Valley.
              </p>

              <a
                href="#booking"
                className="!mt-3 inline-flex h-[30px] w-[105px] items-center justify-center gap-2 rounded-full bg-[#edc568] text-[13px] font-bold text-[#063b27] transition hover:bg-white"
              >
                Book Now
                <ArrowRight size={14} />
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}