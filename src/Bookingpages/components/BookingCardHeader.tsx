import { CalendarDays } from "lucide-react";

export default function BookingCardHeader() {
  return (
    <div className="flex h-[72px] items-center justify-between bg-[#07502c] !px-8">

      <div className="flex items-center gap-6">

        <CalendarDays
          size={45}
          className="text-white"
        />

        <h2 className="font-serif text-[32px] font-bold text-white">
          Book Your Room
        </h2>

      </div>

      <p className="font-serif text-[21px] italic text-white">
        Stay Relaxed... Feel at Home...
      </p>

    </div>
  );
}