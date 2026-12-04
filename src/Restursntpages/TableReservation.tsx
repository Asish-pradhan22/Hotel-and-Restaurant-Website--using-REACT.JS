import {
  CalendarDays,
  Clock3,
  Users,
  ArrowRight,
} from "lucide-react";

export default function TableReservation() {
  return (
    <section className=" h-[75px] w-full overflow-hidden bg-[#063b27] border-b border-yellow-500 !px-[125px]">

      

      {/* Main Content */}
      <div className=" flex h-full w-full items-center justify-between gap-5">

        {/* Left Heading */}
        <div className="flex shrink-0 items-center gap-5">

          <CalendarDays
            size={45}
            strokeWidth={2.5}
            className="text-white"
          />

          <div>
            <h2 className="font-serif text-[27px] font-bold leading-tight text-white">
              Table Reservation
            </h2>

            <p className="text-[14px] text-white">
              Book a table for your special moments
            </p>
          </div>

        </div>

        {/* Reservation Inputs */}
        <div className="flex flex-1 items-center justify-end gap-4">

          {/* Select Date */}
          <div className="flex h-[38px] w-[190px] shrink-0 items-center gap-3 rounded-full bg-white !px-4">
              
            <CalendarDays
            
              size={20}
              className="shrink-0 text-[#063b27]"
            />

            <input
              type="date"
              className="w-full min-w-0 bg-transparent text-[13px] text-gray-700 outline-none"
            />

          </div>

          {/* Select Time */}
          <div className="flex h-[38px] w-[185px] shrink-0 items-center gap-3 rounded-full bg-white !px-4">

            <Clock3
              size={21}
              aria-placeholder="Select time"
              className="shrink-0 text-[#063b27]"
            />

            <input
              type="time"
              className="w-full min-w-0 bg-transparent text-[13px] text-gray-700 outline-none"
            />

          </div>

          {/* Guests */}
          <div className="flex h-[38px] w-[185px] shrink-0 items-center gap-3 rounded-full bg-white !px-4">

            <Users
              size={21}
              className="shrink-0 text-[#063b27]"
            />

            <select className="w-full bg-transparent text-[13px] text-gray-700 outline-none">
              <option value="">Guests</option>
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
              <option value="6">6 Guests</option>
            </select>

          </div>

          {/* Reserve Button */}
          <button className="flex h-[43px] w-[175px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#edc568] text-[14px] font-bold text-[#063b27] transition hover:bg-white">

            Reserve Now
            <ArrowRight size={17} />

          </button>

        </div>

      </div>
    </section>
  );
}