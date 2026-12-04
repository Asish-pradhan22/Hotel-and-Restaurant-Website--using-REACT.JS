import {
  Waves,
  Wifi,
  Car,
  TreePine,
  Bell,
  Building2,
  Leaf,
} from "lucide-react";

import Bedroom from "../assets/Bedroom.png";
import restaurant from "../assets/restaurant.jpg";
import pool from "../assets/pool.png";

const facilities = [
  { name: "Swimming Pool", icon: Waves },
  { name: "Free Wi-Fi", icon: Wifi },
  { name: "Parking", icon: Car },
  { name: "Garden", icon: TreePine },
  { name: "Room Service", icon: Bell },
  { name: "Conference Room", icon: Building2 },
];

export default function HotelFacilities() {
  return (
    <section className="w-full overflow-hidden bg-[#fbfcf6] !px-[125px] !py-4">

      <div className="grid min-h-[175px] w-full grid-cols-[1fr_1.1fr] items-center gap-8">

        {/* LEFT SIDE - FACILITIES */}
        <div className="relative border-r border-[#e5e8d9] !pr-8">

          {/* Heading */}
          <div className="!mb-4 flex items-center justify-center gap-4">
            <span className="h-[1px]  w-[200px] bg-[#8b9e50]"></span>

            <h2 className="whitespace-nowrap font-serif text-[25px] font-bold text-[#063b27]">
              Our Hotel Facilities
            </h2>

            <span className="h-[1px] w-[100px]  bg-[#8b9e50]"></span>
          </div>

          {/* Facilities Icons */}
          <div className="grid grid-cols-6 gap-3">

            {facilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.name}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon Circle */}
                  <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#eaf1d9]">
                    <Icon
                      size={37}
                      strokeWidth={2.5}
                      className="text-[#063b27]"
                    />
                  </div>

                  {/* Facility Name */}
                  <p className="mt-1 text-[15px] font-semibold leading-[21px] text-gray-900">
                    {item.name}
                  </p>
                </div>
              );
            })}

          </div>
        </div>

        {/* RIGHT SIDE - HOTEL IMAGES */}
        <div className="relative flex h-[175px] items-center justify-center gap-3">

          {/* Decorative Left Leaves */}
          <Leaf
            size={55}
            className="absolute -left-7 bottom-4 rotate-[-35deg] fill-[#a9c77d] text-[#729b43]"
          />

          {/* Room Image */}
          <div className="relative z-10 h-[145px] w-[32%] rotate-[-7deg] rounded-lg border-[5px] border-white bg-white shadow-lg">
            <img
              src={Bedroom}
              alt="Hotel Room"
              className="h-full w-full rounded object-cover"
            />
          </div>

          {/* Restaurant Image */}
          <div className="relative z-20 h-[145px] w-[34%] rotate-[3deg] rounded-lg border-[5px] border-white bg-white shadow-lg">
            <img
              src={restaurant}
              alt="Hotel Restaurant"
              className="h-full w-full rounded object-cover"
            />
          </div>

          {/* Swimming Pool Image */}
          <div className="relative z-10 h-[145px] w-[32%] rotate-[7deg] rounded-lg border-[5px] border-white bg-white shadow-lg">
            <img
              src={pool}
              alt="Swimming Pool"
              className="h-full w-full rounded object-cover"
            />
          </div>

          {/* Decorative Right Leaves */}
          <Leaf
            size={65}
            className="absolute -right-7 top-1 rotate-[35deg] fill-[#a9c77d] text-[#729b43]"
          />

          <Leaf
            size={45}
            className="absolute -right-5 bottom-0 rotate-[-25deg] fill-[#c1d99b] text-[#729b43]"
          />

        </div>

      </div>
    </section>
  );
}