import { Bed, Leaf } from "lucide-react";

export default function BookingHeading() {
  return (
    <div className="!mb-6 flex flex-col items-center text-center">

      <div className="!mb-2 flex items-center gap-4">
        <span className="h-[2px] w-[75px] bg-[#edc568]"></span>

        <Bed
          size={42}
          className="fill-[#edc568] text-[#edc568]"
        />

        <span className="h-[2px] w-[75px] bg-[#edc568]"></span>
      </div>

      <h1 className="font-serif text-[65px] font-bold leading-tight text-white">
        Room <span className="text-[#edc568]">Booking</span>
      </h1>

      <p className="text-[23px] font-semibold text-white">
        Plan your perfect stay at The Valley
      </p>

      <div className="!mt-3 flex items-center gap-4">
        <span className="h-[2px] w-[100px] bg-[#edc568]"></span>

        <Leaf size={30} className="fill-[#edc568] text-[#edc568]" />

        <span className="h-[2px] w-[100px] bg-[#edc568]"></span>
      </div>

    </div>
  );
}