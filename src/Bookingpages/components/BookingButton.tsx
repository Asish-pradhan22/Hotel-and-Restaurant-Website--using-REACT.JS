import { Send, ArrowRight } from "lucide-react";

export default function BookingButton() {
  return (
    <div className="!mt-3 flex items-center justify-center gap-5">

      <span className="h-[1px] flex-1 bg-[#edc568]"></span>

      <button
        type="submit"
        className="flex h-[52px] w-[300px] items-center justify-center gap-3 rounded-full bg-[#07502c] text-[18px] font-bold text-white shadow-lg transition hover:bg-[#edc568] hover:text-[#063b27]"
      >
        <Send size={23} />
        Confirm Booking
        <ArrowRight size={21} />
      </button>

      <span className="h-[1px] flex-1 bg-[#edc568]"></span>

    </div>
  );
}