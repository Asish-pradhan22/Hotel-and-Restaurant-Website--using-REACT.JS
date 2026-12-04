import { Leaf } from "lucide-react";
import {Images} from "../assets/image";

export default function ContactBanner() {
  return (
    <section className="relative h-[255px] w-full overflow-hidden">

      {/* Background Image */}
      <img
        src={Images.Restaurantbanner}
        alt="The Valley Restaurant"
        className="absolute inset-0 h-full w-full  object-cover object-center"
      />

      {/* Green Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#063b27]\20 via-[#063b27]/10 via-[38%] to-transparent"></div>



      {/* Text Content */}
      <div className="relative z-10 flex h-full items-center !px-[125px]">
        <div className="flex w-[470px] flex-col items-center text-center">
          {/* Main Heading */}
          <h1 className="font-serif text-[52px] font-bold leading-[1.1] text-white">
            Contact <span className="text-[#edc568]">Us</span>
          </h1>
          <div className="!mb-2 flex items-center gap-4">
            <span className="h-[2px] w-[105px] bg-[#edc568]"></span>

            <Leaf
              size={32}
              className="fill-[#edc568] text-[#edc568]"
            />

            <span className="h-[2px] w-[105px] bg-[#edc568]"></span>
          </div>



          {/* Sub Heading */}
          <h2 className="!mt-1 font-serif text-[21px] font-bold text-white">
            We'd love to hear from you!
          </h2>

          {/* Description */}
          <p className="!mt-2 text-[14px] leading-[20px] text-white">
            Get in touch with us for bookings, inquiries or any            <br />
            assistant. We are here to help you.
          </p>

        </div>
      </div>



    </section>
  );
}