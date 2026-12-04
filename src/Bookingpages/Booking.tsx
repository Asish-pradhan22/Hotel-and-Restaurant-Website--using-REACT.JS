import { Images } from "../assets/image";

import BookingHeading from "./components/BookingHeading";
import BookingForm from "./components/BookingForm";

export default function Booking() {
  return (
    <section className="relative isolate min-h-screen w-full overflow-hidden">

      {/* Background Image */}
      <img
        src={Images.bookingBg}
        alt="The Valley Hotel"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 z-0 bg-black/25 bg-gradient-to-r from-transparent via-[#063b27]/60 to-transparent"></div>

      {/* Main Content */}
      <div className="relative z-10 flex w-full flex-col items-center !py-3">

        <BookingHeading />

        <BookingForm />

      </div>

    </section>
  );
}