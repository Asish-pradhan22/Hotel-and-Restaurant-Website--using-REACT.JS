import {
  BedDouble,
  Users,
  Ruler,
  ArrowRight,
} from "lucide-react";

import { rooms } from "../Roompages/roomData";

export default function RoomList() {
  return (
    <section className="w-full bg-[#fbfaf6] !px-[125px] !py-4">

      {/* Room Cards Grid */}
      <div className="grid w-full grid-cols-3 gap-3">

        {rooms.map((room) => (
          <div
            key={room.name}
            className="flex h-[200px] w-full items-center gap-4 rounded-xl border border-[#eee9dc] bg-white !p-[7px] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          >

            {/* Room Image */}
            <div className="h-full w-[55%] shrink-0 overflow-hidden rounded-lg">
              <img
                src={room.image}
                alt={room.name}
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>

            {/* Room Details */}
            <div className="flex min-w-0 flex-1 flex-col justify-center !pr-1">

              <h2 className="font-serif text-[20px] font-bold leading-tight text-[#063b27]">
                {room.name}
              </h2>

              <p className="!mt-2 text-[14px] leading-[19px] text-[#24334b]">
                {room.description}
              </p>

              {/* Room Information */}
              <div className="!mt-2 flex flex-col gap-[3px]">

                <div className="flex items-center gap-2">
                  <BedDouble size={14} className="shrink-0 text-[#063b27]" />
                  <span className="text-[12px] text-gray-800">
                    {room.bed}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Users size={14} className="shrink-0 text-[#063b27]" />
                  <span className="text-[12px] text-gray-800">
                    {room.guests}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Ruler size={14} className="shrink-0 text-[#063b27]" />
                  <span className="text-[12px] text-gray-800">
                    {room.size}
                  </span>
                </div>

              </div>

              {/* Price and Book Button */}
              <div className="!mt-2 flex items-center gap-2">

                <span className="flex h-[30px] items-center justify-center whitespace-nowrap rounded-full bg-[#e5f2d9] !px-3 text-[12px] font-bold text-[#063b27]">
                  {room.price}
                </span>

                <a
                  href="#booking"
                  className="flex h-[32px] min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[#063b27] !px-2 text-[11px] font-bold text-white transition hover:bg-[#edc568] hover:text-[#063b27]"
                >
                  Book Now
                  <ArrowRight size={14} />
                </a>

              </div>

            </div>
          </div>
        ))}

      </div>

    </section>
  );
}