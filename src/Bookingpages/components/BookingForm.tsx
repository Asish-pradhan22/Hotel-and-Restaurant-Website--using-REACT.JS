import {
  User,
  Mail,
  Phone,
  Users,
  CalendarDays,
  Bed,
  MessageCircle,
} from "lucide-react";

import BookingCardHeader from "./BookingCardHeader";
import BookingButton from "./BookingButton";

export default function BookingForm() {
  return (
    <div className="mx-auto w-full max-w-[990px] overflow-hidden rounded-2xl border-4 border-[#e5e9d9] bg-[#fffefa] shadow-2xl">

      <BookingCardHeader />

      <form className="!px-8 !pb-4 !pt-5">

        <div className="grid grid-cols-2 gap-x-8 gap-y-4">

          {/* Full Name */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <User size={27} className="fill-[#07502c] text-[#07502c]" />
              Full Name *
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              required
              className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] outline-none focus:border-[#07502c]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <Mail size={27} className="text-[#07502c]" />
              Email Address *
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] outline-none focus:border-[#07502c]"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <Phone size={27} className="fill-[#07502c] text-[#07502c]" />
              Phone Number *
            </label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              required
              className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] outline-none focus:border-[#07502c]"
            />
          </div>

          {/* Check-in */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <CalendarDays size={27} className="text-[#07502c]" />
              Check-in Date *
            </label>

            <input
              type="date"
              required
              className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] text-gray-600 outline-none focus:border-[#07502c]"
            />
          </div>

          {/* Check-out */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <CalendarDays size={27} className="text-[#07502c]" />
              Check-out Date *
            </label>

            <input
              type="date"
              required
              className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] text-gray-600 outline-none focus:border-[#07502c]"
            />
          </div>

          {/* Adults */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <Users size={27} className="fill-[#07502c] text-[#07502c]" />
              Adults
            </label>

            <select className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] outline-none focus:border-[#07502c]">
              <option>1 Adult</option>
              <option>2 Adults</option>
              <option>3 Adults</option>
              <option>4 Adults</option>
              <option>5 Adults</option>
              <option>6 Adults</option>
            </select>
          </div>

          {/* Children */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <Users size={27} className="fill-[#07502c] text-[#07502c]" />
              Children
            </label>

            <select className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] outline-none focus:border-[#07502c]">
              <option>0 Child</option>
              <option>1 Child</option>
              <option>2 Children</option>
              <option>3 Children</option>
              <option>4 Children</option>
            </select>
          </div>

          {/* Room Type */}
          <div>
            <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
              <Bed size={27} className="text-[#07502c]" />
              Room Type
            </label>

            <select
              required
              defaultValue=""
              className="!ml-[50px] h-[41px] w-[calc(100%-50px)] rounded-lg border border-gray-300 !px-3 text-[15px] outline-none focus:border-[#07502c]"
            >
              <option value="" disabled>
                Select Room Type
              </option>
              <option>Standard Room</option>
              <option>Deluxe Room</option>
              <option>Premium Room</option>
              <option>Luxury Suite</option>
              <option>Family Room</option>
              <option>Executive Room</option>
            </select>
          </div>

        </div>

        {/* Special Request */}
        <div className="mt-4">

          <label className="!mb-1 flex items-center gap-4 text-[16px] font-bold text-[#17243b]">
            <MessageCircle
              size={27}
              className="fill-[#07502c] text-[#07502c]"
            />
            Special Request (Optional)
          </label>

          <textarea
            placeholder="Any special request..."
            rows={2}
            className="!ml-[50px] w-[calc(100%-50px)] resize-y rounded-lg border border-gray-300 !px-3 !py-2 text-[15px] outline-none focus:border-[#07502c]"
          />

        </div>

        <BookingButton />

      </form>

    </div>
  );
}